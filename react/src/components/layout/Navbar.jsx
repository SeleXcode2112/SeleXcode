import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, ShieldCheck, X } from 'lucide-react';
import { Logo } from '../common/Logo';
import { siteConfig } from '../../data/siteConfig';
import { useScrollSpy } from '../../hooks/useScrollSpy';

const sectionIds = siteConfig.navLinks.map((link) => link.id);

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const activeId = useScrollSpy(pathname === '/' ? sectionIds : []);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const linkHref = (href) => (pathname === '/' ? href : `/${href}`);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-200 ${
        scrolled
          ? 'border-zinc-800/90 bg-[#08090C]/95 shadow-lg shadow-black/30 backdrop-blur-md'
          : 'border-zinc-800/40 bg-[#08090C]/80 backdrop-blur-sm'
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
          {siteConfig.navLinks.map((item) => {
            const isActive = pathname === '/' && activeId === item.id;
            return (
              <a
                key={item.id}
                href={linkHref(item.href)}
                className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${
                  isActive
                    ? 'bg-orange-500/15 text-orange-400'
                    : 'text-zinc-300 hover:bg-zinc-900 hover:text-white'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            to="/admin"
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900/70 px-3 py-1.5 text-xs font-medium text-zinc-300 transition hover:border-orange-500/60 hover:text-orange-400"
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            Admin
          </Link>
          <a
            href={linkHref('#contact')}
            className="rounded-lg bg-orange-500 px-4 py-1.5 text-xs font-semibold text-white shadow-sm shadow-orange-500/25 transition hover:bg-orange-400"
          >
            Hire Me
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="inline-flex items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900/80 p-2 text-zinc-200 transition hover:border-orange-500/60 hover:text-orange-400 md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-zinc-800/80 bg-[#08090C]/98 px-4 py-4 backdrop-blur-md md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {siteConfig.navLinks.map((item) => {
              const isActive = pathname === '/' && activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={linkHref(item.href)}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                    isActive
                      ? 'bg-orange-500/15 text-orange-400'
                      : 'text-zinc-300 hover:bg-zinc-900 hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <div className="mt-3 flex items-center gap-3 border-t border-zinc-800/80 pt-3">
              <a
                href={linkHref('#contact')}
                onClick={() => setMobileOpen(false)}
                className="flex-1 rounded-lg bg-orange-500 px-4 py-2 text-center text-sm font-semibold text-white transition hover:bg-orange-400"
              >
                Hire Me
              </a>
              <Link
                to="/admin"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-zinc-700 px-3.5 py-2 text-sm font-medium text-zinc-300 transition hover:border-orange-500/60 hover:text-orange-400"
              >
                <ShieldCheck className="h-4 w-4" />
                Admin
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
