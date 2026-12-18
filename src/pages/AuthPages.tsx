import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  Loader2,
  Lock,
  Mail,
  User as UserIcon,
} from 'lucide-react';
import { formatFirebaseAuthError, useAuth } from '../contexts/AuthContext';
import { DEMO_EMAIL, DEMO_PASSWORD } from '../lib/demoAuth';
import { navigate } from '../lib/router';
import { soundEngine } from '../lib/sound';

export type AuthMode = 'login' | 'signup' | 'forgot-password' | 'reset-password';

interface AuthPagesProps {
  mode: AuthMode;
}

function getSafeRedirectTarget(): string {
  if (typeof window === 'undefined') return '/app/overview';
  const params = new URLSearchParams(window.location.search);
  const raw = params.get('redirect') || '/app/overview';
  // Prevent open redirects; only allow internal relative routes
  if (raw.startsWith('/') && !raw.startsWith('//')) {
    return raw;
  }
  return '/app/overview';
}

function getOobCode(): string {
  if (typeof window === 'undefined') return '';
  const params = new URLSearchParams(window.location.search);
  return params.get('oobCode') || '';
}

const GoogleMark: React.FC = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
    <path
      fill="#EA4335"
      d="M12 5c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 1.09 14.97 0 12 0 7.31 0 3.26 2.69 1.29 6.61l3.66 2.84C5.82 6.86 8.66 5 12 5z"
    />
    <path
      fill="#4285F4"
      d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58l3.71 2.88c2.17-2 3.71-4.94 3.71-8.7z"
    />
    <path
      fill="#FBBC05"
      d="M4.95 14.55c-.22-.66-.35-1.36-.35-2.05s.13-1.39.35-2.05L1.29 7.61C.47 9.23 0 11.06 0 12.5c0 1.94.47 3.77 1.29 5.39l3.66-2.84z"
    />
    <path
      fill="#34A853"
      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.71-2.88c-1.08.72-2.45 1.16-4.22 1.16-3.34 0-6.18-1.86-7.05-4.45l-3.66 2.84C3.26 21.31 7.31 24 12 24z"
    />
  </svg>
);

export const AuthPages: React.FC<AuthPagesProps> = ({ mode }) => {
  const {
    signInWithGoogle,
    signInWithEmail,
    signUpWithEmail,
    requestPasswordReset,
    completePasswordReset,
  } = useAuth();

  const redirectTarget = useMemo(() => getSafeRedirectTarget(), []);
  const oobCode = useMemo(() => getOobCode(), []);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [submitting, setSubmitting] = useState<'email' | 'google' | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [needsConsoleSetup, setNeedsConsoleSetup] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const clearFeedback = () => {
    setErrorMsg(null);
    setNeedsConsoleSetup(false);
    setSuccessMsg(null);
  };

  const handleGoogleSignIn = async () => {
    clearFeedback();
    setSubmitting('google');
    soundEngine.play('activate');
    try {
      await signInWithGoogle(rememberMe);
      soundEngine.play('confirm');
      navigate(redirectTarget, { replace: true });
    } catch (err) {
      soundEngine.play('warn');
      const details = formatFirebaseAuthError(err);
      setErrorMsg(details.message);
      setNeedsConsoleSetup(Boolean(details.needsConsoleSetup));
    } finally {
      setSubmitting(null);
    }
  };

  const handleDemoSignIn = async () => {
    clearFeedback();
    setEmail(DEMO_EMAIL);
    setPassword(DEMO_PASSWORD);
    setSubmitting('email');
    soundEngine.play('activate');
    try {
      await signInWithEmail(DEMO_EMAIL, DEMO_PASSWORD, rememberMe);
      soundEngine.play('confirm');
      navigate(redirectTarget, { replace: true });
    } catch (err) {
      soundEngine.play('warn');
      const details = formatFirebaseAuthError(err);
      setErrorMsg(details.message);
    } finally {
      setSubmitting(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearFeedback();

    if (mode === 'login') {
      if (!email.trim() || !password) {
        setErrorMsg('Please enter both your email address and password.');
        return;
      }
      setSubmitting('email');
      try {
        await signInWithEmail(email, password, rememberMe);
        soundEngine.play('confirm');
        navigate(redirectTarget, { replace: true });
      } catch (err) {
        soundEngine.play('warn');
        const details = formatFirebaseAuthError(err);
        setErrorMsg(details.message);
        setNeedsConsoleSetup(Boolean(details.needsConsoleSetup));
      } finally {
        setSubmitting(null);
      }
      return;
    }

    if (mode === 'signup') {
      if (!fullName.trim()) {
        setErrorMsg('Please enter your full name.');
        return;
      }
      if (!email.trim() || !email.includes('@')) {
        setErrorMsg('Please enter a valid work or personal email address.');
        return;
      }
      if (password.length < 8) {
        setErrorMsg('Password must be at least 8 characters long.');
        return;
      }
      if (password !== confirmPassword) {
        setErrorMsg('Passwords do not match.');
        return;
      }
      setSubmitting('email');
      try {
        await signUpWithEmail(fullName, email, password);
        soundEngine.play('confirm');
        setSuccessMsg(
          'Account created. A verification link has been sent to your email address—verify it to enable cloud scenario syncing.'
        );
        setTimeout(() => {
          navigate(redirectTarget, { replace: true });
        }, 900);
      } catch (err) {
        soundEngine.play('warn');
        const details = formatFirebaseAuthError(err);
        setErrorMsg(details.message);
        setNeedsConsoleSetup(Boolean(details.needsConsoleSetup));
      } finally {
        setSubmitting(null);
      }
      return;
    }

    if (mode === 'forgot-password') {
      if (!email.trim() || !email.includes('@')) {
        setErrorMsg('Enter the email address associated with your account.');
        return;
      }
      setSubmitting('email');
      try {
        await requestPasswordReset(email);
        soundEngine.play('confirm');
        setSuccessMsg(
          `Password reset instructions sent to ${email.trim()}. Check your inbox and follow the reset link.`
        );
      } catch (err) {
        soundEngine.play('warn');
        const details = formatFirebaseAuthError(err);
        setErrorMsg(details.message);
        setNeedsConsoleSetup(Boolean(details.needsConsoleSetup));
      } finally {
        setSubmitting(null);
      }
      return;
    }

    if (mode === 'reset-password') {
      if (!oobCode) {
        setErrorMsg('Missing password reset token. Request a new password reset link.');
        return;
      }
      if (password.length < 8) {
        setErrorMsg('New password must be at least 8 characters long.');
        return;
      }
      if (password !== confirmPassword) {
        setErrorMsg('Passwords do not match.');
        return;
      }
      setSubmitting('email');
      try {
        await completePasswordReset(oobCode, password);
        soundEngine.play('confirm');
        setSuccessMsg('Password updated cleanly. Redirecting to Sign In...');
        setTimeout(() => {
          navigate('/login', { replace: true });
        }, 1100);
      } catch (err) {
        soundEngine.play('warn');
        const details = formatFirebaseAuthError(err);
        setErrorMsg(details.message);
        setNeedsConsoleSetup(Boolean(details.needsConsoleSetup));
      } finally {
        setSubmitting(null);
      }
    }
  };

  const heroImage =
    mode === 'signup' ? '/hero/hero-mahindra-be6.webp' : '/hero/hero-cyberster-night.webp';
  const heroAlt =
    mode === 'signup'
      ? 'Mahindra BE 6 electric SUV studio profile'
      : 'JSW MG Cyberster studio night lighting';

  const titles: Record<AuthMode, { heading: string; sub: string; cta: string }> = {
    login: {
      heading: 'Sign in to AUTOSTRAT',
      sub: 'Access the 177-model OEM catalog, unit economics workbench, and saved strategic scenarios.',
      cta: 'Sign In',
    },
    signup: {
      heading: 'Create an Analyst Account',
      sub: 'Save multi-vehicle simulations, compare competing powertrains, and export unit economic ledgers.',
      cta: 'Create Account',
    },
    'forgot-password': {
      heading: 'Reset Your Password',
      sub: 'Enter your registered email address to receive a password reset link.',
      cta: 'Send Reset Link',
    },
    'reset-password': {
      heading: 'Set a New Password',
      sub: 'Choose a strong password for your AUTOSTRAT workstation account.',
      cta: 'Update Password',
    },
  };

  const copy = titles[mode];

  return (
    <div className="min-h-screen bg-[#080809] text-[#F5F5F7] flex flex-col lg:flex-row">
      {/* Left Split: Editorial Automotive Studio Showcase */}
      <div className="relative lg:w-[48%] xl:w-[52%] min-h-[220px] lg:min-h-screen border-b lg:border-b-0 lg:border-r border-[#252528] bg-[#121215] flex flex-col justify-between p-6 sm:p-10 overflow-hidden">
        <img
          src={heroImage}
          alt={heroAlt}
          className="absolute inset-0 w-full h-full object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080809] via-[#080809]/60 to-[#080809]/70" />

        <div className="relative z-10 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-2 text-xs font-medium text-[#A1A1AA] hover:text-[#F5F5F7] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>Back to Overview</span>
          </button>

          <button
            type="button"
            onClick={() => navigate('/')}
            className="font-display text-sm font-semibold tracking-[0.22em] text-[#F5F5F7]"
          >
            AUTOSTRAT
          </button>
        </div>

        <div className="relative z-10 max-w-lg space-y-4 pt-12 lg:pt-0">
          <div className="text-[11px] font-mono tracking-[0.2em] uppercase text-[#E5A93C]">
            Automotive Intelligence
          </div>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-[#F5F5F7] leading-tight">
            Engineering Meets Economics.
          </h2>
          <p className="hidden sm:block text-sm text-[#A1A1AA] leading-relaxed">
            Institutional profit-pool modeling, six-subsystem VAVE BOM optimization, and Indian PV
            powertrain TCO simulations across 177 passenger vehicles.
          </p>

          <div className="hidden lg:grid grid-cols-3 gap-4 pt-5 border-t border-[#252528]/80 font-mono text-xs tabular-nums">
            <div>
              <div className="text-[10px] text-[#71717A] uppercase">Catalog</div>
              <div className="text-[#F5F5F7] font-semibold mt-0.5">177 Models</div>
            </div>
            <div>
              <div className="text-[10px] text-[#71717A] uppercase">OEMs</div>
              <div className="text-[#F5F5F7] font-semibold mt-0.5">19 Manufacturers</div>
            </div>
            <div>
              <div className="text-[10px] text-[#71717A] uppercase">Persistence</div>
              <div className="text-[#E5A93C] font-semibold mt-0.5">Cloud Scenarios</div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Split: Auth Surface */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-10 lg:p-14 bg-[#080809]">
        <div className="w-full max-w-md space-y-6">
          <div className="space-y-2">
            <div className="text-[11px] font-mono tracking-[0.18em] uppercase text-[#E5A93C]">
              Workstation Access
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F5F7]">
              {copy.heading}
            </h1>
            <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">{copy.sub}</p>
          </div>

          {errorMsg && (
            <div
              role="alert"
              className="bg-[#101012] border border-[#EF4444]/60 rounded-sm p-3.5 space-y-2"
            >
              <div className="flex items-start gap-2.5 text-xs text-[#EF4444]">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" strokeWidth={1.5} />
                <span className="leading-relaxed">{errorMsg}</span>
              </div>
              {needsConsoleSetup && (
                <div className="pl-6 text-[11px] text-[#A1A1AA] leading-relaxed">
                  Google Sign-In below is pre-provisioned and ready immediately, or enable{' '}
                  <span className="text-[#F5F5F7] font-mono">Email/Password</span> under Firebase
                  Authentication &rarr; Sign-in method.
                </div>
              )}
            </div>
          )}

          {successMsg && (
            <div
              role="status"
              className="bg-[#101012] border border-[#10B981]/60 rounded-sm p-3.5 flex items-start gap-2.5 text-xs text-[#10B981]"
            >
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" strokeWidth={1.5} />
              <span className="leading-relaxed">{successMsg}</span>
            </div>
          )}

          {(mode === 'login' || mode === 'signup') && (
            <>
              <button
                type="button"
                disabled={submitting !== null}
                onClick={handleGoogleSignIn}
                className="w-full flex items-center justify-center gap-2.5 px-4 py-2.5 bg-[#101012] border border-[#252528] rounded-sm text-xs sm:text-sm font-medium text-[#F5F5F7] hover:border-[#E5A93C] disabled:opacity-60 transition-colors"
              >
                {submitting === 'google' ? (
                  <Loader2 className="w-4 h-4 animate-spin text-[#E5A93C]" strokeWidth={1.5} />
                ) : (
                  <GoogleMark />
                )}
                <span>
                  {mode === 'signup' ? 'Continue with Google' : 'Sign in with Google'}
                </span>
              </button>

              <div className="relative flex items-center gap-3">
                <div className="flex-1 h-px bg-[#252528]" />
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#71717A]">
                  Or with Email
                </span>
                <div className="flex-1 h-px bg-[#252528]" />
              </div>
            </>
          )}

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            {mode === 'signup' && (
              <div>
                <label
                  htmlFor="auth-fullname"
                  className="block text-xs font-medium text-[#A1A1AA] mb-1.5"
                >
                  Full Name
                </label>
                <div className="relative">
                  <UserIcon
                    className="w-4 h-4 text-[#71717A] absolute left-3 top-1/2 -translate-y-1/2"
                    strokeWidth={1.5}
                  />
                  <input
                    id="auth-fullname"
                    type="text"
                    autoComplete="name"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Arjun Mehta"
                    className="w-full bg-[#101012] border border-[#252528] rounded-sm pl-9 pr-3 py-2.5 text-sm text-[#F5F5F7] placeholder-[#71717A] focus:outline-none focus:border-[#E5A93C]"
                  />
                </div>
              </div>
            )}

            {mode !== 'reset-password' && (
              <div>
                <label
                  htmlFor="auth-email"
                  className="block text-xs font-medium text-[#A1A1AA] mb-1.5"
                >
                  Work or Personal Email
                </label>
                <div className="relative">
                  <Mail
                    className="w-4 h-4 text-[#71717A] absolute left-3 top-1/2 -translate-y-1/2"
                    strokeWidth={1.5}
                  />
                  <input
                    id="auth-email"
                    type="text"
                    inputMode="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="analyst@firm.com or ivan@autostart"
                    className="w-full bg-[#101012] border border-[#252528] rounded-sm pl-9 pr-3 py-2.5 text-sm text-[#F5F5F7] placeholder-[#71717A] focus:outline-none focus:border-[#E5A93C]"
                  />
                </div>
              </div>
            )}

            {mode !== 'forgot-password' && (
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label htmlFor="auth-password" className="text-xs font-medium text-[#A1A1AA]">
                    {mode === 'reset-password' ? 'New Password' : 'Password'}
                  </label>
                  {mode === 'login' && (
                    <button
                      type="button"
                      onClick={() => navigate('/forgot-password')}
                      className="text-xs text-[#E5A93C] hover:text-[#F0BC52]"
                    >
                      Forgot password?
                    </button>
                  )}
                </div>
                <div className="relative">
                  <Lock
                    className="w-4 h-4 text-[#71717A] absolute left-3 top-1/2 -translate-y-1/2"
                    strokeWidth={1.5}
                  />
                  <input
                    id="auth-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimum 8 characters"
                    className="w-full bg-[#101012] border border-[#252528] rounded-sm pl-9 pr-10 py-2.5 text-sm text-[#F5F5F7] placeholder-[#71717A] focus:outline-none focus:border-[#E5A93C]"
                  />
                  <button
                    type="button"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    onClick={() => setShowPassword((s) => !s)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#71717A] hover:text-[#F5F5F7] p-1"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" strokeWidth={1.5} />
                    ) : (
                      <Eye className="w-4 h-4" strokeWidth={1.5} />
                    )}
                  </button>
                </div>
              </div>
            )}

            {(mode === 'signup' || mode === 'reset-password') && (
              <div>
                <label
                  htmlFor="auth-confirm-password"
                  className="block text-xs font-medium text-[#A1A1AA] mb-1.5"
                >
                  Confirm Password
                </label>
                <div className="relative">
                  <Lock
                    className="w-4 h-4 text-[#71717A] absolute left-3 top-1/2 -translate-y-1/2"
                    strokeWidth={1.5}
                  />
                  <input
                    id="auth-confirm-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter password"
                    className="w-full bg-[#101012] border border-[#252528] rounded-sm pl-9 pr-3 py-2.5 text-sm text-[#F5F5F7] placeholder-[#71717A] focus:outline-none focus:border-[#E5A93C]"
                  />
                </div>
              </div>
            )}

            {mode === 'login' && (
              <label className="flex items-center gap-2 text-xs text-[#A1A1AA] cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="accent-[#E5A93C] rounded-sm"
                />
                <span>Keep this workstation signed in</span>
              </label>
            )}

            <button
              type="submit"
              disabled={submitting !== null}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#E5A93C] text-[#080809] text-xs sm:text-sm font-semibold rounded-sm hover:bg-[#F0BC52] disabled:opacity-60 transition-colors"
            >
              {submitting === 'email' ? (
                <Loader2 className="w-4 h-4 animate-spin" strokeWidth={1.75} />
              ) : (
                <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
              )}
              <span>{copy.cta}</span>
            </button>
          </form>

          {mode === 'login' && (
            <div className="bg-[#101012] border border-[#252528] rounded-sm p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.16em] text-[#E5A93C]">
                  <KeyRound className="w-3.5 h-3.5" strokeWidth={1.5} />
                  <span>Demo Analyst Workstation</span>
                </div>
                <span className="text-[10.5px] font-mono text-[#71717A]">All 16 Engines Unlocked</span>
              </div>
              <div className="grid grid-cols-2 gap-2 font-mono text-[11px] bg-[#080809] border border-[#252528] rounded-sm p-2.5">
                <div>
                  <div className="text-[10px] text-[#71717A] uppercase">User ID</div>
                  <div className="text-[#F5F5F7] mt-0.5 select-all">{DEMO_EMAIL}</div>
                </div>
                <div>
                  <div className="text-[10px] text-[#71717A] uppercase">Password</div>
                  <div className="text-[#F5F5F7] mt-0.5 select-all">{DEMO_PASSWORD}</div>
                </div>
              </div>
              <button
                type="button"
                disabled={submitting !== null}
                onClick={handleDemoSignIn}
                className="w-full inline-flex items-center justify-center gap-2 px-3.5 py-2 bg-[#151518] border border-[#E5A93C]/60 rounded-sm text-xs font-semibold text-[#E5A93C] hover:bg-[#E5A93C] hover:text-[#080809] transition-colors disabled:opacity-60"
              >
                <span>Sign in as Demo Analyst ({DEMO_EMAIL})</span>
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
              </button>
            </div>
          )}

          <div className="pt-4 border-t border-[#252528] text-xs text-[#A1A1AA] flex flex-wrap items-center justify-between gap-2">
            {mode === 'login' && (
              <>
                <span>New to AUTOSTRAT?</span>
                <button
                  type="button"
                  onClick={() => navigate(`/signup?redirect=${encodeURIComponent(redirectTarget)}`)}
                  className="text-[#E5A93C] font-medium hover:text-[#F0BC52]"
                >
                  Create an account
                </button>
              </>
            )}
            {mode === 'signup' && (
              <>
                <span>Already registered?</span>
                <button
                  type="button"
                  onClick={() => navigate(`/login?redirect=${encodeURIComponent(redirectTarget)}`)}
                  className="text-[#E5A93C] font-medium hover:text-[#F0BC52]"
                >
                  Sign in instead
                </button>
              </>
            )}
            {(mode === 'forgot-password' || mode === 'reset-password') && (
              <>
                <span>Remembered your credentials?</span>
                <button
                  type="button"
                  onClick={() => navigate('/login')}
                  className="text-[#E5A93C] font-medium hover:text-[#F0BC52]"
                >
                  Return to Sign In
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
