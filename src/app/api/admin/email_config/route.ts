export const dynamic = 'force-dynamic';
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function GET() {
  try {
    const rows = await prisma.email_settings.findMany();
    const settings: Record<string, string> = {};
    for (const row of rows) { settings[row.setting_key] = row.setting_value; }
    return NextResponse.json({ success: true, data: settings });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    for (const [key, value] of Object.entries(body)) {
      await prisma.email_settings.upsert({
        where: { setting_key: key },
        update: { setting_value: String(value), updated_at: new Date() },
        create: { setting_key: key, setting_value: String(value) },
      });
    }
    return NextResponse.json({ success: true, message: 'Email settings updated.' });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}
