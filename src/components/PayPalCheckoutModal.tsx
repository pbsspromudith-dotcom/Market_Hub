"use client";

import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  PayPalScriptProvider,
  PayPalButtons,
  usePayPalScriptReducer,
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

interface InnerButtonsProps {
  disabled: boolean;
  createOrder: () => Promise<string>;
  onApprove: (orderId: string) => Promise<void>;
  onPayPalCancel: () => void;
  onPayPalError: (err: any) => void;
}

const PayPalButtonsSection: React.FC<InnerButtonsProps> = ({
  disabled,
  createOrder,
  onApprove,
  onPayPalCancel,
  onPayPalError,
}) => {
  const [{ isPending, isRejected }] = usePayPalScriptReducer();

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

  return (
    <div className="relative min-h-[140px]">
      {isPending && (
        <div className="flex flex-col items-center justify-center py-10 text-center">
          <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin mb-3" />
          <p className="text-sm font-black text-slate-700">Loading PayPal &amp; Card Checkout...</p>
          <p className="text-xs text-slate-400 mt-1">
            Establishing secure encrypted connection.
          </p>
        </div>
      )}

      <div className={isPending ? 'opacity-0 pointer-events-none h-0 overflow-hidden' : 'opacity-100'}>
        <PayPalButtons
          disabled={disabled}
          style={{
            layout: 'vertical',
            color: 'gold',
            shape: 'rect',
            label: 'pay',
            height: 46,
            tagline: false,
          }}
          createOrder={async () => {
            return await createOrder();
          }}
          onApprove={async (data) => {
            await onApprove(data.orderID);
          }}
          onCancel={() => {
            onPayPalCancel();
          }}
          onError={(err) => {
            onPayPalError(err);
          }}
        />
      </div>
    </div>
  );
};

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
  const [currency, setCurrency] = useState<string>(
    (process.env.NEXT_PUBLIC_PAYPAL_CURRENCY || 'CAD').trim().toUpperCase()
  );
  const [isLoadingConfig, setIsLoadingConfig] = useState<boolean>(
    !(process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID || '').trim()
  );
  const [isCapturing, setIsCapturing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [displayAmount, setDisplayAmount] = useState<number>(amount);
  const [displaySubtotal, setDisplaySubtotal] = useState<number | undefined>(subtotal);
  const [displayTax, setDisplayTax] = useState<number | undefined>(tax);

  // Refs prevent PayPalButtons closures from capturing stale props without remounting the SDK
  const payloadRef = useRef(payload);
  const onSuccessRef = useRef(onSuccess);
  payloadRef.current = payload;
  onSuccessRef.current = onSuccess;

  useEffect(() => {
    setDisplayAmount(amount);
    setDisplaySubtotal(subtotal);
    setDisplayTax(tax);
  }, [amount, subtotal, tax]);

  // Runtime fallback in case NEXT_PUBLIC_PAYPAL_CLIENT_ID was updated on the server without rebuild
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

  // PayPal Wallet + Debit/Credit Cards only
  const scriptOptions = useMemo(
    () => ({
      clientId,
      currency,
      intent: 'capture',
      components: 'buttons',
      enableFunding: 'card',
      disableFunding: 'paylater,venmo,applepay,credit',
      locale: 'en_CA',
    }),
    [clientId, currency]
  );

  const handleCreateOrder = async (): Promise<string> => {
    setError(null);
    const res = await fetch('/api/payments/create-order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payloadRef.current),
    });

    const data = await res.json();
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

  const handleApproveOrder = async (orderId: string): Promise<void> => {
    setIsCapturing(true);
    setError(null);
    try {
      const res = await fetch('/api/payments/capture-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderId }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        onSuccessRef.current(data.receipt_id || orderId, data);
      } else {
        setError(
          data.message || 'Payment capture failed. Please try again or use another payment method.'
        );
      }
    } catch (err) {
      console.error(err);
      setError(
        'A network error occurred while finalizing your payment. Please check your Payment Portal before retrying.'
      );
    } finally {
      setIsCapturing(false);
    }
  };

  const handlePayPalCancel = () => {
    setIsCapturing(false);
    setError(null);
  };

  const handlePayPalError = (err: any) => {
    setIsCapturing(false);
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
        : 'An error occurred during PayPal checkout. Please try again.'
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
              Powered by PayPal • PayPal &amp; Credit / Debit Cards
            </p>
          </div>
          <button
            type="button"
            disabled={isCapturing}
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

        {/* Scrollable Content Area (accommodates expanded PayPal inline Credit/Debit Card form) */}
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

          {/* PayPal & Debit/Credit Card Buttons */}
          {isLoadingConfig ? (
            <div className="flex flex-col items-center justify-center py-10 text-center">
              <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin mb-3" />
              <p className="text-sm font-black text-slate-700">Initializing Payment Gateway...</p>
            </div>
          ) : clientId ? (
            <div className="space-y-4">
              <p className="text-xs text-slate-500 font-medium text-center">
                Choose <strong className="text-slate-700">PayPal</strong> or pay directly with your{' '}
                <strong className="text-slate-700">Debit or Credit Card</strong> (no PayPal account required).
              </p>

              <PayPalScriptProvider options={scriptOptions}>
                <PayPalButtonsSection
                  disabled={isCapturing}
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
            disabled={isCapturing}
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
