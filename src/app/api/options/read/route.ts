export const dynamic = 'force-dynamic';
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const optionType = searchParams.get('option_type');

    const where: any = {};
    if (optionType) where.option_type = optionType;

    const options = await prisma.options.findMany({
      where,
      orderBy: { id: 'asc' },
    });

    return NextResponse.json({ success: true, data: options });
  } catch (error: any) {
    console.error('Read options error:', error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
