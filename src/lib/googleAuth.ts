import crypto from 'crypto';

export const GOOGLE_OAUTH_COOKIE = 'google_oauth_ctx';

export interface GoogleOAuthConfig {
  clientId: string;
  clientSecret: string;
}

export function getJwtSecret(): string {
  return process.env.JWT_SECRET || 'fallback_secret_key';
}

export function getGoogleOAuthConfig(): GoogleOAuthConfig | null {
  const clientId = process.env.GOOGLE_CLIENT_ID?.trim();
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET?.trim();
  if (!clientId || !clientSecret) {
    return null;
  }
  return { clientId, clientSecret };
}

export function getBaseUrl(req: Request): string {
  const originUrl = new URL(req.url);
  const forwardedHost = req.headers.get('x-forwarded-host')?.split(',')[0]?.trim();
  const forwardedProto = req.headers.get('x-forwarded-proto')?.split(',')[0]?.trim() || 'https';

  let baseUrl = forwardedHost
    ? `${forwardedProto}://${forwardedHost}`
    : `${originUrl.protocol}//${originUrl.host}`;

  const isInternalHost =
    baseUrl.includes('0.0.0.0') ||
    baseUrl.includes('127.0.0.1') ||
    (process.env.NODE_ENV === 'production' && baseUrl.includes('localhost'));

  if (isInternalHost) {
    baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://hitads.ca').trim();
  }

  return baseUrl.replace(/\/+$/, '');
}

export function getGoogleRedirectUri(req: Request): string {
  const explicit = process.env.GOOGLE_REDIRECT_URI?.trim();
  if (explicit) {
    return explicit;
  }
  return `${getBaseUrl(req)}/api/auth/google/callback`;
}

export function isSecureRequest(_req: Request, baseUrl: string): boolean {
  return baseUrl.startsWith('https://');
}

export function getSafeRedirectPath(raw: string | null | undefined): string {
  if (!raw) return '/';
  const trimmed = raw.trim();
  if (!trimmed.startsWith('/') || trimmed.startsWith('//') || trimmed.startsWith('/login')) {
    return '/';
  }
  return trimmed;
}

export function generateOAuthState(): string {
  return crypto.randomBytes(24).toString('hex');
}

export function generateCodeVerifier(): string {
  return crypto.randomBytes(32).toString('base64url');
}

export function generateCodeChallenge(verifier: string): string {
  return crypto.createHash('sha256').update(verifier).digest('base64url');
}

export function safeCompareStrings(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}
