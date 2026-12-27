import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import bcrypt from 'bcryptjs';
import crypto from 'crypto';
import jwt from 'jsonwebtoken';
import { supabase } from '@/lib/supabase';
import {
  GOOGLE_OAUTH_COOKIE,
  getBaseUrl,
  getGoogleOAuthConfig,
  getJwtSecret,
  getSafeRedirectPath,
  isSecureRequest,
  safeCompareStrings,
} from '@/lib/googleAuth';

export const dynamic = 'force-dynamic';

interface GoogleOAuthContext {
  state: string;
  codeVerifier: string;
  redirectTo: string;
  redirectUri: string;
}

export async function GET(req: Request) {
  const baseUrl = getBaseUrl(req);
  const secure = isSecureRequest(req, baseUrl);

  const clearCtxAndRedirectError = (message: string) => {
    const res = NextResponse.redirect(
      `${baseUrl}/login?error=${encodeURIComponent(message)}`
    );
    res.cookies.set(GOOGLE_OAUTH_COOKIE, '', {
      httpOnly: true,
      secure,
      sameSite: 'lax',
      path: '/',
      maxAge: 0,
    });
    return res;
  };

  try {
    const config = getGoogleOAuthConfig();
    if (!config) {
      return clearCtxAndRedirectError('Google sign-in is not configured on the server.');
    }

    const { searchParams } = new URL(req.url);
    const oauthError = searchParams.get('error');
    if (oauthError) {
      if (oauthError === 'access_denied') {
        return clearCtxAndRedirectError('Google sign-in was cancelled.');
      }
      const desc = searchParams.get('error_description') || oauthError;
      return clearCtxAndRedirectError(`Google sign-in error: ${desc}`);
    }

    const code = searchParams.get('code');
    const state = searchParams.get('state');
    if (!code || !state) {
      return clearCtxAndRedirectError('Invalid Google sign-in response. Please try again.');
    }

    const cookieStore = await cookies();
    const ctxCookie = cookieStore.get(GOOGLE_OAUTH_COOKIE)?.value;
    if (!ctxCookie) {
      return clearCtxAndRedirectError('Google sign-in session expired. Please try again.');
    }

    let ctx: GoogleOAuthContext;
    try {
      ctx = jwt.verify(ctxCookie, getJwtSecret()) as GoogleOAuthContext;
    } catch {
      return clearCtxAndRedirectError('Google sign-in session expired. Please try again.');
    }

    if (!ctx?.state || !ctx?.codeVerifier || !ctx?.redirectUri || !safeCompareStrings(ctx.state, state)) {
      return clearCtxAndRedirectError('Invalid Google sign-in state. Please try again.');
    }

    // Exchange authorization code for Google OAuth tokens
    const tokenBody = new URLSearchParams({
      code,
      client_id: config.clientId,
      client_secret: config.clientSecret,
      redirect_uri: ctx.redirectUri,
      grant_type: 'authorization_code',
      code_verifier: ctx.codeVerifier,
    });

    const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: tokenBody.toString(),
      cache: 'no-store',
    });

    const tokenData = await tokenRes.json().catch(() => null);
    if (!tokenRes.ok || !tokenData?.access_token) {
      console.error('Google token exchange failed:', tokenData);
      return clearCtxAndRedirectError('Could not complete Google sign-in. Please try again.');
    }

    // Fetch verified profile from Google OIDC userinfo endpoint
    const userInfoRes = await fetch('https://openidconnect.googleapis.com/v1/userinfo', {
      headers: { Authorization: `Bearer ${tokenData.access_token}` },
      cache: 'no-store',
    });

    const profile = await userInfoRes.json().catch(() => null);
    if (!userInfoRes.ok || !profile?.email) {
      console.error('Google userinfo fetch failed:', profile);
      return clearCtxAndRedirectError(
        'Your Google account did not return an email address. Please sign in with email instead.'
      );
    }

    if (profile.email_verified === false) {
      return clearCtxAndRedirectError(
        'Your Google email address is not verified. Please verify it with Google first.'
      );
    }

    const email = String(profile.email).trim().toLowerCase();
    const displayName =
      profile.name ||
      [profile.given_name, profile.family_name].filter(Boolean).join(' ') ||
      email.split('@')[0] ||
      'HitAds User';
    const avatarUrl = typeof profile.picture === 'string' && profile.picture.trim()
      ? profile.picture.trim()
      : null;

    // Look up existing user by exact lowercase email first, then case-insensitive fallback
    let { data: existingUser, error: lookupError } = await supabase
      .from('users')
      .select('*')
      .eq('email', email)
      .maybeSingle();

    if (!existingUser && !lookupError) {
      const fallbackLookup = await supabase
        .from('users')
        .select('*')
        .ilike('email', email)
        .maybeSingle();
      existingUser = fallbackLookup.data;
      lookupError = fallbackLookup.error;
    }

    if (lookupError) {
      throw lookupError;
    }

    let userRecord = existingUser;
    let isNewUser = false;

    if (userRecord) {
      const updates: Record<string, unknown> = {};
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
        throw createError || new Error('Failed to create Google user account');
      }

      userRecord = createdUser;
      isNewUser = true;
    }

    const token = jwt.sign(
      { id: userRecord.id, email: userRecord.email, role: userRecord.role },
      getJwtSecret(),
      { expiresIn: '7d' }
    );

    const safeRedirectTo = getSafeRedirectPath(ctx.redirectTo);
    const callbackUrl = new URL('/auth/callback', baseUrl);
    callbackUrl.searchParams.set('provider', 'google');
    if (isNewUser) {
      callbackUrl.searchParams.set('new', '1');
    }
    if (safeRedirectTo !== '/') {
      callbackUrl.searchParams.set('redirect', safeRedirectTo);
    }

    const response = NextResponse.redirect(callbackUrl.toString());

    response.cookies.set('token', token, {
      httpOnly: true,
      secure,
      sameSite: 'lax',
      path: '/',
      maxAge: 7 * 24 * 60 * 60,
    });

    response.cookies.set(GOOGLE_OAUTH_COOKIE, '', {
      httpOnly: true,
      secure,
      sameSite: 'lax',
      path: '/',
      maxAge: 0,
    });

    return response;
  } catch (error) {
    console.error('Google OAuth callback error:', error);
    return clearCtxAndRedirectError('Failed to complete Google sign-in. Please try again.');
  }
}
