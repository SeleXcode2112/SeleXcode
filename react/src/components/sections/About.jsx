import { Link, useLocation } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Download,
  MapPin,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import profileImg from '../../assets/profile.png';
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
  const { pathname } = useLocation();

  return (
    <section
      id="about"
      className={`relative border-t border-zinc-800/60 bg-canvas-alt ${
        preview ? 'py-16 sm:py-20' : 'py-24 sm:py-28'
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div
          className={`grid items-center gap-10 lg:grid-cols-12 ${
            preview ? 'lg:gap-10' : 'items-start lg:gap-14'
          }`}
        >
          {/* Portrait */}
          <div className={preview ? 'lg:col-span-4' : 'lg:col-span-5'}>
            <div
              className={`group relative overflow-hidden rounded-2xl border border-zinc-800/90 bg-surface shadow-2xl shadow-black/50 ring-1 ring-orange-500/15 ${
                preview ? 'mx-auto max-w-[260px] lg:max-w-none' : ''
              }`}
            >
              <div className={`${preview ? 'aspect-square' : 'aspect-[4/5]'} w-full overflow-hidden`}>
                <img
                  src={profileImg}
                  alt="Solomon Tareke at SeleXcode studio desk"
                  className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.02]"
                />
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-canvas via-canvas/75 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-4">
                <div className="flex items-center justify-between gap-2 rounded-xl border border-zinc-800/90 bg-canvas/85 px-3.5 py-2.5 backdrop-blur-md">
                  <div>
                    <p className="text-sm font-bold text-white">{siteConfig.ownerName}</p>
                    <p className="text-xs text-orange-400">
                      {siteConfig.brand} · {siteConfig.role}
                    </p>
                  </div>
                  {!preview && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-800 bg-surface px-2.5 py-1 text-[11px] font-medium text-zinc-300">
                      <MapPin className="h-3 w-3 text-orange-400" />
                      {siteConfig.location}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {!preview && (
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
            )}
          </div>

          {/* Narrative & Actions */}
          <div className={preview ? 'lg:col-span-8' : 'lg:col-span-7'}>
            <SectionHeading eyebrow={about.eyebrow} title={about.title} />

            <div className="-mt-4 space-y-4 text-base leading-relaxed text-zinc-300">
              <p className="text-base font-medium text-zinc-100 sm:text-lg">{about.lead}</p>
              {!preview && <p className="text-zinc-400">{about.body}</p>}
            </div>

            {preview ? (
              <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {about.highlights.map((item) => (
                  <TiltCard
                    key={item.label}
                    maxTilt={4}
                    className="rounded-xl border border-zinc-800/80 bg-surface/80 px-3.5 py-2.5"
                  >
                    <div className="relative z-10">
                      <p className="text-sm font-bold text-orange-400">{item.value}</p>
                      <p className="mt-0.5 text-[11px] text-zinc-400">{item.label}</p>
                    </div>
                  </TiltCard>
                ))}
              </div>
            ) : (
              <>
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

                <div className="mt-8">
                  <p className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
                    Daily Engineering Stack
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {about.stack.map((tech) => (
                      <span
                        key={tech}
                        className="chip-interactive rounded-lg border border-zinc-800 bg-surface px-3 py-1.5 text-xs font-medium text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </>
            )}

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
                <Link
                  to="/contact"
                  className="cta-lead inline-flex items-center gap-2 rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-brand/25 transition hover:bg-brand-bright"
                >
                  <span>Work With Me</span>
                  <ArrowUpRight className="cta-lead-arrow h-4 w-4" />
                </Link>
              )}

              <a
                href={siteConfig.cvUrl}
                download={siteConfig.cvFilename}
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-700/80 bg-surface px-4 py-2.5 text-sm font-semibold text-zinc-200 transition hover:border-brand/60 hover:text-white"
              >
                <Download className="h-4 w-4 text-brand" />
                <span>Download CV</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
