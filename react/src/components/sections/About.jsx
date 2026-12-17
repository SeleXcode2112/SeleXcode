import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, CheckCircle2, Code2, Download, MapPin, ShieldCheck, Zap } from 'lucide-react';
import profileImg from '../../assets/profile.png';
import { siteConfig } from '../../data/siteConfig';
import { SectionHeading } from '../common/SectionHeading';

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
      className="relative border-t border-zinc-800/60 bg-canvas-alt py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Portrait & Quick Trust Card */}
          <div className="lg:col-span-5">
            <div className="group relative overflow-hidden rounded-2xl border border-zinc-800/90 bg-surface shadow-2xl shadow-black/50 ring-1 ring-orange-500/15">
              <div className="aspect-[4/5] w-full overflow-hidden">
                <img
                  src={profileImg}
                  alt="SeleXcode founder and full-stack software engineer at studio desk"
                  className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.02]"
                />
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-canvas via-canvas/75 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <div className="flex items-center justify-between gap-3 rounded-xl border border-zinc-800/90 bg-canvas/85 px-4 py-3 backdrop-blur-md">
                  <div>
                    <p className="text-sm font-bold text-white">{siteConfig.ownerName}</p>
                    <p className="text-xs text-orange-400">
                      {siteConfig.brand} · {siteConfig.role}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-800 bg-surface px-2.5 py-1 text-[11px] font-medium text-zinc-300">
                    <MapPin className="h-3 w-3 text-orange-400" />
                    {siteConfig.location}
                  </span>
                </div>
              </div>
            </div>

            {/* Effort & Capability Strip */}
            <div className="mt-4 grid grid-cols-2 gap-3">
              {about.highlights.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-zinc-800/80 bg-surface/90 px-4 py-3.5 transition hover:border-orange-500/45 hover:bg-surface-hover"
                >
                  <p className="text-base font-bold text-orange-400">{item.value}</p>
                  <p className="mt-0.5 text-xs text-zinc-400">{item.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Narrative, Engineering Pillars & Stack */}
          <div className="lg:col-span-7">
            <SectionHeading eyebrow={about.eyebrow} title={about.title} />

            <div className="-mt-4 space-y-4 text-base leading-relaxed text-zinc-300">
              <p className="text-lg font-medium text-zinc-100">{about.lead}</p>
              <p className="text-zinc-400">{about.body}</p>
            </div>

            {/* Client Trust Pillars (full page only) */}
            {!preview && (
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {about.pillars.map((pillar) => {
                  const Icon = pillarIcons[pillar.icon] || Code2;
                  return (
                    <div
                      key={pillar.title}
                      className="rounded-xl border border-zinc-800/90 bg-surface/90 p-5 transition hover:border-orange-500/45 hover:bg-surface-hover"
                    >
                      <div className="inline-flex rounded-lg border border-orange-500/25 bg-orange-500/10 p-2 text-orange-400">
                        <Icon className="h-4 w-4" />
                      </div>
                      <h3 className="mt-3 text-sm font-semibold text-white">{pillar.title}</h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                        {pillar.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Core Stack Badges */}
            <div className="mt-8">
              <p className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
                Daily Engineering Stack
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {(preview ? about.stack.slice(0, 6) : about.stack).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-zinc-800 bg-surface px-3 py-1.5 text-xs font-medium text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
                {preview && about.stack.length > 6 && (
                  <Link
                    to="/about"
                    className="rounded-lg border border-brand/35 bg-brand/10 px-3 py-1.5 text-xs font-semibold text-orange-300 transition hover:border-brand"
                  >
                    + more on About
                  </Link>
                )}
              </div>
            </div>

            {/* Action Links */}
            <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-zinc-800/80 pt-6">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-orange-500/20 transition hover:bg-orange-400"
              >
                Work With Me
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                to="/projects"
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-700/80 px-5 py-2.5 text-sm font-semibold text-zinc-200 transition hover:border-orange-500/60 hover:text-white"
              >
                Explore Selected Work
              </Link>
              <a
                href={siteConfig.cvUrl}
                download={siteConfig.cvFilename}
                className="inline-flex items-center gap-2 rounded-lg border border-brand/40 bg-surface px-5 py-2.5 text-sm font-semibold text-orange-300 transition hover:border-brand hover:bg-surface-hover hover:text-white"
              >
                <Download className="h-4 w-4 text-brand" />
                <span>Download CV</span>
              </a>
              {pathname !== '/about' && (
                <Link
                  to="/about"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand transition hover:text-orange-400"
                >
                  <span>Read Full Story &amp; Approach</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
