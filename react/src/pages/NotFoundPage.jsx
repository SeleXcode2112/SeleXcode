import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Logo } from '../components/common/Logo';

export function NotFoundPage() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-canvas px-4 text-center text-white">
      <div
        aria-hidden="true"
        className="bg-grid-subtle pointer-events-none absolute inset-0 opacity-60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/15 blur-3xl"
      />

      <div className="relative z-10 flex flex-col items-center">
        <div className="mb-6">
          <Logo size="md" />
        </div>
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-brand">Page Not Found</p>
        <h1 className="mt-2 text-6xl font-extrabold text-white sm:text-7xl">
          4<span className="text-brand">0</span>4
        </h1>
        <p className="mt-3 max-w-md text-sm text-muted">
          The page you requested does not exist or may have moved.
        </p>
        <Link
          to="/"
          className="cta-lead mt-7 inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand/25 transition hover:bg-brand-bright"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back Home</span>
        </Link>
      </div>
    </div>
  );
}
