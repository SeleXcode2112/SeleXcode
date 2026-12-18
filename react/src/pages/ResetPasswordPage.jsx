import { useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { AlertCircle, CheckCircle2, KeyRound, Loader2 } from 'lucide-react';
import { authService } from '../services/authService';
import { AuthFormShell } from '../components/auth/AuthFormShell';
import { PasswordInput } from '../components/common/PasswordInput';

const INPUT_CLASS =
  'w-full rounded-xl border border-zinc-700/80 bg-canvas px-4 py-2.5 text-sm text-white placeholder:text-zinc-500 outline-none transition focus:border-brand focus:ring-1 focus:ring-brand/40';

export function ResetPasswordPage() {
  const [searchParams] = useSearchParams();
  const { token: paramToken } = useParams();
  const token = (searchParams.get('token') || paramToken || '').trim();

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (password.length < 8 || password.length > 128) {
      setError('Password must be between 8 and 128 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await authService.resetPassword({ token, password });
      setSuccessMsg(
        res?.message || 'Password reset successfully. You can now sign in with your new password.'
      );
    } catch (err) {
      setError(err.message || 'Reset link is invalid or has expired.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthFormShell
      icon={<KeyRound className="h-5 w-5" />}
      title="Set New Password"
      subtitle="Choose a strong new password for your SeleXcode account."
    >
      {!token ? (
        <div className="space-y-4">
          <div
            role="alert"
            className="flex items-start gap-3 rounded-xl border border-rose-500/35 bg-rose-500/10 p-4 text-xs leading-relaxed text-rose-300"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <div>
              <p className="font-semibold text-white">Invalid or missing reset token</p>
              <p className="mt-1">
                This password reset link is incomplete or expired. Please request a fresh link.
              </p>
            </div>
          </div>

          <Link
            to="/forgot-password"
            className="cta-lead inline-flex w-full items-center justify-center rounded-xl bg-brand py-3 text-sm font-semibold text-white shadow-lg shadow-brand/25 transition hover:bg-brand-bright"
          >
            Request New Reset Link
          </Link>
        </div>
      ) : successMsg ? (
        <div className="space-y-4">
          <div
            role="status"
            className="flex items-start gap-3 rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-4 text-xs leading-relaxed text-emerald-300"
          >
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
            <div>
              <p className="font-semibold text-white">Password updated</p>
              <p className="mt-1">{successMsg}</p>
            </div>
          </div>

          <Link
            to="/login"
            className="cta-lead inline-flex w-full items-center justify-center rounded-xl bg-brand py-3 text-sm font-semibold text-white shadow-lg shadow-brand/25 transition hover:bg-brand-bright"
          >
            Sign In With New Password
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div>
            <label htmlFor="reset-password" className="mb-1.5 block text-xs font-semibold text-zinc-300">
              New Password (8–128 characters)
            </label>
            <PasswordInput
              id="reset-password"
              autoComplete="new-password"
              placeholder="••••••••"
              required
              minLength={8}
              maxLength={128}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={INPUT_CLASS}
            />
          </div>

          <div>
            <label htmlFor="reset-confirm" className="mb-1.5 block text-xs font-semibold text-zinc-300">
              Confirm New Password
            </label>
            <PasswordInput
              id="reset-confirm"
              autoComplete="new-password"
              placeholder="••••••••"
              required
              minLength={8}
              maxLength={128}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className={INPUT_CLASS}
            />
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
            <span>{submitting ? 'Updating Password...' : 'Reset Password'}</span>
          </button>
        </form>
      )}
    </AuthFormShell>
  );
}
