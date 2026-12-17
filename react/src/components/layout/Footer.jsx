import { Logo } from '../common/Logo';

export function Footer() {
  return (
    <footer className="border-t border-zinc-800/80 bg-canvas py-10 text-sm text-zinc-500">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6">
        <Logo size="sm" />
        <p>© {new Date().getFullYear()} SeleXcode. Built with React, Tailwind CSS, Express & MongoDB.</p>
      </div>
    </footer>
  );
}
