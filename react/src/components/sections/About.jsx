import { Link, useLocation } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  MapPin,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import profileImg from '../../assets/profile.webp';
import { useAuth } from '../../context/AuthContext';
import { useContactInfo } from '../../context/ContactInfoContext';
import { siteConfig } from '../../data/siteConfig';
import { SectionHeading } from '../common/SectionHeading';
import { TiltCard } from '../common/TiltCard';

const pillarIcons = {
  code: Code2,
  zap: Zap,
  shield: ShieldCheck,
  check: CheckCircle2,
};

export function About({ preview = false }) {
  const { about } = siteConfig;
  const { isAdmin } = useAuth();
  const { summary } = useContactInfo();
  const { pathname } = useLocation();

  return (
    <section
      id="about"
      className={`relative border-t border-zinc-800/60 bg-canvas-alt ${
        preview ? 'py-12 sm:py-16' : 'py-24 sm:py-28'
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {preview ? (
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <SectionHeading eyebrow={about.eyebrow} title={about.title} />
              <p className="-mt-4 text-base leading-relaxed font-medium text-zinc-100 sm:text-lg">
                {about.lead}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3.5 border-t border-zinc-800/80 pt-5">
                <Link
                  to="/about"
                  className="cta-lead inline-flex items-center gap-2 rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-brand/25 transition hover:bg-brand-bright"
                >
                  <span>Read Full Story</span>
                  <ArrowRight className="cta-lead-arrow h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 lg:col-span-5">
              {about.highlights.map((item) => (
                <TiltCard
                  key={item.label}
                  maxTilt={4}
                  className="rounded-xl border border-zinc-800/80 bg-surface/90 px-4 py-4"
                >
                  <div className="relative z-10">
                    <p className="text-base font-bold text-orange-400 sm:text-lg">{item.value}</p>
                    <p className="mt-1 text-xs text-zinc-400">{item.label}</p>
                  </div>
                </TiltCard>
              ))}
            </div>
          </div>
        ) : (
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Portrait */}
          <div className="lg:col-span-5">
            <div className="group relative mx-auto w-full max-w-[320px] overflow-hidden rounded-2xl border border-zinc-800/90 bg-surface shadow-2xl shadow-black/50 ring-1 ring-orange-500/15 sm:max-w-[360px] lg:max-w-[85%]">
              <div className="aspect-[4/5] w-full overflow-hidden">
                <img
                  src={profileImg}
                  alt="Solomon Tareke at SeleXcode studio desk"
                  fetchPriority="high"
                  decoding="async"
                  className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.02]"
                />
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-canvas via-canvas/75 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4">
                <div className="flex flex-col items-start gap-2 rounded-xl border border-zinc-800/90 bg-canvas/85 px-3.5 py-2.5 backdrop-blur-md sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm font-bold text-white">{siteConfig.ownerName}</p>
                    <p className="text-xs text-orange-400">
                      {siteConfig.brand} · {siteConfig.role}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-800 bg-surface px-2.5 py-1 text-[11px] font-medium text-zinc-300">
                    <MapPin className="h-3 w-3 text-orange-400" />
                    {summary.location}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              {about.highlights.map((item) => (
                <TiltCard
                  key={item.label}
                  maxTilt={4}
                  className="rounded-xl border border-zinc-800/80 bg-surface/90 px-4 py-3.5"
                >
                  <div className="relative z-10">
                    <p className="text-base font-bold text-orange-400">{item.value}</p>
                    <p className="mt-0.5 text-xs text-zinc-400">{item.label}</p>
                  </div>
                </TiltCard>
              ))}
            </div>
          </div>

          {/* Narrative & Actions */}
          <div className="lg:col-span-7">
            <SectionHeading eyebrow={about.eyebrow} title={about.title} />

            <div className="-mt-4 space-y-4 text-base leading-relaxed text-zinc-300">
              <p className="text-base font-medium text-zinc-100 sm:text-lg">{about.lead}</p>
              <p className="text-zinc-400">{about.body}</p>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {about.pillars.map((pillar) => {
                const Icon = pillarIcons[pillar.icon] || Code2;
                return (
                  <TiltCard
                    key={pillar.title}
                    maxTilt={4}
                    className="rounded-xl border border-zinc-800/90 bg-surface/90 p-5"
                  >
                    <div className="relative z-10">
                      <div className="inline-flex rounded-lg border border-orange-500/25 bg-orange-500/10 p-2 text-orange-400">
                        <Icon className="h-4 w-4" />
                      </div>
                      <h3 className="mt-3 text-sm font-semibold text-white">{pillar.title}</h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                        {pillar.description}
                      </p>
                    </div>
                  </TiltCard>
                );
              })}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3.5 border-t border-zinc-800/80 pt-5">
              {pathname !== '/about' ? (
                <Link
                  to="/about"
                  className="cta-lead inline-flex items-center gap-2 rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-brand/25 transition hover:bg-brand-bright"
                >
                  <span>Read Full Story</span>
                  <ArrowRight className="cta-lead-arrow h-4 w-4" />
                </Link>
              ) : (
                !isAdmin && (
                  <Link
                    to="/contact"
                    className="cta-lead inline-flex items-center gap-2 rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-brand/25 transition hover:bg-brand-bright"
                  >
                    <span>Work With Me</span>
                    <ArrowUpRight className="cta-lead-arrow h-4 w-4" />
                  </Link>
                )
              )}
            </div>
          </div>
        </div>
        )}
      </div>
    </section>
  );
}
