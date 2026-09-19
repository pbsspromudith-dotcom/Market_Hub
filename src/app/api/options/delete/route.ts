export const dynamic = 'force-dynamic';
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function DELETE(request: NextRequest) {
  try {
    const { id } = await request.json();

    if (!id) {
      return NextResponse.json({ success: false, message: 'id is required.' }, { status: 400 });
    }

    await prisma.options.delete({ where: { id: parseInt(id, 10) } });

    return NextResponse.json({ success: true, message: 'Option deleted successfully.' });
  } catch (error: any) {
    console.error('Delete option error:', error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
