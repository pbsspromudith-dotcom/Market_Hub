export const dynamic = 'force-dynamic';
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const userId = searchParams.get('user_id');

    if (!userId) {
      return NextResponse.json({ error: 'user_id required' }, { status: 400 });
    }

    const uid = parseInt(userId, 10);

    const messages = await prisma.messages.findMany({
      where: {
        OR: [{ sender_id: uid }, { receiver_id: uid }],
      },
      orderBy: { created_at: 'desc' },
    });

    return NextResponse.json(messages);
  } catch (error) {
    console.error('Read messages error:', error);
    return NextResponse.json({ error: 'Database error' }, { status: 500 });
  }
}
