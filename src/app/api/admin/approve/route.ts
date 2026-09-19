import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { sendEmail, getThemedEmailHtml } from '@/lib/email';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { listing_id, action, reviewer_id, review_note } = body;
    if (!listing_id || !action) return NextResponse.json({ success: false, message: 'listing_id and action required' }, { status: 400 });

    const newStatus = action === 'approve' ? 'active' : action === 'reject' ? 'rejected' : null;
    if (!newStatus) return NextResponse.json({ success: false, message: 'Invalid action' }, { status: 400 });

    await prisma.listings.update({
      where: { id: parseInt(listing_id, 10) },
      data: { status: newStatus, rejection_reason: action === 'reject' ? (review_note || null) : null },
    });

    // Update approval records
    await prisma.listing_approvals.updateMany({
      where: { listing_id: parseInt(listing_id, 10), status: 'pending' },
      data: { status: action === 'approve' ? 'approved' : 'rejected', reviewed_by: reviewer_id ? parseInt(reviewer_id, 10) : null, review_note: review_note || null, reviewed_at: new Date() },
    });

    // Send email notification
    try {
      const listing = await prisma.listings.findUnique({ where: { id: parseInt(listing_id, 10) }, select: { user_id: true, title: true } });
      if (listing?.user_id) {
        const user = await prisma.users.findUnique({ where: { id: listing.user_id }, select: { email: true } });
        if (user?.email) {
          const statusText = action === 'approve' ? 'Approved ✅' : 'Rejected ❌';
          const emailHtml = getThemedEmailHtml('Listing Review Update', `<h1 style="text-align:center;font-size:22px;font-weight:800;color:#111;">Listing ${statusText}</h1><p style="text-align:center;color:#5B616A;">Your listing "<strong>${listing.title}</strong>" has been ${action === 'approve' ? 'approved and is now live' : 'rejected'}.</p>${review_note ? `<p style="text-align:center;color:#5B616A;"><strong>Note:</strong> ${review_note}</p>` : ''}`);
          await sendEmail(user.email, `HitAds.ca - Listing ${statusText}`, emailHtml);
        }
      }
    } catch (e) { console.error('Failed to send approval email:', e); }

    return NextResponse.json({ success: true, message: `Listing ${newStatus}` });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}
