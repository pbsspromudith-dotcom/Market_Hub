export const dynamic = 'force-dynamic';
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const { option_type, option_value } = await request.json();

    if (!option_type || !option_value) {
      return NextResponse.json({ success: false, message: 'option_type and option_value are required.' }, { status: 400 });
    }

    const option = await prisma.options.create({
      data: { option_type, option_value },
    });

    return NextResponse.json({ success: true, data: option });
  } catch (error: any) {
    console.error('Create option error:', error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
