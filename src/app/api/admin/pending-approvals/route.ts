export const dynamic = 'force-dynamic';
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function GET() {
  try {
    const listings = await prisma.listings.findMany({
      where: { status: 'pending_approval' },
      orderBy: { created_at: 'desc' },
    });
    return NextResponse.json({ success: true, data: listings });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}
