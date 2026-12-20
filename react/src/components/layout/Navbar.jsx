import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, ShieldCheck, User, X } from 'lucide-react';
import { Logo } from '../common/Logo';
import { ThemeToggle } from '../common/ThemeToggle';
import { UserSessionPill } from '../common/UserSessionPill';
import { siteConfig } from '../../data/siteConfig';
import { useAuth } from '../../context/AuthContext';
import { useScrollSpy } from '../../hooks/useScrollSpy';

const sectionIds = siteConfig.navLinks.filter((link) => link.href).map((link) => link.id);

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const activeId = useScrollSpy(pathname === '/' ? sectionIds : []);
  const headerNavLinks = isAdmin
    ? siteConfig.navLinks.filter((link) => link.id !== 'contact')
    : siteConfig.navLinks;

  const prefetchAdmin = () => {
    import('../../pages/AdminDashboardPage').catch(() => {});
  };

  useEffect(() => {
    if (!isAdmin) return undefined;
    const timer = window.setTimeout(prefetchAdmin, 400);
    return () => window.clearTimeout(timer);
  }, [isAdmin]);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    function onKeyDown(e) {
      if (e.key === 'Escape') setMobileOpen(false);
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const navTarget = (item) => item.to || (pathname === '/' ? item.href : `/${item.href}`);
  const isNavItemActive = (item) =>
    item.to ? pathname === item.to : pathname === '/' && activeId === item.id;

  const accountTarget = isAuthenticated ? '/account' : '/login';
  const accountLabel = isAuthenticated ? user?.f_name || 'Account' : 'Sign In';

  return (
    <>
      <header
        className={`sticky top-0 z-50 border-b transition-colors duration-200 ${
          scrolled
            ? 'border-zinc-800/90 bg-canvas/95 shadow-lg shadow-black/20 backdrop-blur-md'
            : 'border-zinc-800/40 bg-canvas/85 backdrop-blur-sm'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:gap-4 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-surface text-zinc-200 transition hover:border-orange-500/60 hover:text-orange-400 md:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>

            <Link
              to="/"
              className="flex shrink-0 items-center focus:outline-none"
              aria-label="SeleXcode Home"
              onClick={() => setMobileOpen(false)}
            >
              <Logo size="md" className="hidden lg:inline-flex" />
              <Logo size="sm" variant="mark" className="lg:hidden" />
            </Link>
          </div>

          <nav className="hidden items-center gap-0.5 md:flex lg:gap-1" aria-label="Main navigation">
            {headerNavLinks.map((item) => {
              const isActive = isNavItemActive(item);
              return (
                <Link
                  key={item.id}
                  to={navTarget(item)}
                  className={`header-link-trail whitespace-nowrap rounded-lg px-2 py-1.5 text-xs font-medium lg:px-3 lg:text-sm ${
                    isActive
                      ? 'bg-brand/15 text-orange-400'
                      : 'text-zinc-300'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden shrink-0 items-center gap-2 md:flex lg:gap-2.5">
            <ThemeToggle />
            {isAuthenticated ? (
              <UserSessionPill label={accountLabel} onLogout={logout} />
            ) : (
              <Link
                to={accountTarget}
                className="inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-800 bg-surface px-3 text-xs font-medium text-zinc-300 transition hover:border-orange-500/60 hover:text-orange-400"
              >
                <User className="h-3.5 w-3.5" />
                <span>{accountLabel}</span>
              </Link>
            )}
            {isAdmin && (
              <Link
                to="/admin"
                onMouseEnter={prefetchAdmin}
                onFocus={prefetchAdmin}
                className="cta-lead inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-brand px-3 text-xs font-semibold text-white shadow-sm shadow-brand/30 transition hover:bg-brand-bright lg:px-4"
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>Dashboard</span>
              </Link>
            )}
          </div>

          <div className="flex shrink-0 items-center gap-2 md:hidden">
            <ThemeToggle />
            {isAdmin ? (
              <Link
                to="/admin"
                onTouchStart={prefetchAdmin}
                onFocus={prefetchAdmin}
                className="cta-lead inline-flex h-9 shrink-0 items-center gap-1 whitespace-nowrap rounded-lg bg-brand px-3 text-xs font-semibold text-white shadow-sm shadow-brand/25 transition hover:bg-brand-bright"
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>Dashboard</span>
              </Link>
            ) : isAuthenticated ? (
              <UserSessionPill label={accountLabel} onLogout={logout} />
            ) : (
              <Link
                to="/login"
                className="cta-lead inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-brand px-3 text-xs font-semibold text-white shadow-sm shadow-brand/25 transition hover:bg-brand-bright"
              >
                <User className="h-3.5 w-3.5" />
                <span>Sign In</span>
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* Left-Side Slide-Over Mobile Drawer */}
      <div
        aria-hidden={!mobileOpen}
        onClick={() => setMobileOpen(false)}
        className={`fixed inset-0 z-[60] bg-black/55 backdrop-blur-xs transition-opacity duration-300 md:hidden ${
          mobileOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />

      <aside
        aria-label="Mobile navigation drawer"
        aria-hidden={!mobileOpen}
        className={`fixed inset-y-0 left-0 z-[70] flex w-72 max-w-[82vw] flex-col justify-between border-r border-zinc-800/90 bg-canvas p-5 shadow-2xl transition-transform duration-300 ease-out md:hidden ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div>
          <div className="flex items-center justify-between border-b border-zinc-800/80 pb-4">
            <Link to="/" onClick={() => setMobileOpen(false)} aria-label="SeleXcode Home">
              <Logo size="lg" />
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="rounded-lg border border-zinc-800 bg-surface p-1.5 text-zinc-300 transition hover:border-brand/60 hover:text-brand"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <nav className="mt-5 flex flex-col gap-1" aria-label="Mobile navigation">
            {headerNavLinks.map((item) => {
              const isActive = isNavItemActive(item);
              return (
                <Link
                  key={item.id}
                  to={navTarget(item)}
                  onClick={() => setMobileOpen(false)}
                  className={`drawer-link-trail rounded-xl px-3.5 py-2.5 text-sm font-medium ${
                    isActive
                      ? 'bg-brand/15 text-orange-400'
                      : 'text-zinc-300'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="space-y-2.5 border-t border-zinc-800/80 pt-4">
          {isAdmin && (
            <Link
              to="/admin"
              onClick={() => setMobileOpen(false)}
              className="cta-lead inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-brand px-4 py-2.5 text-center text-sm font-semibold text-white transition hover:bg-brand-bright"
            >
              <ShieldCheck className="h-4 w-4" />
              <span>Dashboard</span>
            </Link>
          )}
          {isAuthenticated ? (
            <UserSessionPill
              label={accountLabel}
              onLogout={logout}
              onNavigate={() => setMobileOpen(false)}
              fullWidth
            />
          ) : (
            <Link
              to={accountTarget}
              onClick={() => setMobileOpen(false)}
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-zinc-700 bg-surface px-3.5 text-sm font-medium text-zinc-300 transition hover:border-orange-500/60 hover:text-orange-400"
            >
              <User className="h-4 w-4" />
              <span>{accountLabel}</span>
            </Link>
          )}
        </div>
      </aside>
    </>
  );
}
