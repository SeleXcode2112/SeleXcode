import { Logo } from '../common/Logo';
import { GitHubIcon, LinkedInIcon } from '../common/SocialIcons';
import { siteConfig } from '../../data/siteConfig';

export function Footer() {
  return (
    <footer className="border-t border-zinc-800/80 bg-canvas py-10 text-sm text-zinc-500">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6">
        <Logo size="sm" />
        <p className="text-center text-xs text-zinc-400 sm:text-left">
          © {new Date().getFullYear()} {siteConfig.ownerName} ({siteConfig.brand}). Built with React,
          Tailwind CSS, Express &amp; MongoDB.
        </p>
        <div className="flex items-center gap-4">
          <a
            href={siteConfig.socials.github}
            target="_blank"
            rel="noreferrer"
            aria-label="SeleXcode GitHub"
            className="text-zinc-400 transition hover:text-brand"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>
          <a
            href={siteConfig.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="SeleXcode LinkedIn"
            className="text-zinc-400 transition hover:text-brand"
          >
            <LinkedInIcon className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
