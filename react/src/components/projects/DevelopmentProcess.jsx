import { Compass, Layers, Rocket, Terminal } from 'lucide-react';
import { developmentProcessStages } from '../../data/projectsData';
import { SectionHeading } from '../common/SectionHeading';
import { Reveal } from '../common/Reveal';
import { TiltCard } from '../common/TiltCard';

const STAGE_ICONS = {
  '01': Compass,
  '02': Layers,
  '03': Terminal,
  '04': Rocket,
};

export function DevelopmentProcess() {
  return (
    <section
      id="development-process"
      className="border-b border-zinc-800/70 bg-canvas py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Development Process"
          title="From Concept to Creation."
          subtitle="A structured, repeatable workflow from initial problem discovery to production delivery."
        />

        <div className="relative">
          {/* Desktop horizontal connector */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-11 right-12 left-12 hidden h-px bg-gradient-to-r from-brand/20 via-brand/60 to-brand/20 lg:block"
          />

          <div className="relative grid gap-6 lg:grid-cols-4">
            {developmentProcessStages.map((stage, idx) => {
              const Icon = STAGE_ICONS[stage.step] || Compass;
              return (
                <Reveal key={stage.step} delay={idx * 75}>
                  <TiltCard maxTilt={4} className="h-full rounded-2xl border border-zinc-800/90 bg-surface p-6">
                    <div className="relative z-10 flex h-full flex-col">
                      <div className="flex items-center justify-between">
                        <div className="relative z-10 flex h-11 w-11 items-center justify-center rounded-xl border border-brand/40 bg-canvas text-brand">
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="text-xs font-extrabold tracking-widest text-brand">
                          {stage.step}
                        </span>
                      </div>

                      <h3 className="mt-5 text-lg font-bold text-white">{stage.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{stage.description}</p>
                    </div>
                  </TiltCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
