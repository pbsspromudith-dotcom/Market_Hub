import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import { supabase } from '@/lib/supabase';

export interface SessionUser {
  id: number;
  email: string;
  role: string;
  name?: string;
}

export async function getSessionUser(): Promise<SessionUser | null> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;
    if (!token) return null;

    const secret = process.env.JWT_SECRET || 'fallback_secret_key';
    const decoded = jwt.verify(token, secret) as {
      id?: number | string;
      email?: string;
      role?: string;
    };

    if (!decoded || !decoded.id) return null;

    const { data: dbUser, error } = await supabase
      .from('users')
      .select('id, email, role, name')
      .eq('id', decoded.id)
      .maybeSingle();

    if (error || !dbUser) return null;

    return {
      id: Number(dbUser.id),
      email: String(dbUser.email || ''),
      role: dbUser.role ? String(dbUser.role).trim().toLowerCase() : 'user',
      name: dbUser.name ? String(dbUser.name) : undefined,
    };
  } catch {
    return null;
  }
}

export async function requireAdmin(options?: { allowSeo?: boolean }): Promise<
  | { ok: true; user: SessionUser }
  | { ok: false; response: NextResponse }
> {
  const user = await getSessionUser();
  if (!user) {
    return {
      ok: false,
      response: NextResponse.json(
        { success: false, message: 'Unauthorized. Please sign in.' },
        { status: 401 }
      ),
    };
  }

  const isAllowed =
    user.role === 'admin' || (Boolean(options?.allowSeo) && user.role === 'seo');

  if (!isAllowed) {
    return {
      ok: false,
      response: NextResponse.json(
        { success: false, message: 'Forbidden. Admin privileges required.' },
        { status: 403 }
      ),
    };
  }

  return { ok: true, user };
}
