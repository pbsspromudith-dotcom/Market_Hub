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

type CheckoutMode = 'card' | 'all';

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
          <span>Processing via PayPal...</span>
        </>
      ) : (
        <>
          <span className="material-icons text-base">lock</span>
          <span>
            Pay ${amount.toFixed(2)} {currency}
          </span>
        </>
      )}
    </button>
  );
};

interface InnerCheckoutProps {
  mode: CheckoutMode;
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
  mode,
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

  // Automatically detect whether the PayPal Business account is enabled for Advanced Credit
  // and Debit Card Fields (ACDC). When enabled, inline PayPal-hosted card inputs render;
  // otherwise seamlessly fall back to PayPal's live Debit or Credit Card (FUNDING.CARD) button.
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

  const fundingSource = mode === 'card' ? FUNDING.CARD : undefined;

  const buttonStyle = useMemo(
    () =>
      mode === 'card'
        ? {
            layout: 'vertical' as const,
            color: 'black' as const,
            shape: 'rect' as const,
            height: 46,
          }
        : {
            layout: 'vertical' as const,
            color: 'gold' as const,
            shape: 'rect' as const,
            label: 'paypal' as const,
            height: 46,
          },
    [mode]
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

  // Inline PCI-compliant PayPal Card Fields (Advanced Credit & Debit Cards / ACDC)
  if (mode === 'card' && isCardFieldsEligible) {
    return (
      <PayPalCardFieldsProvider
        style={CARD_FIELDS_STYLE}
        createOrder={async () => {
          try {
            return await createOrder('card');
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
    );
  }

  return (
    <div className="relative min-h-[120px]">
      <PayPalButtons
        key={mode}
        fundingSource={fundingSource}
        forceReRender={[mode, currency]}
        disabled={disabled}
        style={buttonStyle}
        createOrder={async (data) => {
          return await createOrder(data?.paymentSource);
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
      >
        {mode === 'card' && (
          <div className="bg-amber-50 border border-amber-200 text-amber-800 p-3.5 rounded-2xl text-xs font-medium leading-relaxed">
            Direct card checkout is temporarily unavailable in this browser session. Please switch to the{' '}
            <strong>PayPal Account</strong> tab above to pay with your Visa or Mastercard via PayPal.
          </div>
        )}
      </PayPalButtons>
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
  const [clientId, setClientId] = useState<string>(
    (process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID || '').trim()
  );
  const [sdkEnvironment, setSdkEnvironment] = useState<'production' | 'sandbox'>(
    normalizeSdkEnvironment(process.env.NEXT_PUBLIC_PAYPAL_ENVIRONMENT)
  );
  const [currency, setCurrency] = useState<string>(
    (process.env.NEXT_PUBLIC_PAYPAL_CURRENCY || 'CAD').trim().toUpperCase()
  );
  const [isLoadingConfig, setIsLoadingConfig] = useState<boolean>(
    !(process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID || '').trim()
  );
  const [paymentMode, setPaymentMode] = useState<CheckoutMode>('card');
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

  // Clear stale error messages when switching between Card and PayPal tabs
  useEffect(() => {
    setError(null);
  }, [paymentMode]);

  // Runtime fallback in case NEXT_PUBLIC_PAYPAL_* env vars were set on the server without rebuild
  useEffect(() => {
    if (clientId) {
      setIsLoadingConfig(false);
      return;
    }

    let isMounted = true;
    fetch('/api/payments/config')
      .then((res) => res.json())
      .then((data) => {
        if (!isMounted) return;
        if (data.success && data.clientId) {
          setClientId(data.clientId);
          if (data.environment) setSdkEnvironment(normalizeSdkEnvironment(data.environment));
          if (data.currency) setCurrency(String(data.currency).toUpperCase());
        } else {
          setError('PayPal payment gateway is not configured. Please contact support.');
        }
      })
      .catch(() => {
        if (isMounted) {
          setError('Unable to reach payment configuration service. Please try again.');
        }
      })
      .finally(() => {
        if (isMounted) setIsLoadingConfig(false);
      });

    return () => {
      isMounted = false;
    };
  }, [clientId]);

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

  // Load both `buttons` and `card-fields` and keep `card` enabled (Visa/Mastercard/Amex/Discover)
  const scriptOptions = useMemo(
    () => ({
      clientId,
      environment: sdkEnvironment,
      currency,
      intent: 'capture',
      components: 'buttons,card-fields',
      enableFunding: 'card,applepay,paylater',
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
        payment_source: paymentSource || (paymentMode === 'card' ? 'card' : 'paypal'),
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
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl w-full max-w-lg max-h-[90vh] shadow-2xl border border-slate-100/80 overflow-hidden flex flex-col my-auto animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="px-6 sm:px-8 pt-6 sm:pt-7 pb-4 flex justify-between items-center border-b border-slate-100 shrink-0">
          <div>
            <h3 className="text-lg font-black text-slate-800 flex items-center gap-2">
              <span className="material-icons text-primary">shield</span>
              Secure Payment Gateway
            </h3>
            <p className="text-[11px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">
              Powered by PayPal • Visa, Mastercard, Amex &amp; PayPal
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

        {/* Scrollable Content Area (accommodates PayPal Card Fields & expanded Debit/Credit Card form) */}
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

          {/* PayPal & Debit/Credit Card Selector + Buttons/CardFields */}
          {isLoadingConfig ? (
            <div className="flex flex-col items-center justify-center py-10 text-center">
              <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin mb-3" />
              <p className="text-sm font-black text-slate-700">Initializing Payment Gateway...</p>
            </div>
          ) : clientId ? (
            <div className="space-y-4">
              {/* Payment Method Tabs */}
              <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-2xl">
                <button
                  type="button"
                  disabled={isCapturing || isCardSubmitting}
                  onClick={() => setPaymentMode('card')}
                  className={`py-2.5 px-3 rounded-xl text-xs font-black flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                    paymentMode === 'card'
                      ? 'bg-slate-900 text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <span className="material-icons text-sm">credit_card</span>
                  <span>Credit / Debit Card</span>
                </button>
                <button
                  type="button"
                  disabled={isCapturing || isCardSubmitting}
                  onClick={() => setPaymentMode('all')}
                  className={`py-2.5 px-3 rounded-xl text-xs font-black flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                    paymentMode === 'all'
                      ? 'bg-slate-900 text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <span className="font-black text-[#0079C1]">P</span>
                  <span>PayPal Account</span>
                </button>
              </div>

              {paymentMode === 'card' ? (
                <div className="space-y-2">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      {['VISA', 'Mastercard', 'AMEX', 'Discover'].map((brand) => (
                        <span
                          key={brand}
                          className={`text-[10px] font-black px-2 py-0.5 rounded-md border ${
                            brand === 'VISA'
                              ? 'bg-blue-50 text-[#1A1F71] border-blue-200'
                              : 'bg-slate-50 text-slate-600 border-slate-200'
                          }`}
                        >
                          {brand}
                        </span>
                      ))}
                    </div>
                    <span className="text-[11px] font-bold text-slate-400">
                      No PayPal account required
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 font-medium">
                    Complete your card payment of{' '}
                    <strong className="text-slate-800">
                      ${displayAmount.toFixed(2)} {currency}
                    </strong>{' '}
                    securely through PayPal.
                  </p>
                </div>
              ) : (
                <p className="text-xs text-slate-500 font-medium text-center">
                  Authorize your{' '}
                  <strong className="text-slate-700">PayPal</strong> or{' '}
                  <strong className="text-slate-700">Debit / Credit Card</strong> payment of{' '}
                  <strong className="text-slate-800">
                    ${displayAmount.toFixed(2)} {currency}
                  </strong>
                  .
                </p>
              )}

              <PayPalScriptProvider options={scriptOptions}>
                <PayPalCheckoutInner
                  mode={paymentMode}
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
