import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function GET(req: Request) {
  try {
    const users = await prisma.users.findMany({
      orderBy: { id: 'desc' },
    });

    const sanitized = users.map(({ password, ...rest }) => rest);
    return NextResponse.json(sanitized);
  } catch (error) {
    console.error('Read users error:', error);
    return NextResponse.json({ error: 'Database error' }, { status: 500 });
  }
}
