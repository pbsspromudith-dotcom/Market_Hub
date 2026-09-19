import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function POST(req: Request) {
  try {
    const data = await req.json();
    const { user_id, listing_id, promotions, amount, ticket } = data;

    if (!user_id || !listing_id || !promotions || !amount || !ticket) {
      return NextResponse.json({ success: false, error: 'Missing required fields' }, { status: 400 });
    }

    const tx = await prisma.transactions.create({
      data: {
        user_id: parseInt(user_id, 10),
        listing_id: parseInt(listing_id, 10),
        ticket,
        amount: parseFloat(amount),
        promotions: typeof promotions === 'string' ? promotions : JSON.stringify(promotions),
        status: 'pending',
      },
    });

    return NextResponse.json({ success: true, transaction_id: tx.id });
  } catch (error: any) {
    console.error('Payment preload error:', error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
