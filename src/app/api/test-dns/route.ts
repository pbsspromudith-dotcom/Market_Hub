import { NextResponse } from 'next/server';
import dns from 'dns';
import { promisify } from 'util';
import { requireAdmin } from '@/lib/adminAuth';

const lookup = promisify(dns.lookup);

export async function GET() {
  const auth = await requireAdmin();
  if (!auth.ok) return auth.response;

  try {
    const res = await lookup('srv456.hstgr.io', { all: true });
    return NextResponse.json({ success: true, res });
  } catch (e: any) {
    return NextResponse.json({ success: false, error: e.message });
  }
}
