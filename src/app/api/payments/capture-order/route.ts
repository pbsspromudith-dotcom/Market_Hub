import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import { sendEmail } from '@/lib/email';
import { buildInvoiceData, generateInvoiceEmailHtml } from '@/lib/invoice';
import { capturePayPalOrder, extractPayPalError } from '@/lib/paypal';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const orderId = String(body.orderId || body.order_id || '').trim();

    if (!orderId) {
      return NextResponse.json(
        { success: false, message: 'orderId is required' },
        { status: 400 }
      );
    }

    // 1. Find the pending (or previously declined retryable) transaction by PayPal Order ID (`ticket` column)
    const { data: transaction } = await supabase
      .from('transactions')
      .select('*')
      .eq('ticket', orderId)
      .in('status', ['pending', 'declined'])
      .maybeSingle();

    if (!transaction) {
      // Idempotency check if already captured and completed
      const { data: completed } = await supabase
        .from('transactions')
        .select('*')
        .eq('ticket', orderId)
        .eq('status', 'completed')
        .maybeSingle();

      if (completed) {
        return NextResponse.json({
          success: true,
          order_id: orderId,
          receipt_id: completed.receipt_id || orderId,
          message: 'Transaction already verified',
        });
      }

      return NextResponse.json(
        { success: false, message: 'Transaction not found or already processed' },
        { status: 404 }
      );
    }

    // 2. Capture the approved order with PayPal server-to-server
    let captureResult;
    try {
      captureResult = await capturePayPalOrder(orderId);
    } catch (captureErr: any) {
      const parsedErr = extractPayPalError(
        captureErr,
        'PayPal capture failed. Your card/account was not charged.'
      );
      const isRecoverable = parsedErr.issue === 'INSTRUMENT_DECLINED';

      // Keep status `pending` on recoverable INSTRUMENT_DECLINED so PayPal `actions.restart()`
      // can retry capturing the same orderId cleanly after the buyer updates their card.
      await supabase
        .from('transactions')
        .update({
          status: isRecoverable ? 'pending' : 'declined',
          response_code: parsedErr.issue || 'CAPTURE_ERROR',
        })
        .eq('id', transaction.id);

      const status =
        parsedErr.httpStatus && parsedErr.httpStatus >= 400 && parsedErr.httpStatus < 600
          ? parsedErr.httpStatus
          : isRecoverable
          ? 422
          : 402;

      return NextResponse.json(
        {
          success: false,
          message: parsedErr.message,
          issue: parsedErr.issue || null,
          debugId: parsedErr.debugId || null,
          recoverable: isRecoverable,
        },
        { status }
      );
    }

    const isApproved =
      captureResult.captureStatus === 'COMPLETED' ||
      captureResult.status === 'COMPLETED';
    const receiptId = captureResult.captureId || orderId;

    if (!isApproved) {
      await supabase
        .from('transactions')
        .update({
          status: 'declined',
          receipt_id: receiptId,
          response_code: captureResult.captureStatus,
          payment_type: captureResult.paymentType,
        })
        .eq('id', transaction.id);

      return NextResponse.json(
        {
          success: false,
          message: `Payment was not completed by PayPal (status: ${captureResult.captureStatus}).`,
        },
        { status: 402 }
      );
    }

    // 3. Parse which promotions were selected
    const promotions = (transaction.promotions || '').split(',').filter(Boolean);
    const promoUpdate: Record<string, any> = {};
    let maxDurationDays = 7;

    for (const promo of promotions) {
      const [type, daysStr] = promo.split(':');
      const days = parseInt(daysStr, 10);

      if (!isNaN(days) && days > maxDurationDays) {
        maxDurationDays = days;
      }

      if (type === 'plan_boost') {
        promoUpdate.is_top_ad = true;
        if (maxDurationDays < 30) maxDurationDays = 30;
      }
      if (type === 'plan_premium') {
        promoUpdate.is_top_ad = true;
        promoUpdate.is_home_gallery = true;
        promoUpdate.is_highlighted = true;
        if (maxDurationDays < 30) maxDurationDays = 30;
      }
      if (type === 'top_ad') promoUpdate.is_top_ad = true;
      if (type === 'highlighted') promoUpdate.is_highlighted = true;
      if (type === 'urgent') promoUpdate.is_urgent = true;
      if (type === 'home_gallery') promoUpdate.is_home_gallery = true;
    }

    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + maxDurationDays);
    promoUpdate.promotion_expires_at = expiresAt.toISOString();

    // 4. Mark transaction completed
    const { error: txError } = await supabase
      .from('transactions')
      .update({
        status: 'completed',
        receipt_id: receiptId,
        response_code: captureResult.captureStatus,
        payment_type: captureResult.paymentType,
      })
      .eq('id', transaction.id);

    if (txError) throw txError;

    // 5. Activate promotions on the listing
    const { error: listingError } = await supabase
      .from('listings')
      .update(promoUpdate)
      .eq('id', transaction.listing_id);

    if (listingError) throw listingError;

    // 6. Fetch user & listing details to build official Invoice and send email
    const { data: user } = await supabase
      .from('users')
      .select('id, name, email, phone')
      .eq('id', transaction.user_id)
      .maybeSingle();

    const { data: listing } = await supabase
      .from('listings')
      .select('id, title')
      .eq('id', transaction.listing_id)
      .maybeSingle();

    const invoiceData = buildInvoiceData(
      {
        ...transaction,
        status: 'completed',
        receipt_id: receiptId,
        payment_type: captureResult.paymentType,
        card_brand: captureResult.cardBrand,
        card_last_digits: captureResult.cardLastDigits,
      },
      user,
      listing
    );

    const recipientEmail = user?.email || captureResult.payerEmail;
    if (recipientEmail) {
      try {
        const emailHtml = generateInvoiceEmailHtml(invoiceData);
        await sendEmail(
          recipientEmail,
          `Official Invoice ${invoiceData.invoiceNo} - HitAds.ca Promotion Payment`,
          emailHtml
        );
      } catch (emailErr) {
        console.error('Failed to send invoice email:', emailErr);
      }
    }

    return NextResponse.json({
      success: true,
      order_id: orderId,
      receipt_id: receiptId,
      payment_type: captureResult.paymentType,
      card_brand: captureResult.cardBrand,
      card_last_digits: captureResult.cardLastDigits,
      card_type: captureResult.cardType,
      invoice: invoiceData,
      promotions_activated: promotions,
      expires_at: expiresAt.toISOString(),
    });
  } catch (error: any) {
    console.error('PayPal capture-order error:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'Server error during payment capture: ' + error.message,
      },
      { status: 500 }
    );
  }
}
