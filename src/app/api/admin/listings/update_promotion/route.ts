import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { listing_id, is_top_ad, is_highlighted, is_urgent, is_home_gallery, promotion_expires_at } = body;

    if (!listing_id) return NextResponse.json({ success: false, message: 'listing_id required' }, { status: 400 });

    const updates: any = {};
    if (is_top_ad !== undefined) updates.is_top_ad = Boolean(is_top_ad);
    if (is_highlighted !== undefined) updates.is_highlighted = Boolean(is_highlighted);
    if (is_urgent !== undefined) updates.is_urgent = Boolean(is_urgent);
    if (is_home_gallery !== undefined) updates.is_home_gallery = Boolean(is_home_gallery);

    if (promotion_expires_at) {
      updates.promotion_expires_at = new Date(promotion_expires_at);
    } else if (updates.is_top_ad === false && updates.is_home_gallery === false && updates.is_highlighted === false && updates.is_urgent === false) {
      updates.promotion_expires_at = null;
    }

    const updatedListing = await prisma.listings.update({
      where: { id: parseInt(listing_id, 10) },
      data: updates,
    });

    return NextResponse.json({ success: true, message: 'Listing promotions updated successfully', listing: updatedListing });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: 'Failed to update listing promotions: ' + error.message }, { status: 500 });
  }
}
