import { Link } from 'react-router-dom';
import { Download, Mail, Phone } from 'lucide-react';
import { Logo } from '../common/Logo';
import { GitHubIcon, LinkedInIcon } from '../common/SocialIcons';
import { useAuth } from '../../context/AuthContext';
import { useContactInfo } from '../../context/ContactInfoContext';
import { siteConfig } from '../../data/siteConfig';

export function Footer() {
  const { isAdmin } = useAuth();
  const { summary } = useContactInfo();
  const footerNavLinks = isAdmin
    ? siteConfig.navLinks.filter((item) => item.id !== 'contact')
    : siteConfig.navLinks;

  return (
    <footer className="relative border-t border-zinc-800/80 bg-canvas text-xs text-zinc-400">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand/50 to-transparent"
      />

      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-3">
            <Link to="/" aria-label="SeleXcode Home" className="shrink-0">
              <Logo size="sm" />
            </Link>
            <span className="hidden h-4 w-px bg-zinc-800 sm:inline-block" />
            <p className="hidden text-xs text-muted sm:block">
              {siteConfig.ownerName} · {siteConfig.role}
            </p>
          </div>

          <nav className="grid grid-cols-3 gap-x-6 gap-y-1.5" aria-label="Footer navigation">
            {footerNavLinks.map((item) => (
              <Link
                key={item.id}
                to={item.to}
                className="text-xs font-medium text-zinc-400 transition hover:text-brand"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={summary.emailHref}
              aria-label={`Email ${summary.email}`}
              className="chip-interactive inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-surface px-2.5 py-1.5 text-xs font-medium text-zinc-200"
            >
              <Mail className="h-3.5 w-3.5 text-brand" />
              <span className="hidden sm:inline">Email</span>
            </a>
            {summary.phone && (
              <a
                href={summary.phoneHref}
                aria-label={`Call ${summary.phone}`}
                className="chip-interactive inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-surface px-2.5 py-1.5 text-xs font-medium text-zinc-200"
              >
                <Phone className="h-3.5 w-3.5 text-brand" />
                <span className="hidden sm:inline">Phone</span>
              </a>
            )}
            <a
              href={summary.github}
              target="_blank"
              rel="noreferrer"
              aria-label="SeleXcode GitHub"
              className="chip-interactive inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-surface px-2.5 py-1.5 text-xs font-medium text-zinc-200"
            >
              <GitHubIcon className="h-3.5 w-3.5 text-brand" />
              <span>GitHub</span>
            </a>
            <a
              href={summary.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="SeleXcode LinkedIn"
              className="chip-interactive inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-surface px-2.5 py-1.5 text-xs font-medium text-zinc-200"
            >
              <LinkedInIcon className="h-3.5 w-3.5 text-brand" />
              <span>LinkedIn</span>
            </a>
            <a
              href={siteConfig.cvUrl}
              download={siteConfig.cvFilename}
              className="chip-interactive inline-flex items-center gap-1.5 rounded-lg border border-brand/40 bg-brand/10 px-2.5 py-1.5 text-xs font-semibold text-orange-300"
            >
              <Download className="h-3.5 w-3.5 text-brand" />
              <span>CV</span>
            </a>
          </div>
        </div>

        <div className="mt-4 flex flex-col items-center justify-between gap-2 border-t border-zinc-800/80 pt-4 text-[11px] text-zinc-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {siteConfig.ownerName} ({siteConfig.brand}). All rights
            reserved.
          </p>
          <p>{siteConfig.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
