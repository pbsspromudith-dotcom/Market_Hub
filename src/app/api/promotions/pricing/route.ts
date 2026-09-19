import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function GET() {
  try {
    const pricing = await prisma.promotion_pricing.findMany({
      where: { is_active: true },
      orderBy: [{ promotion_type: 'asc' }, { duration_days: 'asc' }],
    });

    return NextResponse.json({ success: true, data: pricing });
  } catch (error: any) {
    console.error('Error fetching promotion pricing:', error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
