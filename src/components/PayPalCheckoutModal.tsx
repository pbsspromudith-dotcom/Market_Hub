"use client";

import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  PayPalScriptProvider,
  PayPalButtons,
  PayPalCardFieldsProvider,
  PayPalNameField,
  PayPalNumberField,
  PayPalExpiryField,
  PayPalCVVField,
  usePayPalCardFields,
  usePayPalScriptReducer,
  FUNDING,
} from '@paypal/react-paypal-js';

export interface PayPalPromotionPayload {
  listing_id: number | string;
  user_id: number | string;
  plan?: 'boost' | 'premium';
  is_top_ad?: boolean;
  top_ad_duration?: number;
  is_highlighted?: boolean;
  highlighted_duration?: number;
  is_urgent?: boolean;
  urgent_duration?: number;
  is_home_gallery?: boolean;
  home_gallery_duration?: number;
}

interface PayPalCheckoutModalProps {
  payload: PayPalPromotionPayload;
  amount: number;
  subtotal?: number;
  tax?: number;
  title?: string;
  onSuccess: (receiptId: string, details?: any) => void;
  onCancel: () => void;
}

type ApproveOutcome = {
  ok: boolean;
  recoverable?: boolean;
};

const CARD_FIELDS_STYLE = {
  input: {
    'font-size': '14px',
    'font-family': 'system-ui, -apple-system, sans-serif',
    color: '#0F172A',
    padding: '10px 12px',
  },
  '.invalid': {
    color: '#B91C1C',
  },
};

interface CardFieldsSubmitProps {
  amount: number;
  currency: string;
  disabled: boolean;
  isSubmitting: boolean;
  setIsSubmitting: (val: boolean) => void;
  setError: (msg: string | null) => void;
}

const CardFieldsSubmitButton: React.FC<CardFieldsSubmitProps> = ({
  amount,
  currency,
  disabled,
  isSubmitting,
  setIsSubmitting,
  setError,
}) => {
  const { cardFieldsForm } = usePayPalCardFields();

  const handleSubmit = async () => {
    if (!cardFieldsForm) {
      setError('Secure card fields are still loading. Please try again in a moment.');
      return;
    }

    setError(null);
    try {
      const formState = await cardFieldsForm.getState();
      if (!formState.isFormValid) {
        setError('Please enter a valid card number, expiry date (MM/YY), and CVC/CVV.');
        return;
      }

      setIsSubmitting(true);
      await cardFieldsForm.submit();
    } catch (err: any) {
      setIsSubmitting(false);
      setError(
        err?.message ||
          'Unable to authorize your card through PayPal. Please check your card details and try again.'
      );
    }
  };

  return (
    <button
      type="button"
      onClick={handleSubmit}
      disabled={disabled || isSubmitting || !cardFieldsForm}
      className="w-full py-3.5 px-5 bg-gradient-to-r from-primary to-primary-light hover:opacity-95 text-white font-black text-sm uppercase tracking-wider rounded-2xl shadow-lg shadow-primary/25 transition-all flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer mt-3"
    >
      {isSubmitting ? (
        <>
          <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
          <span>Processing Card via PayPal...</span>
        </>
      ) : (
        <>
          <span className="material-icons text-base">lock</span>
          <span>
            Pay ${amount.toFixed(2)} {currency} by Card
          </span>
        </>
      )}
    </button>
  );
};

interface InnerCheckoutProps {
  amount: number;
  currency: string;
  disabled: boolean;
  isCardSubmitting: boolean;
  setIsCardSubmitting: (val: boolean) => void;
  setError: (msg: string | null) => void;
  createOrder: (paymentSource?: string) => Promise<string>;
  onApprove: (orderId: string) => Promise<ApproveOutcome>;
  onPayPalCancel: () => void;
  onPayPalError: (err: any) => void;
}

const PayPalCheckoutInner: React.FC<InnerCheckoutProps> = ({
  amount,
  currency,
  disabled,
  isCardSubmitting,
  setIsCardSubmitting,
  setError,
  createOrder,
  onApprove,
  onPayPalCancel,
  onPayPalError,
}) => {
  const [{ isPending, isResolved, isRejected }] = usePayPalScriptReducer();
  const [isCardFieldsEligible, setIsCardFieldsEligible] = useState<boolean>(false);

  // Detect whether the connected PayPal Business account supports Advanced Credit & Debit
  // Card Fields (ACDC).
  // - If enabled: render BOTH the PayPal Wallet button AND inline PayPal-hosted Card Fields together.
  // - Otherwise: render PayPal's Smart Payment Buttons stack, which shows BOTH the PayPal button
  //   AND PayPal's Debit or Credit Card button (expanding PayPal's inline card form) together.
  useEffect(() => {
    if (!isResolved || typeof window === 'undefined') return;
    try {
      const pp = (window as any).paypal;
      if (typeof pp?.CardFields === 'function') {
        const probe = pp.CardFields({
          createOrder: async () => '',
          onApprove: () => {},
          onError: () => {},
        });
        setIsCardFieldsEligible(
          Boolean(probe && typeof probe.isEligible === 'function' && probe.isEligible())
        );
      } else {
        setIsCardFieldsEligible(false);
      }
    } catch {
      setIsCardFieldsEligible(false);
    }
  }, [isResolved]);

  const paypalOnlyStyle = useMemo(
    () => ({
      layout: 'vertical' as const,
      color: 'gold' as const,
      shape: 'rect' as const,
      label: 'paypal' as const,
      height: 46,
    }),
    []
  );

  const smartStackStyle = useMemo(
    () => ({
      layout: 'vertical' as const,
      color: 'gold' as const,
      shape: 'rect' as const,
      label: 'paypal' as const,
      height: 46,
    }),
    []
  );

  if (isRejected) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-2xl text-xs font-medium flex gap-3 items-start">
        <span className="material-icons text-lg shrink-0 mt-0.5">wifi_off</span>
        <div>
          <p className="font-bold text-sm">Could not load PayPal Checkout</p>
          <p className="mt-1">
            Please check your internet connection or disable any script blockers and try again.
          </p>
        </div>
      </div>
    );
  }

  if (isPending) {
    return (
      <div className="flex flex-col items-center justify-center py-10 text-center">
        <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin mb-3" />
        <p className="text-sm font-black text-slate-700">Loading PayPal &amp; Card Checkout...</p>
        <p className="text-xs text-slate-400 mt-1">
          Establishing secure encrypted connection.
        </p>
      </div>
    );
  }

  // Case A: Live/Sandbox PayPal account with ACDC enabled ->
  // Show PayPal button + inline PayPal Card Fields simultaneously.
  if (isCardFieldsEligible) {
    return (
      <div className="space-y-5">
        {/* 1. Pay with PayPal */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-black uppercase tracking-widest text-slate-500">
              Option 1 • PayPal Account
            </span>
            <span className="text-[11px] font-bold text-[#0070BA]">Express Checkout</span>
          </div>
          <PayPalButtons
            fundingSource={FUNDING.PAYPAL}
            forceReRender={[currency]}
            disabled={disabled}
            style={paypalOnlyStyle}
            createOrder={async () => await createOrder('paypal')}
            onApprove={async (data, actions) => {
              const outcome = await onApprove(data.orderID);
              if (!outcome.ok && outcome.recoverable && actions?.restart) {
                return actions.restart();
              }
            }}
            onCancel={() => onPayPalCancel()}
            onError={(err) => onPayPalError(err)}
          />
        </div>

        {/* Divider */}
        <div className="relative flex items-center py-1">
          <div className="flex-grow border-t border-slate-200" />
          <span className="shrink-0 mx-3 text-[10px] font-black uppercase tracking-widest text-slate-400">
            Or Pay With Credit / Debit Card
          </span>
          <div className="flex-grow border-t border-slate-200" />
        </div>

        {/* 2. Inline PayPal Advanced Credit & Debit Card Fields */}
        <div className="space-y-3">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <span className="text-[11px] font-black uppercase tracking-widest text-slate-500">
              Option 2 • Credit / Debit Card (PayPal)
            </span>
            <span className="text-[11px] font-bold text-slate-400">
              No PayPal account required
            </span>
          </div>
          <PayPalCardFieldsProvider
            style={CARD_FIELDS_STYLE}
            createOrder={async () => {
              try {
                return await createOrder('card_fields');
              } catch (err) {
                setIsCardSubmitting(false);
                throw err;
              }
            }}
            onApprove={async (data) => {
              setIsCardSubmitting(false);
              await onApprove(data.orderID);
            }}
            onError={(err) => {
              setIsCardSubmitting(false);
              onPayPalError(err);
            }}
          >
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Cardholder Name
                </label>
                <PayPalNameField placeholder="Name on card" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Card Number
                </label>
                <PayPalNumberField placeholder="4500 •••• •••• 1234" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Expiry (MM/YY)
                  </label>
                  <PayPalExpiryField placeholder="MM/YY" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    CVC / CVV
                  </label>
                  <PayPalCVVField placeholder="123" />
                </div>
              </div>
              <CardFieldsSubmitButton
                amount={amount}
                currency={currency}
                disabled={disabled}
                isSubmitting={isCardSubmitting}
                setIsSubmitting={setIsCardSubmitting}
                setError={setError}
              />
            </div>
          </PayPalCardFieldsProvider>
        </div>
      </div>
    );
  }

  // Case B: Standard PayPal Business Checkout ->
  // Renders PayPal Smart Payment Buttons stack with BOTH:
  //   1. PayPal (Gold button — PayPal Wallet)
  //   2. Debit or Credit Card (Black button — PayPal hosted inline card form for Visa/Mastercard/Amex/Discover)
  return (
    <div className="space-y-3">
      <div className="relative min-h-[120px]">
        <PayPalButtons
          forceReRender={[currency]}
          disabled={disabled}
          style={smartStackStyle}
          createOrder={async (data) => {
            return await createOrder(data?.paymentSource || 'paypal');
          }}
          onApprove={async (data, actions) => {
            const outcome = await onApprove(data.orderID);
            if (!outcome.ok && outcome.recoverable && actions?.restart) {
              return actions.restart();
            }
          }}
          onCancel={() => {
            onPayPalCancel();
          }}
          onError={(err) => {
            onPayPalError(err);
          }}
        />
      </div>
      <p className="text-[11px] text-slate-500 text-center leading-relaxed">
        Choose <strong className="text-slate-700">PayPal</strong> to pay with your PayPal account, or{' '}
        <strong className="text-slate-700">Debit or Credit Card</strong> to enter your Visa, Mastercard, Amex, or Discover card directly via PayPal.
      </p>
    </div>
  );
};

function normalizeSdkEnvironment(env?: string): 'production' | 'sandbox' {
  const normalized = (env || '').trim().toLowerCase();
  return normalized === 'live' || normalized === 'production' ? 'production' : 'sandbox';
}

const PayPalCheckoutModal: React.FC<PayPalCheckoutModalProps> = ({
  payload,
  amount,
  subtotal,
  tax,
  title,
  onSuccess,
  onCancel,
}) => {
  const [clientId, setClientId] = useState<string>('');
  const [sdkEnvironment, setSdkEnvironment] = useState<'production' | 'sandbox'>(
    normalizeSdkEnvironment(process.env.NEXT_PUBLIC_PAYPAL_ENVIRONMENT)
  );
  const [currency, setCurrency] = useState<string>(
    (process.env.NEXT_PUBLIC_PAYPAL_CURRENCY || 'CAD').trim().toUpperCase()
  );
  const [isLoadingConfig, setIsLoadingConfig] = useState<boolean>(true);
  const [isCapturing, setIsCapturing] = useState(false);
  const [isCardSubmitting, setIsCardSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [displayAmount, setDisplayAmount] = useState<number>(amount);
  const [displaySubtotal, setDisplaySubtotal] = useState<number | undefined>(subtotal);
  const [displayTax, setDisplayTax] = useState<number | undefined>(tax);

  // Refs prevent PayPalButtons/CardFields closures from capturing stale props without remounting the SDK
  const payloadRef = useRef(payload);
  const onSuccessRef = useRef(onSuccess);
  payloadRef.current = payload;
  onSuccessRef.current = onSuccess;

  useEffect(() => {
    setDisplayAmount(amount);
    setDisplaySubtotal(subtotal);
    setDisplayTax(tax);
  }, [amount, subtotal, tax]);

  // Always load runtime PayPal configuration from the server so live/sandbox environment and
  // Client ID stay 100% in sync with server environment variables (e.g. Hostinger / Vercel).
  useEffect(() => {
    let isMounted = true;
    const fallbackClientId = (process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID || '').trim();
    const fallbackEnv = normalizeSdkEnvironment(process.env.NEXT_PUBLIC_PAYPAL_ENVIRONMENT);
    const fallbackCurrency = (process.env.NEXT_PUBLIC_PAYPAL_CURRENCY || 'CAD').trim().toUpperCase();

    fetch('/api/payments/config', { cache: 'no-store' })
      .then((res) => res.json())
      .then((data) => {
        if (!isMounted) return;
        if (data.success && data.clientId) {
          setClientId(String(data.clientId).trim());
          setSdkEnvironment(normalizeSdkEnvironment(data.environment));
          setCurrency(String(data.currency || fallbackCurrency).trim().toUpperCase());
        } else if (fallbackClientId) {
          setClientId(fallbackClientId);
          setSdkEnvironment(fallbackEnv);
          setCurrency(fallbackCurrency);
        } else {
          setError('PayPal payment gateway is not configured. Please contact support.');
        }
      })
      .catch(() => {
        if (!isMounted) return;
        if (fallbackClientId) {
          setClientId(fallbackClientId);
          setSdkEnvironment(fallbackEnv);
          setCurrency(fallbackCurrency);
        } else {
          setError('Unable to reach payment configuration service. Please try again.');
        }
      })
      .finally(() => {
        if (isMounted) setIsLoadingConfig(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  // Suppress harmless PayPal zoid teardown rejections when closing the modal or popup
  useEffect(() => {
    const handleUnhandledRejection = (event: PromiseRejectionEvent) => {
      const reason = event.reason;
      const msg = String(reason?.message || reason || '');
      if (
        msg.includes('Component closed') ||
        msg.includes('paypal_js_sdk_v5_unhandled_exception') ||
        msg.includes('zoid')
      ) {
        event.preventDefault();
      }
    };

    window.addEventListener('unhandledrejection', handleUnhandledRejection);
    return () => {
      window.removeEventListener('unhandledrejection', handleUnhandledRejection);
    };
  }, []);

  // Load both `buttons` and `card-fields` with `card` funding explicitly enabled
  // so both PayPal Wallet and Credit/Debit Card payments are available immediately.
  const scriptOptions = useMemo(
    () => ({
      clientId,
      environment: sdkEnvironment,
      currency,
      intent: 'capture',
      components: 'buttons,card-fields',
      enableFunding: 'card',
      locale: 'en_CA',
    }),
    [clientId, sdkEnvironment, currency]
  );

  const handleCreateOrder = async (paymentSource?: string): Promise<string> => {
    setError(null);
    const res = await fetch('/api/payments/create-order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...payloadRef.current,
        payment_source: paymentSource || 'paypal',
      }),
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.success || !data.orderId) {
      const msg = data.message || 'Could not initialize PayPal order.';
      setError(msg);
      throw new Error(msg);
    }

    if (typeof data.amount === 'number') setDisplayAmount(data.amount);
    if (typeof data.subtotal === 'number') setDisplaySubtotal(data.subtotal);
    if (typeof data.tax === 'number') setDisplayTax(data.tax);

    return data.orderId;
  };

  const handleApproveOrder = async (orderId: string): Promise<ApproveOutcome> => {
    setIsCapturing(true);
    setError(null);
    try {
      const res = await fetch('/api/payments/capture-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderId }),
      });

      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success) {
        onSuccessRef.current(data.receipt_id || orderId, data);
        return { ok: true };
      }

      if (data.issue === 'INSTRUMENT_DECLINED' || data.recoverable) {
        setError(
          'Your card was declined by the card issuer. Please check your card details or try another Visa/Mastercard.'
        );
        return { ok: false, recoverable: true };
      }

      setError(
        data.message || 'Payment capture failed. Please try again or use another payment method.'
      );
      return { ok: false, recoverable: false };
    } catch (err) {
      console.error(err);
      setError(
        'A network error occurred while finalizing your payment. Please check your Payment Portal before retrying.'
      );
      return { ok: false, recoverable: false };
    } finally {
      setIsCapturing(false);
    }
  };

  const handlePayPalCancel = () => {
    setIsCapturing(false);
    setIsCardSubmitting(false);
    setError(null);
  };

  const handlePayPalError = (err: any) => {
    setIsCapturing(false);
    setIsCardSubmitting(false);
    const errStr = String(err?.message || err || '');
    if (
      errStr.includes('closed') ||
      errStr.includes('detected') ||
      errStr.includes('cancel')
    ) {
      return;
    }
    setError(
      err?.message && !errStr.includes('zoid')
        ? `Payment error: ${err.message}`
        : 'An error occurred during PayPal checkout. Please check your card details and try again.'
    );
  };

  const computedSubtotal =
    typeof displaySubtotal === 'number'
      ? displaySubtotal
      : Math.round((displayAmount / 1.13) * 100) / 100;
  const computedTax =
    typeof displayTax === 'number'
      ? displayTax
      : Math.round((displayAmount - computedSubtotal) * 100) / 100;

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-50 flex items-start sm:items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl w-full max-w-lg max-h-[92dvh] shadow-2xl border border-slate-100/80 overflow-hidden flex flex-col my-auto animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="px-5 sm:px-7 pt-5 sm:pt-6 pb-3.5 flex justify-between items-center border-b border-slate-100 shrink-0">
          <div>
            <h3 className="text-lg font-black text-slate-800 flex items-center gap-2">
              <span className="material-icons text-primary">shield</span>
              Secure Payment Gateway
            </h3>
            <p className="text-[11px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">
              PayPal &amp; Credit / Debit Cards • Powered by PayPal
            </p>
          </div>
          <button
            type="button"
            disabled={isCapturing || isCardSubmitting}
            onClick={onCancel}
            aria-label="Close payment modal"
            className="text-slate-400 hover:text-slate-600 transition-colors w-8 h-8 rounded-full hover:bg-slate-50 flex items-center justify-center disabled:opacity-50 cursor-pointer"
          >
            <span className="material-icons">close</span>
          </button>
        </div>

        {/* Payment Summary */}
        <div className="bg-slate-50/80 px-6 sm:px-8 py-4 border-b border-slate-100 shrink-0 space-y-1.5">
          {title && (
            <p className="text-xs font-bold text-slate-600 truncate mb-2">{title}</p>
          )}
          <div className="flex justify-between items-center text-xs text-slate-500 font-medium">
            <span>Subtotal</span>
            <span className="font-bold text-slate-700">${computedSubtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between items-center text-xs text-slate-500 font-medium">
            <span>Tax (13% HST)</span>
            <span className="font-bold text-slate-700">${computedTax.toFixed(2)}</span>
          </div>
          <div className="flex justify-between items-center pt-2 border-t border-slate-200/70">
            <span className="text-xs font-black text-slate-600 uppercase tracking-widest">
              Total Due
            </span>
            <span className="text-2xl font-black text-slate-900">
              ${displayAmount.toFixed(2)} {currency}
            </span>
          </div>
        </div>

        {/* Scrollable Content Area (accommodates PayPal Buttons, expanded Debit/Credit Card form, or ACDC Card Fields) */}
        <div className="p-6 sm:p-8 flex-1 overflow-y-auto relative">
          {/* Capturing Overlay */}
          {isCapturing && (
            <div className="absolute inset-0 bg-white/95 backdrop-blur-sm z-20 flex flex-col items-center justify-center p-6 text-center">
              <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4" />
              <h4 className="font-black text-slate-800">Finalizing Payment...</h4>
              <p className="text-xs text-slate-500 mt-2 max-w-xs">
                Please do not close or refresh this window while PayPal confirms your payment and activates your promotion.
              </p>
            </div>
          )}

          {/* Error Banner */}
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-2xl mb-5 flex gap-3 items-start animate-in fade-in duration-200">
              <span className="material-icons text-xl mt-0.5 shrink-0">error_outline</span>
              <div className="flex-1">
                <p className="text-sm font-bold">Payment Notice</p>
                <p className="text-xs mt-1 leading-relaxed">{error}</p>
              </div>
            </div>
          )}

          {/* PayPal & Debit/Credit Card Checkout */}
          {isLoadingConfig ? (
            <div className="flex flex-col items-center justify-center py-10 text-center">
              <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin mb-3" />
              <p className="text-sm font-black text-slate-700">Initializing Payment Gateway...</p>
            </div>
          ) : clientId ? (
            <div className="space-y-4">
              {/* Accepted Methods Banner */}
              <div className="bg-slate-50 border border-slate-200/70 rounded-2xl p-3.5 space-y-2">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-[10px] font-black px-2 py-0.5 rounded-md border bg-[#FFC439]/25 text-[#003087] border-[#FFC439]">
                      PayPal
                    </span>
                    {['VISA', 'Mastercard', 'AMEX', 'Discover'].map((brand) => (
                      <span
                        key={brand}
                        className={`text-[10px] font-black px-2 py-0.5 rounded-md border ${
                          brand === 'VISA'
                            ? 'bg-blue-50 text-[#1A1F71] border-blue-200'
                            : 'bg-white text-slate-600 border-slate-200'
                        }`}
                      >
                        {brand}
                      </span>
                    ))}
                  </div>
                  <span className="text-[10px] font-bold text-slate-500">
                    PayPal &amp; Card Payments
                  </span>
                </div>
                <p className="text-xs text-slate-600 font-medium">
                  Pay{' '}
                  <strong className="text-slate-900">
                    ${displayAmount.toFixed(2)} {currency}
                  </strong>{' '}
                  using your <strong className="text-slate-800">PayPal account</strong> or any{' '}
                  <strong className="text-slate-800">Credit / Debit Card</strong> processed securely by PayPal.
                </p>
              </div>

              <PayPalScriptProvider
                key={`${clientId}-${sdkEnvironment}-${currency}`}
                options={scriptOptions}
              >
                <PayPalCheckoutInner
                  amount={displayAmount}
                  currency={currency}
                  disabled={isCapturing || isCardSubmitting}
                  isCardSubmitting={isCardSubmitting}
                  setIsCardSubmitting={setIsCardSubmitting}
                  setError={setError}
                  createOrder={handleCreateOrder}
                  onApprove={handleApproveOrder}
                  onPayPalCancel={handlePayPalCancel}
                  onPayPalError={handlePayPalError}
                />
              </PayPalScriptProvider>
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-sm font-bold text-slate-600">
                Payment gateway is temporarily unavailable.
              </p>
              <button
                type="button"
                onClick={onCancel}
                className="mt-4 text-xs font-black uppercase tracking-widest bg-slate-100 hover:bg-slate-200 text-slate-700 px-4 py-2 rounded-xl transition-colors cursor-pointer"
              >
                Go Back
              </button>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-slate-50/70 px-6 sm:px-8 py-4 border-t border-slate-100 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-1.5">
            <span className="material-icons text-slate-400 text-sm">lock</span>
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
              PCI DSS Compliant • PayPal Encrypted
            </span>
          </div>
          <button
            type="button"
            disabled={isCapturing || isCardSubmitting}
            onClick={onCancel}
            className="text-xs font-bold text-slate-500 hover:text-slate-800 transition-colors disabled:opacity-50 cursor-pointer"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default PayPalCheckoutModal;
