import { ArrowUpRight, Globe } from 'lucide-react';
import { useContactInfo } from '../../context/ContactInfoContext';
import { GitHubIcon, LinkedInIcon } from '../common/SocialIcons';
import { SectionHeading } from '../common/SectionHeading';
import { Reveal } from '../common/Reveal';
import { TiltCard } from '../common/TiltCard';

const SOCIAL_META = {
  github: {
    icon: GitHubIcon,
    fallbackDescription:
      'Explore repositories, full-stack codebases, and ongoing engineering builds.',
  },
  linkedin: {
    icon: LinkedInIcon,
    fallbackDescription:
      'Connect professionally for software engineering roles and project collaborations.',
  },
  website: {
    icon: Globe,
    fallbackDescription: 'Visit external portfolio and profile link.',
  },
};

export function SocialConnections() {
  const { items, summary } = useContactInfo();

  const socialItems = items.filter(
    (item) =>
      item.type === 'github' ||
      item.type === 'linkedin' ||
      (item.type === 'website' && item.href)
  );

  const profiles =
    socialItems.length > 0
      ? socialItems.map((item) => {
          const meta = SOCIAL_META[item.type] || SOCIAL_META.website;
          return {
            key: item._id || item.label,
            name: item.label,
            handle: item.value,
            description: item.subtitle || meta.fallbackDescription,
            href: item.href || item.value,
            icon: meta.icon,
          };
        })
      : [
          {
            key: 'github',
            name: 'GitHub',
            handle: summary.githubHandle,
            description: SOCIAL_META.github.fallbackDescription,
            href: summary.github,
            icon: GitHubIcon,
          },
          {
            key: 'linkedin',
            name: 'LinkedIn',
            handle: summary.linkedinHandle,
            description: SOCIAL_META.linkedin.fallbackDescription,
            href: summary.linkedin,
            icon: LinkedInIcon,
          },
        ];

  return (
    <section className="border-t border-zinc-800/70 bg-canvas py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Social Connections"
          title="Connect Online"
          subtitle="Follow my code and connect through my official profiles."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {profiles.map((profile, idx) => {
            const Icon = profile.icon;
            return (
              <Reveal key={profile.key} delay={idx * 75}>
                <TiltCard maxTilt={4} className="rounded-2xl border border-zinc-800/90 bg-surface p-6">
                  <a
                    href={profile.href}
                    target="_blank"
                    rel="noreferrer"
                    className="relative z-10 flex items-start justify-between gap-4"
                  >
                    <div className="flex items-start gap-4">
                      <div className="rounded-xl border border-brand/30 bg-brand/10 p-3 text-brand transition group-hover:scale-105">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-lg font-bold text-white">{profile.name}</h3>
                          <span className="text-xs font-medium text-brand">{profile.handle}</span>
                        </div>
                        <p className="mt-1.5 text-sm text-muted">{profile.description}</p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-5 w-5 shrink-0 text-zinc-500 transition group-hover:text-brand" />
                  </a>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
