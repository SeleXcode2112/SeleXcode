import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, ShieldCheck, User, X } from 'lucide-react';
import { Logo } from '../common/Logo';
import { ThemeToggle } from '../common/ThemeToggle';
import { siteConfig } from '../../data/siteConfig';
import { useAuth } from '../../context/AuthContext';
import { useScrollSpy } from '../../hooks/useScrollSpy';

const sectionIds = siteConfig.navLinks.filter((link) => link.href).map((link) => link.id);
const headerNavLinks = siteConfig.navLinks.filter((link) => link.id !== 'contact');

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const { user, isAuthenticated, isAdmin } = useAuth();
  const activeId = useScrollSpy(pathname === '/' ? sectionIds : []);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navTarget = (item) => item.to || (pathname === '/' ? item.href : `/${item.href}`);
  const isNavItemActive = (item) =>
    item.to ? pathname === item.to : pathname === '/' && activeId === item.id;

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-200 ${
        scrolled
          ? 'border-zinc-800/90 bg-canvas/95 shadow-lg shadow-black/40 backdrop-blur-md'
          : 'border-zinc-800/40 bg-canvas/80 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link
          to="/"
          className="flex items-center focus:outline-none"
          aria-label="SeleXcode Home"
          onClick={() => setMobileOpen(false)}
        >
          <Logo size="md" className="hidden sm:block" />
          <Logo size="sm" variant="mark" className="sm:hidden" />
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {headerNavLinks.map((item) => {
            const isActive = isNavItemActive(item);
            return (
              <Link
                key={item.id}
                to={navTarget(item)}
                className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${
                  isActive
                    ? 'bg-brand/15 text-orange-400'
                    : 'text-zinc-300 hover:bg-surface hover:text-white'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <ThemeToggle />
          <Link
            to={isAuthenticated ? (isAdmin ? '/admin' : '/account') : '/login'}
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-surface px-3 py-1.5 text-xs font-medium text-zinc-300 transition hover:border-orange-500/60 hover:text-orange-400"
          >
            {isAdmin ? <ShieldCheck className="h-3.5 w-3.5" /> : <User className="h-3.5 w-3.5" />}
            {isAuthenticated ? (isAdmin ? 'Admin' : user?.f_name || 'Account') : 'Sign In'}
          </Link>
          <Link
            to="/contact"
            className="cta-lead inline-flex items-center gap-1.5 rounded-lg bg-brand px-4 py-1.5 text-xs font-semibold text-white shadow-sm shadow-brand/30 transition hover:bg-brand-bright"
          >
            Let&apos;s talk
          </Link>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex items-center justify-center rounded-lg border border-zinc-800 bg-surface p-2 text-zinc-200 transition hover:border-orange-500/60 hover:text-orange-400"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-zinc-800/80 bg-canvas/98 px-4 py-4 backdrop-blur-md md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {headerNavLinks.map((item) => {
              const isActive = isNavItemActive(item);
              return (
                <Link
                  key={item.id}
                  to={navTarget(item)}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                    isActive
                      ? 'bg-brand/15 text-orange-400'
                      : 'text-zinc-300 hover:bg-surface hover:text-white'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="mt-3 flex items-center gap-3 border-t border-zinc-800/80 pt-3">
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="cta-lead flex-1 rounded-lg bg-brand px-4 py-2 text-center text-sm font-semibold text-white transition hover:bg-brand-bright"
              >
                Let&apos;s talk
              </Link>
              <Link
                to={isAuthenticated ? (isAdmin ? '/admin' : '/account') : '/login'}
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-zinc-700 px-3.5 py-2 text-sm font-medium text-zinc-300 transition hover:border-orange-500/60 hover:text-orange-400"
              >
                {isAdmin ? <ShieldCheck className="h-4 w-4" /> : <User className="h-4 w-4" />}
                {isAuthenticated ? (isAdmin ? 'Admin' : user?.f_name || 'Account') : 'Sign In'}
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
