export const dynamic = 'force-dynamic';
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { listing_id, meta_title, meta_desc, keywords, focus_keyword, image_alt_text, reset } = body;

    if (!listing_id) {
      return NextResponse.json({ success: false, message: 'listing_id is required' }, { status: 400 });
    }

    const id = parseInt(String(listing_id), 10);

    if (reset) {
      // Delete custom SEO record
      await prisma.listing_seo.deleteMany({
        where: { listing_id: id },
      });

      return NextResponse.json({
        success: true,
        message: 'Listing SEO reset to auto-generation.',
      });
    }

    // Upsert SEO record
    const payload = {
      meta_title: meta_title?.trim() || null,
      meta_desc: meta_desc?.trim() || null,
      keywords: keywords?.trim() || null,
      focus_keyword: focus_keyword?.trim() || null,
      image_alt_text: image_alt_text?.trim() || null,
      updated_at: new Date(),
    };

    const existing = await prisma.listing_seo.findUnique({
      where: { listing_id: id },
    });

    if (existing) {
      await prisma.listing_seo.update({
        where: { listing_id: id },
        data: payload,
      });
    } else {
      await prisma.listing_seo.create({
        data: { listing_id: id, ...payload },
      });
    }

    return NextResponse.json({
      success: true,
      message: 'Listing SEO updated successfully.',
    });
  } catch (error: any) {
    console.error('Error updating listing SEO:', error);
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}
