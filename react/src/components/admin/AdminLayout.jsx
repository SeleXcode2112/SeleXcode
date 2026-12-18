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
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-2.5 sm:gap-4 sm:px-6 sm:py-3">
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            <Link to="/" aria-label="SeleXcode Home" className="shrink-0">
              <Logo size="sm" className="hidden sm:block" />
              <Logo size="sm" variant="mark" className="sm:hidden" />
            </Link>
            <span className="shrink-0 whitespace-nowrap rounded-full border border-brand/35 bg-brand/15 px-2.5 py-0.5 text-[11px] font-semibold text-orange-300">
              <span className="sm:hidden">Admin</span>
              <span className="hidden sm:inline">Admin Workspace</span>
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 text-sm sm:gap-2.5">
            <ThemeToggle />
            <Link
              to="/"
              aria-label="View Site"
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-800 bg-surface px-2.5 py-2 text-xs font-medium text-zinc-300 transition hover:border-brand/55 hover:text-white sm:px-3 sm:py-1.5"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-brand" />
              <span className="hidden sm:inline">View Site</span>
            </Link>
            <Link
              to="/account"
              className="hidden max-w-[140px] truncate text-xs text-muted transition hover:text-white md:inline"
            >
              {user?.f_name ? `${user.f_name} ${user.l_name}` : user?.email}
            </Link>
            <button
              type="button"
              onClick={logout}
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-700/80 bg-surface px-2.5 py-2 text-xs font-medium text-zinc-200 transition hover:border-rose-500/60 hover:text-rose-300 sm:px-3 sm:py-1.5"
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
