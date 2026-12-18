import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Reveal } from '../common/Reveal';
import { TiltCard } from '../common/TiltCard';

export function ServicesClosingCta() {
  const { isAdmin } = useAuth();
  if (isAdmin) return null;

  return (
    <section id="services-cta" className="bg-canvas-alt py-24 sm:py-28">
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
            <div className="relative z-10 mx-auto max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand">
                Collaborate With SeleXcode
              </p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
                Have a Project in Mind?
              </h2>
              <p className="mt-4 text-base text-muted sm:text-lg">
                Let&apos;s collaborate and turn your ideas into meaningful digital experiences.
              </p>

              <div className="mt-8 flex justify-center">
                <Link
                  to="/contact"
                  className="cta-lead inline-flex items-center gap-2 rounded-xl bg-brand px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand/25 transition hover:bg-brand-bright"
                >
                  <span>Start a Project</span>
                  <ArrowRight className="cta-lead-arrow h-4 w-4" />
                </Link>
              </div>
            </div>
          </TiltCard>
        </Reveal>
      </div>
    </section>
  );
}
