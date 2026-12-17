import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Briefcase,
  CheckCircle2,
  Download,
  GraduationCap,
  MapPin,
} from 'lucide-react';
import { SectionHeading } from '../common/SectionHeading';
import { Reveal } from '../common/Reveal';
import { TiltCard } from '../common/TiltCard';
import { fallbackExperience } from '../../data/portfolioFallback';
import { siteConfig } from '../../data/siteConfig';
import { useFetch } from '../../hooks/useFetch';
import { experienceService } from '../../services/portfolioService';

const TYPE_META = {
  work: {
    label: 'Experience',
    icon: Briefcase,
  },
  education: {
    label: 'Education',
    icon: GraduationCap,
  },
  certification: {
    label: 'Certification',
    icon: Award,
  },
};

const FILTER_TABS = [
  { key: 'all', label: 'All Milestones' },
  { key: 'education', label: 'Education & Training' },
  { key: 'work', label: 'Project Experience' },
  { key: 'certification', label: 'Certifications' },
];

export function Experience({ preview = false }) {
  const { data: items } = useFetch(experienceService.list, fallbackExperience);
  const [activeFilter, setActiveFilter] = useState('all');

  const sortedItems = useMemo(
    () => [...items].sort((a, b) => (a.order ?? 0) - (b.order ?? 0)),
    [items]
  );

  const visibleItems = useMemo(() => {
    if (preview) return sortedItems.slice(0, 3);
    if (activeFilter === 'all') return sortedItems;
    return sortedItems.filter((item) => item.type === activeFilter);
  }, [sortedItems, activeFilter, preview]);

  return (
    <section
      id="experience"
      className={`border-t border-zinc-800/70 bg-canvas ${
        preview ? 'py-16 sm:py-20' : 'py-24 sm:py-28'
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Background & Credentials"
            title="Experience, Education & Certifications"
            subtitle={
              preview
                ? 'Computer Science at University of Gondar, Evangadi Tech training, and full-stack software builds.'
                : 'Academic Computer Science foundations at the University of Gondar paired with intensive full-stack training at Evangadi Tech and real-world builds.'
            }
          />

          {!preview && (
            <div
              className="mb-10 flex flex-wrap gap-2"
              role="tablist"
              aria-label="Filter timeline milestones"
            >
              {FILTER_TABS.map((tab) => {
                const active = activeFilter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveFilter(tab.key)}
                    className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                      active
                        ? 'bg-brand text-white shadow-md shadow-brand/25'
                        : 'border border-zinc-800 bg-surface text-zinc-300 hover:border-brand/50 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {preview ? (
          <>
            <div className="grid gap-5 md:grid-cols-3">
              {visibleItems.map((item, idx) => {
                const meta = TYPE_META[item.type] || TYPE_META.work;
                const Icon = meta.icon;
                return (
                  <TiltCard
                    key={item._id || `${item.role}-${idx}`}
                    maxTilt={4}
                    className="flex flex-col justify-between rounded-2xl border border-zinc-800/90 bg-surface p-5"
                  >
                    <div className="relative z-10 flex h-full flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-brand/30 bg-brand/10 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-orange-300">
                            <Icon className="h-3 w-3" />
                            {meta.label}
                          </span>
                          <span className="text-xs text-zinc-400">{item.period}</span>
                        </div>
                        <h3 className="mt-3 text-base font-bold text-white">{item.role}</h3>
                        <p className="mt-1 text-xs font-semibold text-brand">{item.organization}</p>
                      </div>
                      <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-muted">
                        {item.description}
                      </p>
                    </div>
                  </TiltCard>
                );
              })}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/experience"
                className="cta-lead inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-brand/25 transition hover:bg-brand-bright"
              >
                <span>Explore Full Timeline &amp; Certificate</span>
                <ArrowRight className="cta-lead-arrow h-4 w-4" />
              </Link>
              <a
                href={siteConfig.cvUrl}
                download={siteConfig.cvFilename}
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-800 bg-surface px-4 py-2.5 text-sm font-semibold text-zinc-200 transition hover:border-brand/60 hover:text-white"
              >
                <Download className="h-4 w-4 text-brand" />
                <span>Download CV</span>
              </a>
            </div>
          </>
        ) : (
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="relative space-y-6 lg:col-span-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-3 bottom-3 left-5 hidden w-px bg-gradient-to-b from-brand/60 via-zinc-800 to-transparent sm:block"
              />

              {visibleItems.map((item, idx) => {
                const meta = TYPE_META[item.type] || TYPE_META.work;
                const Icon = meta.icon;

                return (
                  <Reveal key={item._id || `${item.role}-${idx}`} delay={idx * 65}>
                    <div className="relative sm:pl-14">
                      <div
                        aria-hidden="true"
                        className="absolute top-6 left-0 hidden h-10 w-10 items-center justify-center rounded-xl border border-brand/40 bg-surface text-brand shadow-md shadow-black/40 sm:flex"
                      >
                        <Icon className="h-4 w-4" />
                      </div>

                      <TiltCard
                        maxTilt={4}
                        className="rounded-2xl border border-zinc-800/90 bg-surface p-6"
                      >
                        <div className="relative z-10">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-brand/30 bg-brand/10 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-orange-300">
                              <Icon className="h-3 w-3 sm:hidden" />
                              {meta.label}
                            </span>
                            <span className="rounded-lg border border-zinc-800 bg-canvas px-2.5 py-1 text-xs font-medium text-zinc-300">
                              {item.period}
                            </span>
                          </div>

                          <h3 className="mt-3 text-lg font-bold text-white sm:text-xl">
                            {item.role}
                          </h3>

                          <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                            <span className="font-semibold text-brand">{item.organization}</span>
                            {item.location && (
                              <span className="inline-flex items-center gap-1 text-xs text-muted">
                                <MapPin className="h-3.5 w-3.5 text-zinc-500" />
                                {item.location}
                              </span>
                            )}
                          </div>

                          {item.description && (
                            <p className="mt-3 text-sm leading-relaxed text-muted">
                              {item.description}
                            </p>
                          )}

                          {item.highlights?.length > 0 && (
                            <ul className="mt-4 space-y-2 border-t border-zinc-800/80 pt-4">
                              {item.highlights.map((point) => (
                                <li
                                  key={point}
                                  className="flex items-start gap-2.5 text-xs leading-relaxed text-zinc-300 sm:text-sm"
                                >
                                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand" />
                                  <span>{point}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      </TiltCard>
                    </div>
                  </Reveal>
                );
              })}
            </div>

            <aside className="space-y-6 lg:col-span-4">
              <Reveal delay={100}>
                <TiltCard maxTilt={4} className="rounded-2xl border border-brand/30 bg-surface p-6">
                  <div className="relative z-10">
                    <div className="inline-flex rounded-xl border border-brand/30 bg-brand/10 p-3 text-brand">
                      <Award className="h-5 w-5" />
                    </div>
                    <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-brand">
                      Verified Credential
                    </p>
                    <h3 className="mt-1 text-lg font-bold text-white">Evangadi Certificate</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      AI-Powered Full-Stack Web App Development (6-Month Program) — completed hands-on
                      training across React, Node.js, REST APIs, and database architecture.
                    </p>
                  </div>
                </TiltCard>
              </Reveal>

              <Reveal delay={160}>
                <TiltCard maxTilt={4} className="rounded-2xl border border-zinc-800/90 bg-surface p-6">
                  <div className="relative z-10">
                    <div className="inline-flex rounded-xl border border-brand/30 bg-brand/10 p-3 text-brand">
                      <GraduationCap className="h-5 w-5" />
                    </div>
                    <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-brand">
                      Academic Foundation
                    </p>
                    <h3 className="mt-1 text-lg font-bold text-white">University of Gondar</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      Computer Science (3rd Year) — combining university-level algorithms, data
                      structures, and database theory with modern web engineering.
                    </p>

                    <div className="mt-6 border-t border-zinc-800/80 pt-5">
                      <a
                        href={siteConfig.cvUrl}
                        download={siteConfig.cvFilename}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-brand/25 transition hover:bg-brand-bright"
                      >
                        <Download className="h-4 w-4" />
                        <span>Download CV (PDF)</span>
                      </a>
                    </div>
                  </div>
                </TiltCard>
              </Reveal>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}
