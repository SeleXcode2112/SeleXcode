import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Logo } from '../common/Logo';

export function AdminLayout({ children }) {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-canvas text-zinc-100">
      <header className="border-b border-zinc-800/80 bg-canvas-alt">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <Link to="/" aria-label="SeleXcode Home">
              <Logo size="sm" />
            </Link>
            <span className="rounded bg-orange-500/20 px-2 py-0.5 text-xs font-medium text-orange-300">
              Admin
            </span>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <span className="text-zinc-400">{user?.email}</span>
            <button
              type="button"
              onClick={logout}
              className="rounded-lg border border-zinc-700 px-3 py-1.5 text-xs transition hover:border-rose-500 hover:text-rose-300"
            >
              Sign out
            </button>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">{children}</main>
    </div>
  );
}
