import {
  Client,
  Environment,
  OrdersController,
  CheckoutPaymentIntent,
  OrderApplicationContextShippingPreference,
  OrderApplicationContextUserAction,
} from '@paypal/paypal-server-sdk';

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
 * Extracts human-readable error details from PayPal Server SDK ApiError responses.
 */
export function formatPayPalError(error: any, fallback: string): string {
  if (!error) return fallback;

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
    const issue = firstDetail?.issue ? `[${firstDetail.issue}] ` : '';
    const desc =
      firstDetail?.description ||
      parsed.error_description ||
      parsed.message ||
      error.message ||
      fallback;
    const debug = parsed.debug_id ? ` (debug_id: ${parsed.debug_id})` : '';
    return `${issue}${desc}${debug}`;
  }

  return error?.message || fallback;
}

function getPayPalClient(): Client {
  const clientId = getPayPalClientId();
  const clientSecret = getPayPalClientSecret();

  if (!clientId || !clientSecret) {
    throw new Error(
      'PayPal payment gateway is not configured. Missing NEXT_PUBLIC_PAYPAL_CLIENT_ID or PAYPAL_CLIENT_SECRET.'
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
 * Creates a PayPal Checkout order compatible with both PayPal Wallet and
 * PayPal Debit/Credit Card guest checkout.
 */
export async function createPayPalOrder(
  params: CreateHitAdsOrderParams
): Promise<{ orderId: string; status: string }> {
  const numericAmount = Number(params.amount);
  if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
    throw new Error('Invalid payment amount. Amount must be greater than 0.');
  }

  const currency = (params.currency || getPayPalCurrency()).toUpperCase();
  const client = getPayPalClient();
  const ordersController = new OrdersController(client);

  try {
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
      throw new Error('PayPal order creation failed: missing order ID.');
    }

    return {
      orderId: result.id,
      status: String(result.status || 'CREATED'),
    };
  } catch (error: any) {
    throw new Error(formatPayPalError(error, 'PayPal order creation failed'));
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

    const isCardFunding = Boolean((result as any).paymentSource?.card);
    const paymentType: 'paypal_card' | 'paypal_checkout' = isCardFunding
      ? 'paypal_card'
      : 'paypal_checkout';

    const payerGiven = result.payer?.name?.givenName || '';
    const payerSurname = result.payer?.name?.surname || '';
    const payerName = `${payerGiven} ${payerSurname}`.trim() || null;

    return {
      orderId: result.id || orderId,
      status: String(result.status || captureStatus),
      captureId: capture?.id || null,
      captureStatus,
      capturedAmount: capture?.amount?.value || null,
      capturedCurrency: capture?.amount?.currencyCode || getPayPalCurrency(),
      paymentType,
      payerEmail: result.payer?.emailAddress || null,
      payerName,
      environment: getPayPalEnvironmentName(),
      createTime: capture?.createTime || result.createTime || new Date().toISOString(),
    };
  } catch (error: any) {
    throw new Error(formatPayPalError(error, 'Failed to capture PayPal order'));
  }
}
