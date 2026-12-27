import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import {
  GOOGLE_OAUTH_COOKIE,
  generateCodeChallenge,
  generateCodeVerifier,
  generateOAuthState,
  getBaseUrl,
  getGoogleOAuthConfig,
  getGoogleRedirectUri,
  getJwtSecret,
  getSafeRedirectPath,
  isSecureRequest,
} from '@/lib/googleAuth';

export const dynamic = 'force-dynamic';

export async function GET(req: Request) {
  const baseUrl = getBaseUrl(req);
  const config = getGoogleOAuthConfig();

  if (!config) {
    return NextResponse.redirect(
      `${baseUrl}/login?error=${encodeURIComponent(
        'Google sign-in is not configured on the server yet. Please sign in with email.'
      )}`
    );
  }

  const { searchParams } = new URL(req.url);
  const redirectTo = getSafeRedirectPath(
    searchParams.get('redirect') ||
      searchParams.get('next') ||
      searchParams.get('returnTo')
  );

  const state = generateOAuthState();
  const codeVerifier = generateCodeVerifier();
  const codeChallenge = generateCodeChallenge(codeVerifier);
  const redirectUri = getGoogleRedirectUri(req);

  const ctxToken = jwt.sign(
    {
      state,
      codeVerifier,
      redirectTo,
      redirectUri,
    },
    getJwtSecret(),
    { expiresIn: '10m' }
  );

  const googleAuthUrl = new URL('https://accounts.google.com/o/oauth2/v2/auth');
  googleAuthUrl.searchParams.set('client_id', config.clientId);
  googleAuthUrl.searchParams.set('redirect_uri', redirectUri);
  googleAuthUrl.searchParams.set('response_type', 'code');
  googleAuthUrl.searchParams.set('scope', 'openid email profile');
  googleAuthUrl.searchParams.set('state', state);
  googleAuthUrl.searchParams.set('code_challenge', codeChallenge);
  googleAuthUrl.searchParams.set('code_challenge_method', 'S256');
  googleAuthUrl.searchParams.set('prompt', 'select_account');

  const response = NextResponse.redirect(googleAuthUrl.toString());
  response.cookies.set(GOOGLE_OAUTH_COOKIE, ctxToken, {
    httpOnly: true,
    secure: isSecureRequest(req, baseUrl),
    sameSite: 'lax',
    path: '/',
    maxAge: 10 * 60,
  });

  return response;
}
