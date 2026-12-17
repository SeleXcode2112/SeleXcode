import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Logo } from '../common/Logo';
import { ThemeToggle } from '../common/ThemeToggle';

/**
 * Shared dark-tech backdrop and card container for login and registration pages.
 */
export function AuthFormShell({ icon, title, subtitle, children }) {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-canvas px-4 py-12">
      <div
        aria-hidden="true"
        className="bg-grid-subtle pointer-events-none absolute inset-0 opacity-60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/15 blur-3xl"
      />

      <div className="absolute top-4 right-4 z-20">
        <ThemeToggle />
      </div>

      <div className="relative z-10 flex w-full max-w-md flex-col items-center">
        <Link to="/" className="mb-8" aria-label="Back to SeleXcode">
          <Logo size="lg" />
        </Link>

        <div className="w-full space-y-5 rounded-2xl border border-zinc-800/90 bg-surface/95 p-7 shadow-2xl shadow-black/50 backdrop-blur-md sm:p-8">
          <div className="flex items-center gap-3">
            <div className="rounded-xl border border-brand/30 bg-brand/10 p-2.5 text-brand">
              {icon}
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">{title}</h1>
              <p className="text-xs text-muted">{subtitle}</p>
            </div>
          </div>

          {children}

          <Link
            to="/"
            className="inline-flex w-full items-center justify-center gap-1.5 pt-1 text-xs font-medium text-muted transition hover:text-brand"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Portfolio</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
