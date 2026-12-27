"use client";

import React, { Suspense, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { supabaseBrowser } from '@/lib/supabaseBrowser';
import { trackUserRegistration } from '@/analytics';

const POST_LOGIN_REDIRECT_KEY = 'post_login_redirect';

function getSafeRedirectPath(raw: string | null | undefined): string {
  if (!raw) return '/';
  const trimmed = raw.trim();
  if (!trimmed.startsWith('/') || trimmed.startsWith('//') || trimmed.startsWith('/login')) {
    return '/';
  }
  return trimmed;
}

function AuthCallbackContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [statusMessage, setStatusMessage] = useState('Completing your sign-in...');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    const finishLogin = (
      user: Record<string, any>,
      isNewUser: boolean,
      provider: string
    ) => {
      const userRole = user.role
        ? String(user.role).trim().toLowerCase()
        : '';
      const isUserAdmin = userRole === 'admin';

      localStorage.setItem(
        'user',
        JSON.stringify({ ...user, isAdmin: isUserAdmin })
      );
      window.dispatchEvent(new Event('auth_updated'));

      if (isNewUser) {
        trackUserRegistration(provider || 'social');
      }

      const redirectFromQuery = searchParams?.get('redirect');
      let redirectFromStorage: string | null = null;
      if (typeof window !== 'undefined') {
        redirectFromStorage = sessionStorage.getItem(POST_LOGIN_REDIRECT_KEY);
        if (!redirectFromStorage) {
          try {
            const raw = localStorage.getItem(POST_LOGIN_REDIRECT_KEY);
            if (raw) {
              const parsed = JSON.parse(raw);
              if (parsed?.path) redirectFromStorage = String(parsed.path);
            }
          } catch {}
        }
      }
      const destination = getSafeRedirectPath(redirectFromQuery || redirectFromStorage);

      if (typeof window !== 'undefined') {
        sessionStorage.removeItem(POST_LOGIN_REDIRECT_KEY);
        try {
          localStorage.removeItem(POST_LOGIN_REDIRECT_KEY);
        } catch {}
      }

      if (!cancelled) {
        router.replace(destination);
      }
    };

    const completeSocialLogin = async () => {
      try {
        const providerError =
          searchParams?.get('error_description') || searchParams?.get('error');
        if (providerError) {
          throw new Error(providerError);
        }

        const providerParam = searchParams?.get('provider');

        // Direct Google OAuth callback already set the httpOnly JWT session cookie
        if (providerParam === 'google') {
          if (!cancelled) setStatusMessage('Syncing your HitAds account...');

          const meRes = await fetch('/api/auth/me', {
            method: 'GET',
            credentials: 'include',
            cache: 'no-store',
          });
          const meData = await meRes.json().catch(() => null);

          if (!meRes.ok || !meData?.success || !meData?.user) {
            throw new Error(
              meData?.message || 'Could not verify your Google sign-in session. Please try again.'
            );
          }

          finishLogin(meData.user, searchParams?.get('new') === '1', 'google');
          return;
        }

        // Supabase OAuth flow (e.g. Facebook): check getSession first so we don't double-exchange PKCE codes
        const code = searchParams?.get('code');
        let accessToken: string | undefined;

        const initialSession = await supabaseBrowser.auth.getSession();
        accessToken = initialSession.data.session?.access_token;

        if (!accessToken && code) {
          const { data, error } = await supabaseBrowser.auth.exchangeCodeForSession(code);
          if (error) {
            // detectSessionInUrl may have already consumed the code in parallel; re-check session
            const retrySession = await supabaseBrowser.auth.getSession();
            accessToken = retrySession.data.session?.access_token;
            if (!accessToken) throw error;
          } else {
            accessToken = data.session?.access_token;
          }
        }

        if (!accessToken && typeof window !== 'undefined' && window.location.hash) {
          const hashParams = new URLSearchParams(window.location.hash.replace(/^#/, ''));
          accessToken = hashParams.get('access_token') || undefined;
        }

        if (!accessToken) {
          throw new Error('Could not verify your social login session. Please try again.');
        }

        if (!cancelled) setStatusMessage('Syncing your HitAds account...');

        const res = await fetch('/api/auth/social', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ access_token: accessToken }),
        });

        const data = await res.json().catch(() => null);
        if (!res.ok || !data?.success || !data?.user) {
          throw new Error(data?.message || 'Unable to sign in with your social account.');
        }

        finishLogin(data.user, Boolean(data.isNewUser), data.provider || 'social');
      } catch (err: any) {
        console.error('OAuth callback error:', err);
        if (!cancelled) {
          setErrorMsg(err?.message || 'Social sign-in failed. Please try again.');
        }
      }
    };

    completeSocialLogin();
    return () => {
      cancelled = true;
    };
  }, [router, searchParams]);

  return (
    <div className="min-h-[calc(100vh-120px)] flex items-center justify-center bg-slate-50 px-4 py-12">
      <div className="max-w-md w-full bg-white p-10 rounded-[2.5rem] shadow-2xl shadow-slate-200/60 border border-slate-100 text-center space-y-6">
        {errorMsg ? (
          <>
            <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto text-red-500">
              <span className="material-icons text-3xl">error_outline</span>
            </div>
            <div className="space-y-2">
              <h1 className="text-2xl font-black text-slate-900">Sign-In Failed</h1>
              <p className="text-sm text-slate-500 font-medium">{errorMsg}</p>
            </div>
            <Link
              href="/login"
              className="inline-flex items-center justify-center gap-2 w-full bg-primary hover:bg-primary-hover text-white font-black py-4 rounded-2xl text-xs uppercase tracking-widest transition-all"
            >
              <span className="material-icons text-base">arrow_back</span>
              Back to Sign In
            </Link>
          </>
        ) : (
          <>
            <div className="w-14 h-14 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
            <div className="space-y-2">
              <h1 className="text-xl font-black text-slate-900">Signing You In</h1>
              <p className="text-sm text-slate-500 font-medium">{statusMessage}</p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default function AuthCallbackPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[calc(100vh-120px)] flex items-center justify-center bg-slate-50 px-4 py-12">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      <AuthCallbackContent />
    </Suspense>
  );
}
