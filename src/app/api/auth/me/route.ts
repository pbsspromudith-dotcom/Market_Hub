import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import jwt from 'jsonwebtoken';
import { supabase } from '@/lib/supabase';
import { getJwtSecret } from '@/lib/googleAuth';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;

    if (!token) {
      return NextResponse.json(
        { success: false, message: 'Not authenticated.' },
        { status: 401, headers: { 'Cache-Control': 'no-store' } }
      );
    }

    const decoded = jwt.verify(token, getJwtSecret()) as { id?: number | string };
    if (!decoded?.id) {
      return NextResponse.json(
        { success: false, message: 'Invalid session.' },
        { status: 401, headers: { 'Cache-Control': 'no-store' } }
      );
    }

    const { data: user, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', decoded.id)
      .maybeSingle();

    if (error || !user) {
      return NextResponse.json(
        { success: false, message: 'User not found.' },
        { status: 401, headers: { 'Cache-Control': 'no-store' } }
      );
    }

    const { password: _, ...userWithoutPassword } = user;

    return NextResponse.json(
      { success: true, user: userWithoutPassword },
      { headers: { 'Cache-Control': 'no-store' } }
    );
  } catch {
    return NextResponse.json(
      { success: false, message: 'Session expired or invalid.' },
      { status: 401, headers: { 'Cache-Control': 'no-store' } }
    );
  }
}
