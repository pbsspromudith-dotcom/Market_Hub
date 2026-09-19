import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { sendEmail, getThemedEmailHtml } from '@/lib/email';

export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { listing_id, recipient_email, outreach_type, subject, message_body } = body;

    if (!listing_id) return NextResponse.json({ success: false, message: 'listing_id is required' }, { status: 400 });
    if (!recipient_email || !recipient_email.includes('@')) return NextResponse.json({ success: false, message: 'A valid recipient email address is required' }, { status: 400 });

    const listing = await prisma.listings.findUnique({
      where: { id: parseInt(listing_id, 10) },
      select: { id: true, title: true, price: true, category: true, location: true, image: true, user_id: true, contact_email: true },
    });

    if (!listing) return NextResponse.json({ success: false, message: 'Listing not found' }, { status: 404 });

    const listingTitle = listing.title || 'Your advertisement';
    const listingUrl = `https://hitads.ca/item/${listing.id}`;

    let emailSubject = subject?.trim() || (outreach_type === 'custom_message'
      ? `Message from HitAds.ca regarding "${listingTitle}"`
      : `Boost your sales: Promote "${listingTitle}" on HitAds.ca!`);

    let emailHtml = '';
    if (outreach_type === 'custom_message') {
      const formattedBody = (message_body || '').replace(/\n/g, '<br/>');
      emailHtml = getThemedEmailHtml(emailSubject, `<h2 style="font-size:20px;font-weight:800;color:#0F172A;margin:0 0 16px 0;">Notice Regarding Your Advertisement</h2><div style="background-color:#F8FAFC;border:1px solid #E2E8F0;border-radius:12px;padding:16px;margin-bottom:24px;"><p style="margin:0;font-size:14px;color:#475569;"><strong>Ad Title:</strong> ${listingTitle}</p></div><div style="font-size:14px;line-height:1.7;color:#334155;margin-bottom:28px;">${formattedBody}</div><div style="text-align:center;margin:30px 0;"><a href="${listingUrl}" style="background-color:#FD3D28;color:#fff;padding:12px 28px;text-decoration:none;border-radius:9999px;font-weight:700;font-size:14px;display:inline-block;">View Your Listing on HitAds</a></div>`);
    } else {
      emailHtml = getThemedEmailHtml(emailSubject, `<h2 style="font-size:22px;font-weight:900;color:#0F172A;margin:0 0 12px 0;">Get 10x More Views & Sell Faster!</h2><p style="font-size:14px;color:#475569;line-height:1.6;margin:0 0 20px 0;">Your listing <strong>"${listingTitle}"</strong> is live on HitAds.ca.</p><div style="text-align:center;margin:32px 0 20px 0;"><a href="${listingUrl}" style="background-color:#FD3D28;color:#fff;padding:14px 36px;text-decoration:none;border-radius:9999px;font-weight:800;font-size:15px;display:inline-block;">Promote Your Ad Now</a></div>`);
    }

    await sendEmail(recipient_email, emailSubject, emailHtml);
    return NextResponse.json({ success: true, message: `Email sent successfully to ${recipient_email}` });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message || 'Failed to send promotion email' }, { status: 500 });
  }
}
