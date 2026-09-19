import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function GET() {
  try {
    const templates = await prisma.approval_templates.findMany({ orderBy: { id: 'desc' } });
    return NextResponse.json({ success: true, data: templates });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { template_name, description, is_default, category_id, is_active, stages } = body;
    const tpl = await prisma.approval_templates.create({ data: { template_name, description, is_default: is_default || false, category_id: category_id || null, is_active: is_active !== false } });
    if (Array.isArray(stages)) {
      for (const s of stages) {
        await prisma.approval_template_stages.create({ data: { template_id: tpl.id, stage_id: s.stage_id, stage_order: s.stage_order || 0, is_required: s.is_required !== false } });
      }
    }
    return NextResponse.json({ success: true, data: tpl }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}
