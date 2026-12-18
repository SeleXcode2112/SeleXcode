import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CheckCircle2, KeyRound, Loader2, Mail } from 'lucide-react';
import { authService } from '../services/authService';
import { AuthFormShell } from '../components/auth/AuthFormShell';
import { isValidEmail } from '../utils/validators';

const INPUT_CLASS =
  'w-full rounded-xl border border-zinc-700/80 bg-canvas px-4 py-2.5 text-sm text-white placeholder:text-zinc-500 outline-none transition focus:border-brand focus:ring-1 focus:ring-brand/40';

export function ForgotPasswordPage() {
  const location = useLocation();
  const [email, setEmail] = useState(location.state?.email || '');
  const [error, setError] = useState('');
  const [sentMessage, setSentMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSentMessage('');

    const cleanEmail = email.trim();
    if (!isValidEmail(cleanEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await authService.forgotPassword(cleanEmail);
      setSentMessage(
        res?.message ||
          'If an account matches that email, a password reset link has been sent.'
      );
    } catch (err) {
      setError(err.message || 'Unable to process password reset request.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthFormShell
      icon={<KeyRound className="h-5 w-5" />}
      title="Forgot Password"
      subtitle="Enter your email address to receive a secure password reset link."
    >
      {sentMessage ? (
        <div className="space-y-4">
          <div
            role="status"
            className="flex items-start gap-3 rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-4 text-xs leading-relaxed text-emerald-300"
          >
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
            <div>
              <p className="font-semibold text-white">Check your inbox</p>
              <p className="mt-1">{sentMessage}</p>
              <p className="mt-1.5 text-zinc-400">
                Reset links expire in 15 minutes. Check your spam folder if it does not arrive shortly.
              </p>
            </div>
          </div>

          <Link
            to="/login"
            className="cta-lead inline-flex w-full items-center justify-center rounded-xl bg-brand py-3 text-sm font-semibold text-white shadow-lg shadow-brand/25 transition hover:bg-brand-bright"
          >
            Back to Sign In
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div>
            <label htmlFor="forgot-email" className="mb-1.5 block text-xs font-semibold text-zinc-300">
              Email Address
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-zinc-500" />
              <input
                id="forgot-email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`${INPUT_CLASS} pl-10`}
              />
            </div>
          </div>

          {error && (
            <p
              role="alert"
              className="rounded-xl border border-rose-500/35 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-300"
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="cta-lead inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand py-3 text-sm font-semibold text-white shadow-lg shadow-brand/25 transition hover:bg-brand-bright disabled:opacity-60"
          >
            {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
            <span>{submitting ? 'Sending Reset Link...' : 'Send Reset Link'}</span>
          </button>

          <p className="text-center text-xs text-muted">
            Remembered your password?{' '}
            <Link to="/login" className="font-semibold text-brand hover:underline">
              Sign in
            </Link>
          </p>
        </form>
      )}
    </AuthFormShell>
  );
}
