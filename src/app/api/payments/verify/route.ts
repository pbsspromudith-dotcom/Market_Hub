import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { sendEmail } from '@/lib/email';
import { buildInvoiceData, generateInvoiceEmailHtml } from '@/lib/invoice';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { ticket, response_code, receipt_id } = body;

    if (!ticket) {
      return NextResponse.json({ success: false, message: 'ticket is required' }, { status: 400 });
    }

    // Find the pending transaction
    const transaction = await prisma.transactions.findFirst({
      where: { ticket, status: 'pending' },
    });

    if (!transaction) {
      return NextResponse.json({ success: false, message: 'Transaction not found or already processed' }, { status: 404 });
    }

    const responseCode = parseInt(String(response_code), 10);
    const receiptId = receipt_id || null;

    // Check if payment was approved (response codes 0-49 = approved for Moneris)
    if (!isNaN(responseCode) && responseCode >= 0 && responseCode <= 49) {
      // Payment approved
      let promotions: string[] = [];
      try {
        promotions = JSON.parse(transaction.promotions);
      } catch { promotions = []; }

      // Build promotion update payload
      const promoUpdate: any = {};
      let maxDurationDays = 7;

      for (const promo of promotions) {
        const [type, daysStr] = promo.split(':');
        const days = parseInt(daysStr || '7', 10);
        if (days > maxDurationDays) maxDurationDays = days;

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
      promoUpdate.promotion_expires_at = expiresAt;

      // Update transaction record
      await prisma.transactions.update({
        where: { id: transaction.id },
        data: {
          status: 'completed',
          receipt_id: receiptId,
          response_code: String(responseCode),
          payment_type: 'moneris_checkout',
        },
      });

      // Activate promotions on the listing
      await prisma.listings.update({
        where: { id: transaction.listing_id },
        data: promoUpdate,
      });

      // Fetch user & listing details for invoice
      const user = await prisma.users.findUnique({
        where: { id: transaction.user_id },
        select: { id: true, name: true, email: true, phone: true },
      });

      const listing = await prisma.listings.findUnique({
        where: { id: transaction.listing_id },
        select: { id: true, title: true },
      });

      const invoiceData = buildInvoiceData({ ...transaction, status: 'completed', receipt_id: receiptId }, user, listing);

      if (user?.email) {
        try {
          const emailHtml = generateInvoiceEmailHtml(invoiceData);
          await sendEmail(user.email, `Official Invoice ${invoiceData.invoiceNo} - HitAds.ca Promotion Payment`, emailHtml);
        } catch (emailErr) {
          console.error('Failed to send invoice email:', emailErr);
        }
      }

      return NextResponse.json({
        success: true,
        receipt_id: receiptId,
        invoice: invoiceData,
        promotions_activated: promotions,
        expires_at: expiresAt.toISOString(),
      });
    } else {
      // Payment declined
      await prisma.transactions.update({
        where: { id: transaction.id },
        data: { status: 'declined', response_code: String(responseCode) },
      });

      return NextResponse.json({ success: false, message: 'Payment was declined by the payment processor. Response code: ' + responseCode }, { status: 402 });
    }
  } catch (error: any) {
    console.error('Payment verify error:', error);
    return NextResponse.json({ success: false, message: 'Server error during verification: ' + error.message }, { status: 500 });
  }
}
