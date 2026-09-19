import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function GET() {
  try {
    const pricing = await prisma.promotion_pricing.findMany({ orderBy: [{ promotion_type: 'asc' }, { duration_days: 'asc' }] });
    return NextResponse.json({ success: true, data: pricing });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { id, promotion_type, duration_days, price, is_active } = body;
    if (id) {
      const updated = await prisma.promotion_pricing.update({ where: { id }, data: { promotion_type, duration_days, price, is_active } });
      return NextResponse.json({ success: true, data: updated });
    } else {
      const created = await prisma.promotion_pricing.create({ data: { promotion_type, duration_days, price, is_active: is_active !== false } });
      return NextResponse.json({ success: true, data: created }, { status: 201 });
    }
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const { id } = await req.json();
    if (!id) return NextResponse.json({ success: false, message: 'id required' }, { status: 400 });
    await prisma.promotion_pricing.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}
