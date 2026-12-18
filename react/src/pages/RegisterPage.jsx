import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Loader2, UserPlus } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { AuthFormShell } from '../components/auth/AuthFormShell';
import { PasswordInput } from '../components/common/PasswordInput';
import { isValidEmail } from '../utils/validators';

const INPUT_CLASS =
  'w-full rounded-xl border border-zinc-700/80 bg-canvas px-4 py-2.5 text-sm text-white placeholder:text-zinc-500 outline-none transition focus:border-brand focus:ring-1 focus:ring-brand/40';

export function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [form, setForm] = useState({
    f_name: '',
    l_name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  function updateField(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (!form.f_name.trim() || !form.l_name.trim()) {
      setError('First name and last name are required.');
      return;
    }
    if (!isValidEmail(form.email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (form.password.length < 8 || form.password.length > 128) {
      setError('Password must be between 8 and 128 characters.');
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setSubmitting(true);
    try {
      await register({
        f_name: form.f_name.trim(),
        l_name: form.l_name.trim(),
        email: form.email.trim(),
        password: form.password,
      });
      const rawFrom = location.state?.from;
      const target = rawFrom && !rawFrom.startsWith('/admin') ? rawFrom : '/';
      navigate(target, { replace: true });
    } catch (err) {
      setError(err.message || 'Registration failed.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthFormShell
      icon={<UserPlus className="h-5 w-5" />}
      title="Create Account"
      subtitle="Sign up with your name, email, and a secure password."
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor="reg-fname" className="mb-1.5 block text-xs font-semibold text-zinc-300">
              First Name
            </label>
            <input
              id="reg-fname"
              type="text"
              autoComplete="given-name"
              placeholder="First name"
              required
              value={form.f_name}
              onChange={(e) => updateField('f_name', e.target.value)}
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label htmlFor="reg-lname" className="mb-1.5 block text-xs font-semibold text-zinc-300">
              Last Name
            </label>
            <input
              id="reg-lname"
              type="text"
              autoComplete="family-name"
              placeholder="Last name"
              required
              value={form.l_name}
              onChange={(e) => updateField('l_name', e.target.value)}
              className={INPUT_CLASS}
            />
          </div>
        </div>

        <div>
          <label htmlFor="reg-email" className="mb-1.5 block text-xs font-semibold text-zinc-300">
            Email Address
          </label>
          <input
            id="reg-email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            required
            value={form.email}
            onChange={(e) => updateField('email', e.target.value)}
            className={INPUT_CLASS}
          />
        </div>

        <div>
          <label htmlFor="reg-password" className="mb-1.5 block text-xs font-semibold text-zinc-300">
            Password (min 8 characters)
          </label>
          <PasswordInput
            id="reg-password"
            autoComplete="new-password"
            placeholder="••••••••"
            required
            minLength={8}
            value={form.password}
            onChange={(e) => updateField('password', e.target.value)}
            className={INPUT_CLASS}
          />
        </div>

        <div>
          <label htmlFor="reg-confirm" className="mb-1.5 block text-xs font-semibold text-zinc-300">
            Confirm Password
          </label>
          <PasswordInput
            id="reg-confirm"
            autoComplete="new-password"
            placeholder="••••••••"
            required
            minLength={8}
            value={form.confirmPassword}
            onChange={(e) => updateField('confirmPassword', e.target.value)}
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
          <span>{submitting ? 'Creating account...' : 'Create Account'}</span>
        </button>

        <p className="text-center text-xs text-muted">
          Already have an account?{' '}
          <Link
            to="/login"
            state={location.state}
            className="font-semibold text-brand hover:underline"
          >
            Sign in
          </Link>
        </p>
      </form>
    </AuthFormShell>
  );
}
