import { ClipboardList, Code2, Compass, Rocket } from 'lucide-react';
import { serviceWorkProcess } from '../../data/servicesData';
import { SectionHeading } from '../common/SectionHeading';
import { Reveal } from '../common/Reveal';
import { TiltCard } from '../common/TiltCard';

const PROCESS_ICONS = {
  '01': Compass,
  '02': ClipboardList,
  '03': Code2,
  '04': Rocket,
};

export function ServicesProcess() {
  return (
    <section
      id="work-process"
      className="border-b border-zinc-800/70 bg-canvas py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Work Process"
          title="How we bring projects to life"
          subtitle="A clear four-step workflow designed to keep expectations aligned from kickoff to deployment."
        />

        <div className="relative">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-11 right-12 left-12 hidden h-px bg-gradient-to-r from-brand/20 via-brand/60 to-brand/20 lg:block"
          />

          <div className="relative grid gap-6 lg:grid-cols-4">
            {serviceWorkProcess.map((item, idx) => {
              const Icon = PROCESS_ICONS[item.step] || Compass;
              return (
                <Reveal key={item.step} delay={idx * 75}>
                  <TiltCard maxTilt={4} className="h-full rounded-2xl border border-zinc-800/90 bg-surface p-6">
                    <div className="relative z-10 flex h-full flex-col">
                      <div className="flex items-center justify-between">
                        <div className="relative z-10 flex h-11 w-11 items-center justify-center rounded-xl border border-brand/40 bg-canvas text-brand">
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="text-xs font-extrabold tracking-widest text-brand">
                          {item.step}
                        </span>
                      </div>

                      <h3 className="mt-5 text-lg font-bold text-white">{item.title}</h3>
                      <p className="mt-1 text-sm font-medium text-zinc-200">{item.description}</p>
                      <p className="mt-2 text-xs leading-relaxed text-muted">{item.detail}</p>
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
