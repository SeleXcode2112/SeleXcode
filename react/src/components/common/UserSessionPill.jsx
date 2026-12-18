import { Link } from 'react-router-dom';
import { LogOut, User } from 'lucide-react';

/**
 * Compact split-pill showing the signed-in user's name (linking to /account)
 * alongside a direct one-click sign-out icon button.
 */
export function UserSessionPill({
  label,
  onLogout,
  onNavigate,
  fullWidth = false,
}) {
  return (
    <div
      className={`inline-flex items-center overflow-hidden border border-zinc-800 bg-surface ${
        fullWidth ? 'h-11 w-full rounded-xl' : 'h-9 rounded-lg'
      }`}
    >
      <Link
        to="/account"
        onClick={onNavigate}
        title="Account & Profile"
        className={`inline-flex h-full items-center gap-1.5 text-xs font-medium text-zinc-300 transition hover:text-orange-400 ${
          fullWidth ? 'flex-1 justify-center px-3.5 text-sm' : 'px-3'
        }`}
      >
        <User className={fullWidth ? 'h-4 w-4 shrink-0' : 'h-3.5 w-3.5 shrink-0'} />
        <span className={fullWidth ? 'truncate' : 'max-w-[115px] truncate'}>{label}</span>
      </Link>
      <span className="h-4 w-px shrink-0 bg-zinc-800" aria-hidden="true" />
      <button
        type="button"
        onClick={() => {
          onNavigate?.();
          onLogout();
        }}
        title="Sign out"
        aria-label="Sign out"
        className={`inline-flex h-full shrink-0 items-center justify-center text-zinc-400 transition hover:bg-rose-500/10 hover:text-rose-400 ${
          fullWidth ? 'px-4' : 'px-2.5'
        }`}
      >
        <LogOut className={fullWidth ? 'h-4 w-4' : 'h-3.5 w-3.5'} />
      </button>
    </div>
  );
}
