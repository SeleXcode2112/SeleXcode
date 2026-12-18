import { Link } from 'react-router-dom';
import { ArrowRight, FolderKanban } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { closingCtaData } from '../../data/skillsPageData';
import { Reveal } from '../common/Reveal';
import { TiltCard } from '../common/TiltCard';

export function SkillsClosingCta() {
  const { isAdmin } = useAuth();
  return (
    <section id="skills-cta" className="bg-canvas py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <TiltCard
            maxTilt={2.5}
            className="relative overflow-hidden rounded-3xl border border-brand/30 bg-surface p-8 text-center sm:p-14"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-28 left-1/2 h-64 w-96 -translate-x-1/2 rounded-full bg-brand/20 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-28 right-12 h-56 w-72 rounded-full bg-orange-500/10 blur-3xl"
            />

            <div className="relative z-10 mx-auto max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand">
                Ready to Collaborate
              </p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
                {closingCtaData.heading}
              </h2>
              <p className="mt-4 text-base text-muted sm:text-lg">
                {closingCtaData.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                {!isAdmin && (
                  <Link
                    to={closingCtaData.primaryTo}
                    className="cta-lead inline-flex items-center gap-2 rounded-xl bg-brand px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand/25 transition hover:bg-brand-bright"
                  >
                    <span>{closingCtaData.primaryLabel}</span>
                    <ArrowRight className="cta-lead-arrow h-4 w-4" />
                  </Link>
                )}
                <Link
                  to={closingCtaData.secondaryTo}
                  className="inline-flex items-center gap-2 rounded-xl border border-zinc-700/80 bg-canvas-alt px-6 py-3.5 text-sm font-semibold text-zinc-100 transition hover:-translate-y-0.5 hover:border-brand/60 hover:text-white"
                >
                  <FolderKanban className="h-4 w-4 text-brand" />
                  <span>{closingCtaData.secondaryLabel}</span>
                </Link>
              </div>
            </div>
          </TiltCard>
        </Reveal>
      </div>
    </section>
  );
}
