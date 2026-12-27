"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { trackUserRegistration } from "../analytics";
import ReCAPTCHA from "react-google-recaptcha";
import { supabaseBrowser } from "@/lib/supabaseBrowser";

interface LoginProps {
  onLogin: () => void;
}

const POST_LOGIN_REDIRECT_KEY = "post_login_redirect";
const POST_LOGIN_REDIRECT_TTL_MS = 30 * 60 * 1000;

function savePostLoginRedirect(path: string) {
  if (typeof window === "undefined") return;
  sessionStorage.setItem(POST_LOGIN_REDIRECT_KEY, path);
  try {
    localStorage.setItem(
      POST_LOGIN_REDIRECT_KEY,
      JSON.stringify({ path, savedAt: Date.now() })
    );
  } catch {}
}

function readSavedPostLoginRedirect(): string | null {
  if (typeof window === "undefined") return null;
  const fromSession = sessionStorage.getItem(POST_LOGIN_REDIRECT_KEY);
  if (fromSession) return fromSession;
  try {
    const raw = localStorage.getItem(POST_LOGIN_REDIRECT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (
      parsed?.path &&
      typeof parsed.savedAt === "number" &&
      Date.now() - parsed.savedAt < POST_LOGIN_REDIRECT_TTL_MS
    ) {
      return String(parsed.path);
    }
    localStorage.removeItem(POST_LOGIN_REDIRECT_KEY);
  } catch {}
  return null;
}

function clearSavedPostLoginRedirect() {
  if (typeof window === "undefined") return;
  sessionStorage.removeItem(POST_LOGIN_REDIRECT_KEY);
  try {
    localStorage.removeItem(POST_LOGIN_REDIRECT_KEY);
  } catch {}
}

function getSafeRedirectPath(raw: string | null | undefined): string {
  if (!raw) return "/";
  const trimmed = raw.trim();
  if (!trimmed.startsWith("/") || trimmed.startsWith("//") || trimmed.startsWith("/login")) {
    return "/";
  }
  return trimmed;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const navigate = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const location = {
    pathname,
    search: searchParams ? "?" + searchParams.toString() : "",
    state: null,
  };
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [devResetLink, setDevResetLink] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const recaptchaRef = React.useRef<ReCAPTCHA>(null);
  const initialMode =
    (searchParams?.get("mode") as any) || "login";
  const [authMode, setAuthMode] = useState<
    "login" | "register" | "forgot" | "verify-pending" | "reset"
  >(initialMode);
  const [pendingEmail, setPendingEmail] = useState("");
  const [resetToken, setResetToken] = useState("");
  const [resending, setResending] = useState(false);
  const [socialLoading, setSocialLoading] = useState<"google" | "facebook" | null>(null);
  const [isLocalhost, setIsLocalhost] = useState(false);
  const rawRedirectParam =
    searchParams?.get("redirect") ||
    searchParams?.get("next") ||
    searchParams?.get("returnTo") ||
    null;

  const [savedDestination, setSavedDestination] = useState("/");

  useEffect(() => {
    if (typeof window !== "undefined") {
      if (rawRedirectParam) {
        const safe = getSafeRedirectPath(rawRedirectParam);
        if (safe !== "/") {
          savePostLoginRedirect(safe);
          setSavedDestination(safe);
          return;
        }
      }
      const existing = getSafeRedirectPath(readSavedPostLoginRedirect());
      if (existing !== "/") {
        setSavedDestination(existing);
      }
    }
  }, [rawRedirectParam]);

  const resolvePostLoginDestination = () => {
    const fromParam = getSafeRedirectPath(rawRedirectParam);
    if (fromParam !== "/") return fromParam;
    const saved = getSafeRedirectPath(readSavedPostLoginRedirect());
    if (saved !== "/") return saved;
    return "/";
  };

  const pendingDestination = rawRedirectParam
    ? getSafeRedirectPath(rawRedirectParam)
    : savedDestination;

  const handleSocialLogin = async (provider: "google" | "facebook") => {
    setError("");
    setSuccessMsg("");
    setSocialLoading(provider);

    try {
      const destination = resolvePostLoginDestination();
      if (typeof window !== "undefined" && destination !== "/") {
        savePostLoginRedirect(destination);
      }

      // Direct Google OAuth 2.0 via Next.js API route (no Supabase provider dependency)
      if (provider === "google") {
        const googleStartUrl =
          destination !== "/"
            ? `/api/auth/google?redirect=${encodeURIComponent(destination)}`
            : "/api/auth/google";
        window.location.href = googleStartUrl;
        return;
      }

      const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
      const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

      // Check whether the provider is enabled in Supabase Auth before redirecting
      if (supabaseUrl && supabaseKey) {
        const settingsRes = await fetch(`${supabaseUrl}/auth/v1/settings`, {
          headers: { apikey: supabaseKey },
        }).catch(() => null);
        if (settingsRes?.ok) {
          const settings = await settingsRes.json().catch(() => null);
          if (settings?.external && settings.external[provider] === false) {
            const label = "Facebook";
            setError(
              `${label} sign-in is not enabled in Supabase Auth yet. Please enable the ${label} provider in your Supabase Dashboard (Authentication → Providers) or sign in with email.`
            );
            setSocialLoading(null);
            return;
          }
        }
      }

      const callbackUrl =
        destination !== "/"
          ? `${window.location.origin}/auth/callback?redirect=${encodeURIComponent(destination)}`
          : `${window.location.origin}/auth/callback`;

      const { error: oauthError } = await supabaseBrowser.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo: callbackUrl,
        },
      });

      if (oauthError) {
        setError(oauthError.message || "Unable to start social sign-in.");
        setSocialLoading(null);
      }
    } catch (err: any) {
      setError(err?.message || "Social sign-in failed. Please try again.");
      setSocialLoading(null);
    }
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      const host = window.location.hostname;
      if (host === "localhost" || host === "127.0.0.1" || host.startsWith("192.168.")) {
        setIsLocalhost(true);
      }
    }
  }, []);

  const recaptchaSiteKey = isLocalhost
    ? "6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI"
    : (process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || "6LfBW3ItAAAAAKGQxUXZX1OXG8LXEJ7BpzIqveJ7");

  // Handle ?verified=true or ?verified=already from verify redirect, or ?mode=reset&token=TOKEN
  useEffect(() => {
    let params = new URLSearchParams(location.search);
    if (!params.get("verified") && !params.get("token")) {
      const hash = window.location.hash;
      const qIndex = hash.indexOf("?");
      if (qIndex !== -1) {
        params = new URLSearchParams(hash.substring(qIndex));
      }
    }
    const verified = params.get("verified");
    if (verified === "true") {
      setSuccessMsg("🎉 Email verified! You're all set to sign in.");
      setAuthMode("login");
    } else if (verified === "already") {
      setSuccessMsg("Your email is already verified. Please sign in.");
      setAuthMode("login");
    }

    const mode = params.get("mode");
    const token = params.get("token");
    const urlError = params.get("error");

    if (urlError) {
      setError(urlError);
    }

    if (mode === "reset" && token) {
      setAuthMode("reset");
      setResetToken(token);
      setError("");
      setSuccessMsg("");
    }
  }, [location.search]);

  const handleResendVerification = async () => {
    if (!pendingEmail) return;
    setResending(true);
    setError("");
    try {
      const response = await fetch("/api/auth/resend-verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: pendingEmail }),
      });
      if (!response.ok) {
        try {
          const errData = await response.json();
          setError(errData.message || `Server error ${response.status}`);
        } catch {
          setError(
            `Server error ${response.status}: Please check if resend-verify is uploaded to the server.`,
          );
        }
        return;
      }
      const data = await response.json();
      if (data.success) {
        setSuccessMsg(data.message);
      } else {
        setError(data.message || "Failed to resend verification email.");
      }
    } catch (err: any) {
      setError(err?.message || "Network error. Please try again.");
    } finally {
      setResending(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    setSuccessMsg("");

    try {
      if (authMode === "login") {
        const response = await fetch("/api/auth/login", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email, password, captchaToken }),
        });
        const data = await response.json().catch(() => null);

        if (response.ok && data?.success) {
          const userRole =
            data.user && data.user.role
              ? String(data.user.role).trim().toLowerCase()
              : "";
          const isUserAdmin = userRole === "admin";
          localStorage.setItem(
            "user",
            JSON.stringify({ ...data.user, isAdmin: isUserAdmin }),
          );
          window.dispatchEvent(new Event("auth_updated"));
          onLogin();
          const destination = resolvePostLoginDestination();
          clearSavedPostLoginRedirect();
          navigate.push(destination);
        } else if (data?.needsVerification) {
          // User exists but email not verified
          setPendingEmail(data.email || email);
          setAuthMode("verify-pending");
        } else {
          setError(
            data?.message || `Server error ${response.status}: Unable to log in.`
          );
          recaptchaRef.current?.reset();
          setCaptchaToken(null);
        }
      } else if (authMode === "register") {
        const response = await fetch("/api/auth/register", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ name, email, password, captchaToken }),
        });
        if (!response.ok) {
          try {
            const errData = await response.json();
            setError(errData.message || `Server error ${response.status}`);
          } catch {
            setError(
              `Server error ${response.status}: Please check if register is uploaded.`,
            );
          }
          recaptchaRef.current?.reset();
          setCaptchaToken(null);
          return;
        }
        const data = await response.json();

        if (data.success) {
          // Fire analytics event
          trackUserRegistration("email");
          // Show verify-pending screen instead of auto-login
          setPendingEmail(email);
          setAuthMode("verify-pending");
        } else {
          setError(data.message || "Failed to register.");
          recaptchaRef.current?.reset();
          setCaptchaToken(null);
        }
      } else if (authMode === "forgot") {
        const response = await fetch("/api/auth/forgot", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email, captchaToken }),
        });
        if (!response.ok) {
          try {
            const errData = await response.json();
            setError(errData.message || `Server error ${response.status}`);
          } catch {
            setError(
              `Server error ${response.status}: Please check if forgot is uploaded.`,
            );
          }
          recaptchaRef.current?.reset();
          setCaptchaToken(null);
          return;
        }
        const data = await response.json();

        if (data.success) {
          setSuccessMsg(
            data.message || "Password reset link sent! Check your email.",
          );
          if (data.resetLink) {
            setDevResetLink(data.resetLink);
          }
          setEmail("");
          recaptchaRef.current?.reset();
          setCaptchaToken(null);
        } else {
          setError(data.message || "Failed to send reset link.");
          recaptchaRef.current?.reset();
          setCaptchaToken(null);
        }
      } else if (authMode === "reset") {
        const response = await fetch("/api/auth/reset", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ token: resetToken, password }),
        });
        if (!response.ok) {
          try {
            const errData = await response.json();
            setError(errData.message || `Server error ${response.status}`);
          } catch {
            setError(
              `Server error ${response.status}: Please check if reset is uploaded.`,
            );
          }
          return;
        }
        const data = await response.json();

        if (data.success) {
          setSuccessMsg("Password updated! You can now sign in with your new password.");
          setAuthMode("login");
          setPassword("");
          setResetToken("");
        } else {
          setError(data.message || "Failed to reset password.");
        }
      }
    } catch (err: any) {
      setError(err?.message || "Network error. Backend might not be running.");
    } finally {
      setIsLoading(false);
    }
  };

  // Verify-pending screen
  if (authMode === "verify-pending") {
    return (
      <div className="min-h-[calc(100dvh-5rem)] flex items-center justify-center bg-slate-50 py-6 sm:py-8 px-4 sm:px-6">
        <div className="max-w-md w-full space-y-5 sm:space-y-6">
          <div className="text-center">
            <div className="mb-3 flex justify-center">
              <Link href="/" className="inline-block outline-none focus:outline-none select-none">
                <img
                  src="/logo.png?v=2"
                  alt="HitAds Logo"
                  className="h-14 sm:h-16 object-contain transition-transform hover:scale-105 select-none"
                />
              </Link>
            </div>
          </div>

          <div className="bg-white p-6 sm:p-8 rounded-3xl shadow-2xl shadow-slate-200/60 border border-slate-100 text-center">
            <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <span
                className="material-icons text-green-500"
                style={{ fontSize: "40px" }}
              >
                mark_email_read
              </span>
            </div>
            <h2 className="text-2xl font-black text-slate-900 mb-3">
              Check Your Email
            </h2>
            <p className="text-sm text-slate-500 font-medium mb-2">
              We've sent a verification link to
            </p>
            <p className="text-sm font-bold text-primary mb-6">
              {pendingEmail}
            </p>
            <p className="text-xs text-slate-400 font-medium mb-8 leading-relaxed">
              Click the link in the email to verify your account. Check your
              spam folder if you don't see it.
            </p>

            {successMsg && (
              <div className="bg-green-50 border border-green-100 text-green-600 px-4 py-3 rounded-xl text-xs font-bold flex items-center gap-2 mb-4">
                <span className="material-icons text-sm">check_circle</span>
                {successMsg}
              </div>
            )}
            {error && (
              <div className="bg-red-50 border border-red-100 text-red-600 px-4 py-3 rounded-xl text-xs font-bold flex items-center gap-2 mb-4">
                <span className="material-icons text-sm">error</span>
                {error}
              </div>
            )}

            <button
              onClick={handleResendVerification}
              disabled={resending}
              className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-4 rounded-2xl transition-all text-sm flex items-center justify-center gap-2 disabled:opacity-50 mb-4"
            >
              <span className="material-icons text-lg">refresh</span>
              {resending ? "Sending..." : "Resend Verification Email"}
            </button>

            <button
              onClick={() => {
                setAuthMode("login");
                setError("");
                setSuccessMsg("");
              }}
              className="text-xs font-black text-primary uppercase tracking-widest hover:underline"
            >
              ← Back to Sign In
            </button>
          </div>
        </div>
      </div>
    );
  }

  let title = "Welcome Back";
  let subtitleText = "Don't have an account?";
  let subtitleAction = "Sign up for free";
  let submitText = "Sign In";

  if (authMode === "register") {
    title = "Create an Account";
    subtitleText = "Already have an account?";
    subtitleAction = "Sign In";
    submitText = "Sign Up";
  } else if (authMode === "forgot") {
    title = "Forgot Password";
    subtitleText = "Remember your password?";
    subtitleAction = "Sign In";
    submitText = "Send Reset Link";
  } else if (authMode === "reset") {
    title = "Reset Password";
    subtitleText = "Back to";
    subtitleAction = "Sign In";
    submitText = "Update Password";
  }

  return (
    <div className="min-h-[calc(100dvh-5rem)] flex items-center justify-center bg-slate-50 py-6 sm:py-8 px-4 sm:px-6">
      <div className="max-w-md w-full space-y-5 sm:space-y-6">
        <div className="text-center">
          <div className="mb-3 flex justify-center">
            <Link href="/" className="inline-block outline-none focus:outline-none select-none">
              <img
                src="/logo.png?v=2"
                alt="HitAds Logo"
                className="h-14 sm:h-16 object-contain transition-transform hover:scale-105 select-none"
              />
            </Link>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            {title}
          </h2>
          <p className="mt-1.5 text-sm text-slate-500 font-medium">
            {subtitleText}{" "}
            <button
              type="button"
              onClick={() => {
                if (authMode === "login") setAuthMode("register");
                else setAuthMode("login");
                setError("");
                setSuccessMsg("");
              }}
              className="font-bold text-primary hover:underline"
            >
              {subtitleAction}
            </button>
          </p>
        </div>

        <div className="bg-white p-6 sm:p-8 rounded-3xl shadow-2xl shadow-slate-200/60 border border-slate-100 relative overflow-hidden">
          {isLoading && (
            <div className="absolute inset-0 bg-white/80 backdrop-blur-sm z-20 flex items-center justify-center">
              <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
            </div>
          )}

          <form className="space-y-5" onSubmit={handleSubmit}>
            {pendingDestination !== "/" && (authMode === "login" || authMode === "register") && (
              <div className="bg-blue-50 border border-blue-100 text-blue-700 px-4 py-3 rounded-xl text-xs font-bold flex items-center gap-2">
                <span className="material-icons text-sm">info</span>
                <span>
                  {authMode === "login" ? "Sign in" : "Create an account"} to continue to{" "}
                  <span className="underline">
                    {pendingDestination === "/post-ad" ? "Post an Ad" : pendingDestination}
                  </span>
                  .
                </span>
              </div>
            )}
            {error && (
              <div className="bg-red-50 border border-red-100 text-red-600 px-4 py-3 rounded-xl text-xs font-bold flex items-center gap-2 animate-bounce">
                <span className="material-icons text-sm">error</span>
                {error}
              </div>
            )}

            {successMsg && (
              <div className="space-y-3">
                <div className="bg-green-50 border border-green-100 text-green-600 px-4 py-3 rounded-xl text-xs font-bold flex items-center gap-2">
                  <span className="material-icons text-sm">check_circle</span>
                  {successMsg}
                </div>
                {devResetLink && (
                  <div className="bg-blue-50 border border-blue-100 text-blue-800 px-4 py-4 rounded-xl text-xs flex flex-col items-center justify-center gap-2 text-center">
                    <span className="font-bold">Development Mode Active</span>
                    <p className="text-blue-600">
                      Email sending is skipped. Click the button below to test
                      the password reset flow.
                    </p>
                    <a
                      href={devResetLink}
                      className="mt-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-lg transition-colors inline-block"
                    >
                      Reset My Password Now
                    </a>
                  </div>
                )}
              </div>
            )}

            <div className="space-y-4">
              {authMode === "register" && (
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 px-1">
                    Full Name
                  </label>
                  <div className="relative">
                    <span className="material-icons absolute left-4 top-3.5 text-slate-400 text-lg">
                      person
                    </span>
                    <input
                      type="text"
                      required={authMode === "register"}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full pl-12 pr-4 py-4 bg-slate-50 border-slate-100 rounded-2xl focus:ring-primary focus:border-primary text-sm font-medium transition-all"
                      placeholder="Jane Doe"
                    />
                  </div>
                </div>
              )}
              {authMode !== "reset" && (
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 px-1">
                    Email Address
                  </label>
                  <div className="relative">
                    <span className="material-icons absolute left-4 top-3.5 text-slate-400 text-lg">
                      alternate_email
                    </span>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-12 pr-4 py-4 bg-slate-50 border-slate-100 rounded-2xl focus:ring-primary focus:border-primary text-sm font-medium transition-all"
                      placeholder="alex.j@example.com"
                    />
                  </div>
                </div>
              )}
              {authMode !== "forgot" && (
                <div>
                  <div className="flex justify-between items-center mb-2 px-1">
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest">
                      {authMode === "reset" ? "New Password" : "Password"}
                    </label>
                    {authMode === "login" && (
                      <button
                        type="button"
                        onClick={() => setAuthMode("forgot")}
                        className="text-[10px] font-black text-primary uppercase tracking-widest hover:underline"
                      >
                        Forgot?
                      </button>
                    )}
                  </div>
                  <div className="relative">
                    <span className="material-icons absolute left-4 top-3.5 text-slate-400 text-lg">
                      lock_outline
                    </span>
                    <input
                      type={showPassword ? "text" : "password"}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full pl-12 pr-12 py-4 bg-slate-50 border-slate-100 rounded-2xl focus:ring-primary focus:border-primary text-sm font-medium transition-all"
                      placeholder="••••••••"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-3.5 text-slate-400 hover:text-primary transition-colors"
                      tabIndex={-1}
                    >
                      <span className="material-icons text-lg">
                        {showPassword ? "visibility_off" : "visibility"}
                      </span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {authMode !== "forgot" && authMode !== "reset" && (
              <div className="flex items-center px-1">
                <input
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                  className="h-5 w-5 text-primary focus:ring-primary border-slate-200 rounded-lg cursor-pointer transition-all"
                />
                <label
                  htmlFor="remember-me"
                  className="ml-3 block text-xs font-bold text-slate-600 cursor-pointer"
                >
                  Keep me logged in
                </label>
              </div>
            )}

            {authMode !== "reset" && (
              <div className="flex justify-center my-3 overflow-visible">
                <div className="recaptcha-responsive">
                  <ReCAPTCHA
                    key={isLocalhost ? "localhost" : "prod"}
                    ref={recaptchaRef}
                    sitekey={recaptchaSiteKey}
                    onChange={(token) => setCaptchaToken(token)}
                    onExpired={() => setCaptchaToken(null)}
                  />
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading || socialLoading !== null}
              className="w-full bg-secondary hover:bg-secondary-hover text-white font-black py-3.5 sm:py-4 rounded-2xl transition-all shadow-xl shadow-secondary/25 flex items-center justify-center gap-2 group disabled:opacity-50"
            >
              {submitText}
              <span className="material-icons text-xl group-hover:translate-x-1 transition-transform">
                arrow_forward
              </span>
            </button>

            {(authMode === "login" || authMode === "register") && (
              <div className="pt-2 space-y-4">
                <div className="relative flex items-center justify-center">
                  <div className="border-t border-slate-200 w-full" />
                  <span className="bg-white px-3 text-[10px] font-black uppercase tracking-widest text-slate-400 whitespace-nowrap">
                    Or continue with
                  </span>
                  <div className="border-t border-slate-200 w-full" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    disabled={isLoading || socialLoading !== null}
                    onClick={() => handleSocialLogin("google")}
                    className="w-full flex items-center justify-center gap-2.5 py-3.5 px-4 bg-white hover:bg-slate-50 border border-slate-200 hover:border-slate-300 rounded-2xl text-xs font-black text-slate-700 transition-all shadow-2xs disabled:opacity-50 cursor-pointer"
                  >
                    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                      <path fill="#4285F4" d="M23.745 12.27c0-.79-.07-1.54-.19-2.27h-11.3v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z" />
                      <path fill="#34A853" d="M12.255 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96h-3.98v3.09C3.515 21.3 7.565 24 12.255 24z" />
                      <path fill="#FBBC05" d="M5.525 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62h-3.98a11.86 11.86 0 000 10.76l3.98-3.09z" />
                      <path fill="#EA4335" d="M12.255 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C18.205 1.19 15.495 0 12.255 0c-4.69 0-8.74 2.7-10.71 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z" />
                    </svg>
                    {socialLoading === "google" ? "Connecting..." : "Google"}
                  </button>

                  <button
                    type="button"
                    disabled={isLoading || socialLoading !== null}
                    onClick={() => handleSocialLogin("facebook")}
                    className="w-full flex items-center justify-center gap-2.5 py-3.5 px-4 bg-[#1877F2] hover:bg-[#166FE5] text-white rounded-2xl text-xs font-black transition-all shadow-sm disabled:opacity-50 cursor-pointer"
                  >
                    <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                    {socialLoading === "facebook" ? "Connecting..." : "Facebook"}
                  </button>
                </div>
              </div>
            )}
          </form>
        </div>

        <p className="text-center text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-relaxed">
          By signing in, you agree to our{" "}
          <Link
            href="/terms"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-600 hover:text-primary underline transition-colors"
          >
            Terms & Conditions
          </Link>{" "}
          <br /> and{" "}
          <Link
            href="/privacy"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-600 hover:text-primary underline transition-colors"
          >
            Privacy Policy
          </Link>
          .
        </p>
      </div>
    </div>
  );
};

export default Login;
