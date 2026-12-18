import { useState } from 'react';
import {
  Briefcase,
  Check,
  Copy,
  Globe,
  Link2,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { useContactInfo } from '../../context/ContactInfoContext';
import { siteConfig } from '../../data/siteConfig';
import { GitHubIcon, LinkedInIcon } from '../common/SocialIcons';
import { Reveal } from '../common/Reveal';
import { TiltCard } from '../common/TiltCard';

const ICON_BY_TYPE = {
  email: Mail,
  phone: Phone,
  location: MapPin,
  availability: Briefcase,
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  website: Globe,
  other: Link2,
};

const ACTION_TEXT_BY_TYPE = {
  email: 'Send Email →',
  phone: 'Call / Message →',
  github: 'View GitHub →',
  linkedin: 'View LinkedIn →',
  website: 'Visit Link →',
  other: 'Open Link →',
};

function CopyButton({ text, label }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={`Copy ${label}`}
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
  );
}

export function ContactInfoCards() {
  const { items } = useContactInfo();
  const hasPhone = items.some((item) => item.type === 'phone');
  const displayItems = hasPhone
    ? items
    : [
        ...items,
        {
          _id: 'fallback-phone',
          type: 'phone',
          label: 'Phone',
          value: siteConfig.phone,
          href: `tel:${siteConfig.phone}`,
          subtitle: 'Available for direct calls and quick inquiries.',
          order: 2,
        },
      ].sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0));

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {displayItems.map((item, index) => {
        const Icon = ICON_BY_TYPE[item.type] || Link2;
        const canCopy = item.type === 'email' || item.type === 'phone';
        const isExternal = Boolean(item.href && /^https?:\/\//i.test(item.href));
        const actionLabel = ACTION_TEXT_BY_TYPE[item.type] || 'Open →';

        return (
          <Reveal key={item._id || `${item.label}-${index}`} delay={index * 60}>
            <TiltCard
              maxTilt={4}
              className="h-full rounded-2xl border border-zinc-800/90 bg-surface p-6"
            >
              <div className="relative z-10 flex h-full flex-col justify-between">
                <div>
                  <div className="inline-flex rounded-xl border border-brand/30 bg-brand/10 p-2.5 text-brand">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-white">{item.label}</h3>
                  <p className="mt-1.5 break-all text-sm text-muted">{item.value}</p>
                </div>

                {item.href || canCopy ? (
                  <div className="mt-5 flex items-center gap-3 border-t border-zinc-800/80 pt-3">
                    {item.href && (
                      <a
                        href={item.href}
                        target={isExternal ? '_blank' : undefined}
                        rel={isExternal ? 'noreferrer' : undefined}
                        className="text-xs font-semibold text-brand transition hover:text-orange-400"
                      >
                        {actionLabel}
                      </a>
                    )}
                    {canCopy && <CopyButton text={item.value} label={item.label} />}
                  </div>
                ) : (
                  <p className="mt-5 border-t border-zinc-800/80 pt-3 text-xs text-zinc-400">
                    {item.subtitle || 'Available for direct collaboration.'}
                  </p>
                )}
              </div>
            </TiltCard>
          </Reveal>
        );
      })}
    </div>
  );
}
