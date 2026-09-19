import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const token = searchParams.get('token');

    const originUrl = new URL(req.url);
    const forwardedHost = req.headers.get('x-forwarded-host');
    const forwardedProto = req.headers.get('x-forwarded-proto') || 'https';
    let baseUrl = forwardedHost ? `${forwardedProto}://${forwardedHost}` : `${originUrl.protocol}//${originUrl.host}`;
    
    if (baseUrl.includes('0.0.0.0') || baseUrl.includes('127.0.0.1') || baseUrl.includes('localhost:3000')) {
      if (process.env.NODE_ENV === 'production' || !baseUrl.includes('localhost')) {
        baseUrl = 'https://hitads.ca';
      }
    }

    if (!token) {
      return NextResponse.redirect(`${baseUrl}/login?error=Invalid verification link`);
    }

    const user = await prisma.users.findFirst({
      where: { verification_token: token },
    });

    if (!user) {
      return NextResponse.redirect(`${baseUrl}/login?error=Invalid or expired verification link`);
    }

    await prisma.users.update({
      where: { id: user.id },
      data: {
        is_verified: true,
        verification_token: null,
      },
    });

    return NextResponse.redirect(`${baseUrl}/login?verified=true`);
  } catch (error) {
    console.error('Verification error:', error);
    const originUrl = new URL(req.url);
    const baseUrl = `${originUrl.protocol}//${originUrl.host}`;
    return NextResponse.redirect(`${baseUrl}/login?error=Server error during verification`);
  }
}
