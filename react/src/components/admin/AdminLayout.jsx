import { Link } from 'react-router-dom';
import { ArrowLeft, LogOut } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Logo } from '../common/Logo';
import { ThemeToggle } from '../common/ThemeToggle';

export function AdminLayout({ children }) {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-canvas text-white">
      <header className="sticky top-0 z-40 border-b border-zinc-800/80 bg-canvas-alt/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <Link to="/" aria-label="SeleXcode Home">
              <Logo size="sm" />
            </Link>
            <span className="rounded-full border border-brand/35 bg-brand/15 px-2.5 py-0.5 text-[11px] font-semibold text-orange-300">
              Admin Workspace
            </span>
          </div>
          <div className="flex items-center gap-2 text-sm sm:gap-3">
            <ThemeToggle />
            <Link
              to="/"
              aria-label="View Site"
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-surface px-2.5 py-1.5 text-xs font-medium text-zinc-300 transition hover:border-brand/55 hover:text-white sm:px-3"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-brand" />
              <span className="hidden sm:inline">View Site</span>
            </Link>
            <Link
              to="/account"
              className="hidden text-xs text-muted transition hover:text-white md:inline"
            >
              {user?.f_name ? `${user.f_name} ${user.l_name}` : user?.email}
            </Link>
            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-700/80 bg-surface px-3 py-1.5 text-xs font-medium text-zinc-200 transition hover:border-rose-500/60 hover:text-rose-300"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Sign out</span>
            </button>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">{children}</main>
    </div>
  );
}
