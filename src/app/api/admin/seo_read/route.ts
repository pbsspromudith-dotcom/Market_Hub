import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function GET() {
  try {
    const settings = await prisma.seo_settings.findMany();
    const map: Record<string, string> = {};
    for (const s of settings) { map[s.setting_key] = s.setting_value; }
    return NextResponse.json({ success: true, data: map });
  } catch (error: any) {
    console.error('Error reading SEO settings:', error);
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}
