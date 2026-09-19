export const dynamic = 'force-dynamic';
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const { id, option_type, option_value } = await request.json();

    if (!id) {
      return NextResponse.json({ success: false, message: 'id is required.' }, { status: 400 });
    }

    await prisma.options.update({
      where: { id: parseInt(id, 10) },
      data: { option_type, option_value },
    });

    return NextResponse.json({ success: true, message: 'Option updated successfully.' });
  } catch (error: any) {
    console.error('Update option error:', error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
