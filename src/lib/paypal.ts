import {
  Client,
  Environment,
  OrdersController,
  CheckoutPaymentIntent,
  OrderApplicationContextShippingPreference,
  OrderApplicationContextUserAction,
} from '@paypal/paypal-server-sdk';

export class PayPalApiError extends Error {
  issue?: string;
  debugId?: string;
  httpStatus?: number;

  constructor(
    message: string,
    options?: { issue?: string; debugId?: string; httpStatus?: number }
  ) {
    super(message);
    this.name = 'PayPalApiError';
    this.issue = options?.issue;
    this.debugId = options?.debugId;
    this.httpStatus = options?.httpStatus;
  }
}

function isLiveEnvironment(env?: string): boolean {
  const normalized = (env || '').trim().toLowerCase();
  return normalized === 'production' || normalized === 'live';
}

export function getPayPalClientId(): string {
  return (
    process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID ||
    process.env.PAYPAL_CLIENT_ID ||
    ''
  ).trim();
}

export function getPayPalClientSecret(): string {
  return (process.env.PAYPAL_CLIENT_SECRET || '').trim();
}

export function getPayPalEnvironmentName(): 'live' | 'sandbox' {
  return isLiveEnvironment(process.env.NEXT_PUBLIC_PAYPAL_ENVIRONMENT)
    ? 'live'
    : 'sandbox';
}

export function getPayPalCurrency(): string {
  return (process.env.NEXT_PUBLIC_PAYPAL_CURRENCY || 'CAD').trim().toUpperCase();
}

export function getPayPalPublicConfig() {
  const clientId = getPayPalClientId();
  const environment = getPayPalEnvironmentName();
  const currency = getPayPalCurrency();

  return {
    configured: Boolean(clientId && getPayPalClientSecret()),
    clientId,
    environment,
    currency,
  };
}

/**
 * Extracts structured error details from PayPal Server SDK ApiError responses.
 */
export function extractPayPalError(
  error: any,
  fallback: string
): { message: string; issue?: string; debugId?: string; httpStatus?: number } {
  if (!error) return { message: fallback };

  if (error instanceof PayPalApiError) {
    return {
      message: error.message,
      issue: error.issue,
      debugId: error.debugId,
      httpStatus: error.httpStatus,
    };
  }

  const httpStatus = typeof error?.statusCode === 'number' ? error.statusCode : undefined;

  let parsed: any = error?.result;
  if (!parsed && typeof error?.body === 'string') {
    try {
      parsed = JSON.parse(error.body);
    } catch {
      parsed = null;
    }
  }

  if (parsed) {
    const firstDetail = Array.isArray(parsed.details) ? parsed.details[0] : null;
    const issueCode: string | undefined = firstDetail?.issue || parsed.name || undefined;
    const issuePrefix = issueCode ? `[${issueCode}] ` : '';
    const desc =
      firstDetail?.description ||
      parsed.error_description ||
      parsed.message ||
      error.message ||
      fallback;
    const debugId: string | undefined = parsed.debug_id || undefined;
    const debugSuffix = debugId ? ` (debug_id: ${debugId})` : '';
    return {
      message: `${issuePrefix}${desc}${debugSuffix}`,
      issue: issueCode,
      debugId,
      httpStatus,
    };
  }

  return {
    message: error?.message || fallback,
    httpStatus,
  };
}

/**
 * Extracts human-readable error details from PayPal Server SDK ApiError responses.
 */
export function formatPayPalError(error: any, fallback: string): string {
  return extractPayPalError(error, fallback).message;
}

function getPayPalClient(): Client {
  const clientId = getPayPalClientId();
  const clientSecret = getPayPalClientSecret();

  if (!clientId || !clientSecret) {
    throw new PayPalApiError(
      'PayPal payment gateway is not configured. Missing NEXT_PUBLIC_PAYPAL_CLIENT_ID or PAYPAL_CLIENT_SECRET.',
      { httpStatus: 503 }
    );
  }

  return new Client({
    clientCredentialsAuthCredentials: {
      oAuthClientId: clientId,
      oAuthClientSecret: clientSecret,
    },
    environment: isLiveEnvironment(process.env.NEXT_PUBLIC_PAYPAL_ENVIRONMENT)
      ? Environment.Production
      : Environment.Sandbox,
  });
}

export interface CreateHitAdsOrderParams {
  amount: number;
  currency?: string;
  referenceId: string;
  description?: string;
  customId?: string;
}

/**
 * Creates an unbound PayPal Checkout order in CREATED status compatible with
 * PayPal Wallet, PayPal Debit/Credit Card buttons (Visa/Mastercard/Amex/Discover),
 * and PayPal Advanced Credit & Debit Card Fields (ACDC).
 */
export async function createPayPalOrder(
  params: CreateHitAdsOrderParams
): Promise<{ orderId: string; status: string }> {
  const numericAmount = Number(params.amount);
  if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
    throw new PayPalApiError('Invalid payment amount. Amount must be greater than 0.', {
      httpStatus: 400,
    });
  }

  const currency = (params.currency || getPayPalCurrency()).toUpperCase();
  const client = getPayPalClient();
  const ordersController = new OrdersController(client);

  try {
    // IMPORTANT: Do NOT set `paymentSource: { paypal: ... }` here.
    // Leaving paymentSource unbound keeps the order in CREATED status so PayPal JS SDK
    // can dynamically attach either Debit/Credit Cards (Visa/Mastercard/Amex) or PayPal Wallet.
    const { result } = await ordersController.createOrder({
      body: {
        intent: CheckoutPaymentIntent.Capture,
        purchaseUnits: [
          {
            referenceId: params.referenceId.slice(0, 256),
            description: (params.description || 'HitAds.ca Ad Promotion').slice(0, 127),
            customId: params.customId ? params.customId.slice(0, 127) : undefined,
            softDescriptor: 'HITADS.CA',
            amount: {
              currencyCode: currency,
              value: numericAmount.toFixed(2),
            },
          },
        ],
        applicationContext: {
          brandName: 'HitAds.ca',
          locale: 'en-CA',
          shippingPreference: OrderApplicationContextShippingPreference.NoShipping,
          userAction: OrderApplicationContextUserAction.PayNow,
        },
      },
    });

    if (!result.id) {
      throw new PayPalApiError('PayPal order creation failed: missing order ID.', {
        httpStatus: 502,
      });
    }

    return {
      orderId: result.id,
      status: String(result.status || 'CREATED'),
    };
  } catch (error: any) {
    const parsed = extractPayPalError(error, 'PayPal order creation failed');
    throw new PayPalApiError(parsed.message, {
      issue: parsed.issue,
      debugId: parsed.debugId,
      httpStatus: parsed.httpStatus,
    });
  }
}

export interface CapturedPayPalOrderResult {
  orderId: string;
  status: string;
  captureId: string | null;
  captureStatus: string;
  capturedAmount: string | null;
  capturedCurrency: string;
  paymentType: 'paypal_card' | 'paypal_checkout';
  cardBrand: string | null;
  cardLastDigits: string | null;
  cardType: string | null;
  payerEmail: string | null;
  payerName: string | null;
  environment: 'live' | 'sandbox';
  createTime: string;
}

/**
 * Captures an approved PayPal order and normalizes the receipt & payment source info.
 */
export async function capturePayPalOrder(
  orderId: string
): Promise<CapturedPayPalOrderResult> {
  const client = getPayPalClient();
  const ordersController = new OrdersController(client);

  try {
    const { result } = await ordersController.captureOrder({
      id: orderId,
      prefer: 'return=representation',
    });

    const capture = result.purchaseUnits?.[0]?.payments?.captures?.[0];
    const captureStatus = String(capture?.status || result.status || 'UNKNOWN');

    if (captureStatus === 'DECLINED' || captureStatus === 'FAILED') {
      const reason = capture?.statusDetails?.reason || 'Payment was declined by the card issuer.';
      throw new PayPalApiError(`Payment ${captureStatus}: ${reason}`, {
        issue: 'INSTRUMENT_DECLINED',
        httpStatus: 422,
      });
    }

    const cardSource = result.paymentSource?.card;
    const isCardFunding = Boolean(cardSource);
    const paymentType: 'paypal_card' | 'paypal_checkout' = isCardFunding
      ? 'paypal_card'
      : 'paypal_checkout';

    const payerGiven = result.payer?.name?.givenName || '';
    const payerSurname = result.payer?.name?.surname || '';
    const payerName = `${payerGiven} ${payerSurname}`.trim() || cardSource?.name || null;

    return {
      orderId: result.id || orderId,
      status: String(result.status || captureStatus),
      captureId: capture?.id || null,
      captureStatus,
      capturedAmount: capture?.amount?.value || null,
      capturedCurrency: capture?.amount?.currencyCode || getPayPalCurrency(),
      paymentType,
      cardBrand: cardSource?.brand || null,
      cardLastDigits: cardSource?.lastDigits || null,
      cardType: cardSource?.type || null,
      payerEmail: result.payer?.emailAddress || null,
      payerName,
      environment: getPayPalEnvironmentName(),
      createTime: capture?.createTime || result.createTime || new Date().toISOString(),
    };
  } catch (error: any) {
    const parsed = extractPayPalError(error, 'Failed to capture PayPal order');
    throw new PayPalApiError(parsed.message, {
      issue: parsed.issue,
      debugId: parsed.debugId,
      httpStatus: parsed.httpStatus,
    });
  }
}

/**
 * Checks PayPal API reachability, credentials, and OAuth token validity.
 */
export async function checkPayPalConnectivity(): Promise<{
  reachable: boolean;
  credentialsConfigured: boolean;
  environment: 'live' | 'sandbox';
  clientIdMasked: string | null;
  authenticated: boolean;
  message: string;
  details?: any;
}> {
  const clientId = getPayPalClientId();
  const clientSecret = getPayPalClientSecret();
  const environment = getPayPalEnvironmentName();

  if (!clientId || !clientSecret) {
    return {
      reachable: true,
      credentialsConfigured: false,
      environment,
      clientIdMasked: null,
      authenticated: false,
      message:
        'PayPal credentials are not configured. Set NEXT_PUBLIC_PAYPAL_CLIENT_ID and PAYPAL_CLIENT_SECRET.',
    };
  }

  const clientIdMasked =
    clientId.length > 8 ? `${clientId.slice(0, 4)}••••${clientId.slice(-4)}` : '••••';

  const host =
    environment === 'live'
      ? 'https://api-m.paypal.com'
      : 'https://api-m.sandbox.paypal.com';

  try {
    const authHeader = Buffer.from(`${clientId}:${clientSecret}`).toString('base64');
    const res = await fetch(`${host}/v1/oauth2/token`, {
      method: 'POST',
      headers: {
        Authorization: `Basic ${authHeader}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: 'grant_type=client_credentials',
      cache: 'no-store',
    });

    if (res.ok) {
      const data = await res.json();
      return {
        reachable: true,
        credentialsConfigured: true,
        environment,
        clientIdMasked,
        authenticated: true,
        message: `Successfully connected to PayPal ${environment.toUpperCase()} API.`,
        details: {
          app_id: data.app_id,
          expires_in: data.expires_in,
          token_type: data.token_type,
        },
      };
    }

    const errData = await res.json().catch(() => ({}));
    return {
      reachable: true,
      credentialsConfigured: true,
      environment,
      clientIdMasked,
      authenticated: false,
      message: `PayPal authentication failed (${res.status}): ${errData.error_description || errData.message || 'Invalid credentials'}`,
      details: errData,
    };
  } catch (error: any) {
    return {
      reachable: false,
      credentialsConfigured: true,
      environment,
      clientIdMasked,
      authenticated: false,
      message: `Network error reaching PayPal API: ${error.message}`,
    };
  }
}
