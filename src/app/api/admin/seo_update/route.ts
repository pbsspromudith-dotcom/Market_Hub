import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    for (const [key, value] of Object.entries(body)) {
      await prisma.seo_settings.upsert({
        where: { setting_key: key },
        update: { setting_value: String(value), updated_at: new Date() },
        create: { setting_key: key, setting_value: String(value) },
      });
    }
    return NextResponse.json({ success: true, message: 'SEO settings updated.' });
  } catch (error: any) {
    console.error('Error updating SEO settings:', error);
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}
