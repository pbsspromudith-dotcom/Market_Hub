import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import bcrypt from 'bcryptjs';
import crypto from 'crypto';
import jwt from 'jsonwebtoken';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const accessToken = body?.access_token;

    if (!accessToken || typeof accessToken !== 'string') {
      return NextResponse.json(
        { success: false, message: 'Missing social authentication token.' },
        { status: 400 }
      );
    }

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseKey =
      process.env.SUPABASE_SECRET_KEY || process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

    if (!supabaseUrl || !supabaseKey) {
      return NextResponse.json(
        { success: false, message: 'Authentication server is not configured.' },
        { status: 500 }
      );
    }

    // Verify the OAuth access token directly against Supabase Auth
    const authRes = await fetch(`${supabaseUrl}/auth/v1/user`, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
        apikey: supabaseKey,
      },
      cache: 'no-store',
    });

    if (!authRes.ok) {
      return NextResponse.json(
        { success: false, message: 'Invalid or expired social login session.' },
        { status: 401 }
      );
    }

    const authUser = await authRes.json();
    const email = authUser?.email ? String(authUser.email).trim().toLowerCase() : '';

    if (!email) {
      return NextResponse.json(
        {
          success: false,
          message: 'Your social account did not provide an email address. Please sign in with email instead.',
        },
        { status: 400 }
      );
    }

    const meta = authUser.user_metadata || {};
    const displayName =
      meta.full_name ||
      meta.name ||
      meta.preferred_username ||
      email.split('@')[0] ||
      'HitAds User';
    const avatarUrl = meta.avatar_url || meta.picture || null;
    const provider = authUser.app_metadata?.provider || 'social';

    // Look up or create matching user in HitAds `users` table
    const { data: existingUser, error: lookupError } = await supabase
      .from('users')
      .select('*')
      .ilike('email', email)
      .maybeSingle();

    if (lookupError) {
      throw lookupError;
    }

    let userRecord = existingUser;
    let isNewUser = false;

    if (userRecord) {
      const updates: Record<string, any> = {};
      if (!userRecord.is_verified) updates.is_verified = true;
      if (!userRecord.avatar && avatarUrl) updates.avatar = avatarUrl;
      if (Object.keys(updates).length > 0) {
        const { data: updated } = await supabase
          .from('users')
          .update(updates)
          .eq('id', userRecord.id)
          .select('*')
          .single();
        if (updated) userRecord = updated;
      }
    } else {
      const randomSecret = crypto.randomBytes(32).toString('hex');
      const hashedPassword = await bcrypt.hash(randomSecret, 12);

      const { data: createdUser, error: createError } = await supabase
        .from('users')
        .insert({
          name: String(displayName).slice(0, 120),
          email,
          password: hashedPassword,
          role: 'user',
          avatar: avatarUrl,
          is_verified: true,
        })
        .select('*')
        .single();

      if (createError || !createdUser) {
        throw createError || new Error('Failed to create social user account');
      }
      userRecord = createdUser;
      isNewUser = true;
    }

    const token = jwt.sign(
      { id: userRecord.id, email: userRecord.email, role: userRecord.role },
      process.env.JWT_SECRET || 'fallback_secret_key',
      { expiresIn: '7d' }
    );

    const { password: _, ...userWithoutPassword } = userRecord;

    const response = NextResponse.json({
      success: true,
      user: userWithoutPassword,
      isNewUser,
      provider,
    });

    response.cookies.set('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 7 * 24 * 60 * 60,
    });

    return response;
  } catch (error) {
    console.error('Social auth sync error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to complete social sign-in.' },
      { status: 500 }
    );
  }
}
