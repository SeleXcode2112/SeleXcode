import { useState } from 'react';
import { Briefcase, Check, Copy, Mail, MapPin, Share2 } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import { Reveal } from '../common/Reveal';
import { TiltCard } from '../common/TiltCard';

export function ContactInfoCards() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  }

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      <Reveal delay={0}>
        <TiltCard
          maxTilt={3}
          className="h-full rounded-2xl border border-zinc-800/90 bg-surface p-6 transition-colors duration-300 hover:border-brand/50"
        >
          <div className="relative z-10 flex h-full flex-col justify-between">
            <div>
              <div className="inline-flex rounded-xl border border-brand/30 bg-brand/10 p-2.5 text-brand">
                <Mail className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-base font-bold text-white">Email</h3>
              <p className="mt-1.5 break-all text-sm text-muted">{siteConfig.email}</p>
            </div>
            <div className="mt-5 flex items-center gap-3 border-t border-zinc-800/80 pt-3">
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-xs font-semibold text-brand transition hover:text-orange-400"
              >
                Send Email →
              </a>
              <button
                type="button"
                onClick={copyEmail}
                aria-label="Copy email address"
                className="ml-auto inline-flex items-center gap-1 rounded-lg border border-zinc-800 bg-canvas px-2.5 py-1 text-[11px] font-medium text-zinc-300 transition hover:border-brand/50 hover:text-white"
              >
                {copied ? (
                  <>
                    <Check className="h-3 w-3 text-emerald-400" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </TiltCard>
      </Reveal>

      <Reveal delay={60}>
        <TiltCard
          maxTilt={3}
          className="h-full rounded-2xl border border-zinc-800/90 bg-surface p-6 transition-colors duration-300 hover:border-brand/50"
        >
          <div className="relative z-10 flex h-full flex-col justify-between">
            <div>
              <div className="inline-flex rounded-xl border border-brand/30 bg-brand/10 p-2.5 text-brand">
                <MapPin className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-base font-bold text-white">Location</h3>
              <p className="mt-1.5 text-sm text-muted">{siteConfig.location}</p>
            </div>
            <p className="mt-5 border-t border-zinc-800/80 pt-3 text-xs text-zinc-400">
              Open to remote collaboration across time zones.
            </p>
          </div>
        </TiltCard>
      </Reveal>

      <Reveal delay={120}>
        <TiltCard
          maxTilt={3}
          className="h-full rounded-2xl border border-zinc-800/90 bg-surface p-6 transition-colors duration-300 hover:border-brand/50"
        >
          <div className="relative z-10 flex h-full flex-col justify-between">
            <div>
              <div className="inline-flex rounded-xl border border-brand/30 bg-brand/10 p-2.5 text-brand">
                <Share2 className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-base font-bold text-white">Social Media</h3>
              <p className="mt-1.5 text-sm text-muted">GitHub &amp; LinkedIn profiles</p>
            </div>
            <div className="mt-5 flex items-center gap-4 border-t border-zinc-800/80 pt-3 text-xs font-semibold">
              <a
                href={siteConfig.socials.github}
                target="_blank"
                rel="noreferrer"
                className="text-brand transition hover:text-orange-400"
              >
                GitHub →
              </a>
              <a
                href={siteConfig.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="text-brand transition hover:text-orange-400"
              >
                LinkedIn →
              </a>
            </div>
          </div>
        </TiltCard>
      </Reveal>

      <Reveal delay={180}>
        <TiltCard
          maxTilt={3}
          className="h-full rounded-2xl border border-zinc-800/90 bg-surface p-6 transition-colors duration-300 hover:border-brand/50"
        >
          <div className="relative z-10 flex h-full flex-col justify-between">
            <div>
              <div className="inline-flex rounded-xl border border-brand/30 bg-brand/10 p-2.5 text-brand">
                <Briefcase className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-base font-bold text-white">Project Collaboration</h3>
              <p className="mt-1.5 text-sm text-muted">{siteConfig.availability}</p>
            </div>
            <p className="mt-5 border-t border-zinc-800/80 pt-3 text-xs text-zinc-400">
              Web apps, REST APIs, databases &amp; DevOps.
            </p>
          </div>
        </TiltCard>
      </Reveal>
    </div>
  );
}
