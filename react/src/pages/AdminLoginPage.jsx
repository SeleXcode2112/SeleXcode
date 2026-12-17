import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Loader2, Lock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Logo } from '../components/common/Logo';

export function AdminLoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await login({ email, password });
      navigate('/admin', { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-canvas px-4">
      <div
        aria-hidden="true"
        className="bg-grid-subtle pointer-events-none absolute inset-0 opacity-60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/15 blur-3xl"
      />

      <div className="relative z-10 flex w-full max-w-md flex-col items-center">
        <Link to="/" className="mb-8" aria-label="Back to SeleXcode">
          <Logo size="lg" />
        </Link>

        <form
          onSubmit={handleSubmit}
          className="w-full space-y-5 rounded-2xl border border-zinc-800/90 bg-surface/95 p-8 shadow-2xl shadow-black/50 backdrop-blur-md"
        >
          <div className="flex items-center gap-3">
            <div className="rounded-xl border border-brand/30 bg-brand/10 p-2.5 text-brand">
              <Lock className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">Admin Sign In</h1>
              <p className="text-xs text-muted">Manage SeleXcode projects &amp; inbox messages.</p>
            </div>
          </div>

          <div>
            <label htmlFor="admin-email" className="mb-1.5 block text-xs font-semibold text-zinc-300">
              Admin Email
            </label>
            <input
              id="admin-email"
              type="email"
              placeholder="admin@selexcode.dev"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-zinc-700/80 bg-canvas px-4 py-2.5 text-sm text-white placeholder:text-zinc-500 outline-none transition focus:border-brand focus:ring-1 focus:ring-brand/40"
            />
          </div>

          <div>
            <label htmlFor="admin-password" className="mb-1.5 block text-xs font-semibold text-zinc-300">
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              placeholder="••••••••"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-zinc-700/80 bg-canvas px-4 py-2.5 text-sm text-white placeholder:text-zinc-500 outline-none transition focus:border-brand focus:ring-1 focus:ring-brand/40"
            />
          </div>

          {error && (
            <p role="alert" className="rounded-xl border border-rose-500/35 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-300">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="cta-lead inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand py-3 text-sm font-semibold text-white shadow-lg shadow-brand/25 transition hover:bg-brand-bright disabled:opacity-60"
          >
            {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
            <span>{submitting ? 'Signing in...' : 'Sign In'}</span>
          </button>

          <Link
            to="/"
            className="inline-flex w-full items-center justify-center gap-1.5 pt-1 text-xs font-medium text-muted transition hover:text-brand"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Portfolio</span>
          </Link>
        </form>
      </div>
    </div>
  );
}
