import { NextResponse } from 'next/server';
import { getPayPalPublicConfig } from '@/lib/paypal';

export async function GET() {
  const config = getPayPalPublicConfig();
  return NextResponse.json({
    success: true,
    ...config,
  });
}
