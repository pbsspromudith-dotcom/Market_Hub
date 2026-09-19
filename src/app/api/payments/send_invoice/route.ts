import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { sendEmail } from '@/lib/email';
import { buildInvoiceData, generateInvoiceEmailHtml } from '@/lib/invoice';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { transaction_id, recipient_email } = body;

    if (!transaction_id) {
      return NextResponse.json({ success: false, message: 'transaction_id is required' }, { status: 400 });
    }

    const tx = await prisma.transactions.findUnique({
      where: { id: parseInt(String(transaction_id), 10) },
    });

    if (!tx) {
      return NextResponse.json({ success: false, message: 'Transaction not found' }, { status: 404 });
    }

    const user = await prisma.users.findUnique({
      where: { id: tx.user_id },
      select: { id: true, name: true, email: true, phone: true },
    });

    const listing = await prisma.listings.findUnique({
      where: { id: tx.listing_id },
      select: { id: true, title: true },
    });

    const invoice = buildInvoiceData(tx, user, listing);
    const targetEmail = recipient_email || user?.email;

    if (!targetEmail) {
      return NextResponse.json({ success: false, message: 'No recipient email found for this transaction' }, { status: 400 });
    }

    const emailHtml = generateInvoiceEmailHtml(invoice);
    await sendEmail(targetEmail, `Official Invoice ${invoice.invoiceNo} - HitAds.ca Promotion Payment`, emailHtml);

    return NextResponse.json({ success: true, message: `Invoice ${invoice.invoiceNo} successfully sent to ${targetEmail}`, invoice });
  } catch (error: any) {
    console.error('Error sending invoice email:', error);
    return NextResponse.json({ success: false, message: 'Failed to send invoice email: ' + error.message }, { status: 500 });
  }
}
