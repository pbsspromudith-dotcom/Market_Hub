import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function GET() {
  try {
    const stages = await prisma.approval_stages.findMany({ orderBy: { stage_order: 'asc' } });
    return NextResponse.json({ success: true, data: stages });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { stage_name, description, stage_order, is_active } = body;
    const stage = await prisma.approval_stages.create({ data: { stage_name, description, stage_order: stage_order || 0, is_active: is_active !== false } });
    return NextResponse.json({ success: true, data: stage }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}
