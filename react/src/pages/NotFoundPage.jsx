import { Link } from 'react-router-dom';
import { Logo } from '../components/common/Logo';

export function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-950 px-4 text-center text-zinc-100">
      <Logo size="md" className="mb-6" />
      <h1 className="text-5xl font-extrabold text-orange-400">404</h1>
      <p className="mt-3 text-zinc-400">The page you requested was not found.</p>
      <Link
        to="/"
        className="mt-6 rounded-lg bg-orange-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-orange-400"
      >
        Back Home
      </Link>
    </div>
  );
}
