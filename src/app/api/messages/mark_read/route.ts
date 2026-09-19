import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function POST(req: Request) {
  try {
    const data = await req.json();

    if (!data.id) {
      return NextResponse.json({ success: false, error: 'Message ID required' }, { status: 400 });
    }

    await prisma.messages.update({
      where: { id: parseInt(data.id, 10) },
      data: { is_read: true },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Mark read error:', error);
    return NextResponse.json({ success: false, error: 'Database error' }, { status: 500 });
  }
}
