import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { sendEmail, getThemedEmailHtml } from '@/lib/email';

export async function POST(req: Request) {
  try {
    const data = await req.json();

    if (!data.listing_id || !data.sender_id || !data.receiver_id || !data.message) {
      return NextResponse.json({ success: false, error: 'Required fields missing' }, { status: 400 });
    }

    const msg = await prisma.messages.create({
      data: {
        listing_id: parseInt(data.listing_id, 10),
        sender_id: parseInt(data.sender_id, 10),
        receiver_id: parseInt(data.receiver_id, 10),
        message: data.message,
        sender_name: data.sender_name || null,
      },
    });

    // Send email notification to receiver
    try {
      const receiver = await prisma.users.findUnique({
        where: { id: parseInt(data.receiver_id, 10) },
        select: { email: true, name: true },
      });

      if (receiver?.email) {
        const emailHtml = getThemedEmailHtml(
          'New Message on HitAds.ca',
          `<h1 style="margin: 0 0 15px 0; font-size: 22px; font-weight: 800; color: #111111; text-align: center;">New Message</h1>
          <p style="margin: 0 0 25px 0; font-size: 15px; line-height: 1.6; color: #5B616A; text-align: center;">
            You have received a new message on HitAds.ca from ${data.sender_name || 'a user'}.
          </p>`
        );
        await sendEmail(receiver.email, 'HitAds.ca - New Message', emailHtml);
      }
    } catch (emailErr) {
      console.error('Failed to send message notification:', emailErr);
    }

    return NextResponse.json({ success: true, data: msg }, { status: 201 });
  } catch (error) {
    console.error('Create message error:', error);
    return NextResponse.json({ success: false, error: 'Database error' }, { status: 500 });
  }
}
