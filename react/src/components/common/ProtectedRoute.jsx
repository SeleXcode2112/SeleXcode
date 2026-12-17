import { Link, Navigate, useLocation } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Loader } from './Loader';

export function ProtectedRoute({ children, requireAdmin = false }) {
  const { isAuthenticated, isAdmin, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <Loader fullScreen label="Verifying session" />;
  }

  if (!isAuthenticated) {
    const loginTarget = requireAdmin ? '/admin/login' : '/login';
    return <Navigate to={loginTarget} state={{ from: location.pathname }} replace />;
  }

  if (requireAdmin && !isAdmin) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-canvas px-4 text-white">
        <div className="w-full max-w-md rounded-2xl border border-zinc-800 bg-surface p-8 text-center shadow-2xl">
          <div className="mx-auto inline-flex rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-rose-400">
            <ShieldAlert className="h-6 w-6" />
          </div>
          <h1 className="mt-4 text-xl font-bold">Admin Privileges Required</h1>
          <p className="mt-2 text-sm text-muted">
            Your account is signed in with standard user access. Only admin accounts can open the
            control center.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              to="/account"
              className="rounded-xl bg-brand px-4 py-2 text-xs font-semibold text-white hover:bg-brand-bright"
            >
              Go to My Account
            </Link>
            <Link
              to="/"
              className="rounded-xl border border-zinc-700 px-4 py-2 text-xs font-semibold text-zinc-200 hover:border-brand"
            >
              Back Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return children;
}
