import { Link } from 'react-router-dom';
import { ArrowLeft, LogOut } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Logo } from '../common/Logo';
import { ThemeToggle } from '../common/ThemeToggle';
import { UserSessionPill } from '../common/UserSessionPill';

export function AdminLayout({ children }) {
  const { user, logout } = useAuth();
  const displayName = user?.f_name ? `${user.f_name} ${user.l_name}` : user?.email || 'Admin';

  return (
    <div className="min-h-screen bg-canvas text-white">
      <header className="sticky top-0 z-50 border-b border-zinc-800/90 bg-canvas/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:gap-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            <Link to="/" aria-label="SeleXcode Home" className="shrink-0">
              <Logo size="md" className="hidden sm:inline-flex" />
              <Logo size="sm" variant="mark" className="sm:hidden" />
            </Link>
            <span className="shrink-0 whitespace-nowrap rounded-full border border-brand/35 bg-brand/15 px-2.5 py-0.5 text-[11px] font-semibold text-orange-300">
              <span className="md:hidden">Admin</span>
              <span className="hidden md:inline">Admin Workspace</span>
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            <ThemeToggle />
            <Link
              to="/"
              aria-label="View Site"
              className="inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-800 bg-surface px-2.5 text-xs font-medium text-zinc-300 transition hover:border-brand/55 hover:text-white sm:px-3"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-brand" />
              <span className="hidden sm:inline">View Site</span>
            </Link>
            <div className="hidden md:flex">
              <UserSessionPill label={displayName} onLogout={logout} />
            </div>
            <button
              type="button"
              onClick={logout}
              title="Sign out"
              aria-label="Sign out"
              className="inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-800 bg-surface px-2.5 text-xs font-medium text-zinc-300 transition hover:border-rose-500/60 hover:text-rose-400 md:hidden"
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
