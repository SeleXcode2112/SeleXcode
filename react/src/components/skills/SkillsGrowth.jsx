import { Code2, Compass, Workflow } from 'lucide-react';
import { growthHighlights } from '../../data/skillsPageData';
import { SectionHeading } from '../common/SectionHeading';
import { Reveal } from '../common/Reveal';
import { TiltCard } from '../common/TiltCard';

const GROWTH_ICONS = {
  code: Code2,
  compass: Compass,
  workflow: Workflow,
};

export function SkillsGrowth() {
  return (
    <section
      id="skills-development"
      className="border-b border-zinc-800/70 bg-canvas-alt py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Skills Development"
              title="Always Learning. Always Improving."
            />
            <div className="-mt-4 space-y-4 text-sm leading-relaxed text-muted sm:text-base">
              <p className="text-zinc-200">
                In software engineering, yesterday&apos;s best practices evolve quickly. Treating
                every build as an opportunity to refine structure, readability, and deployment
                discipline keeps the craft sharp.
              </p>
              <p>
                Rather than chasing every passing trend, I focus on strengthening core
                fundamentals—clean JavaScript and backend logic, solid SQL/NoSQL modeling, and
                repeatable DevOps workflows that hold up in production.
              </p>
            </div>
          </div>

          <div className="space-y-4 lg:col-span-7">
            {growthHighlights.map((item, idx) => {
              const Icon = GROWTH_ICONS[item.icon] || Code2;
              return (
                <Reveal key={item.title} delay={idx * 80}>
                  <TiltCard maxTilt={4} className="rounded-2xl border border-zinc-800/90 bg-surface p-6">
                    <article className="relative z-10 flex flex-col gap-4 sm:flex-row sm:items-start">
                      <div className="inline-flex shrink-0 self-start rounded-xl border border-brand/30 bg-brand/10 p-3 text-brand transition group-hover:scale-105">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand">
                          {item.tag}
                        </span>
                        <h3 className="mt-1 text-lg font-bold text-white">{item.title}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted">
                          {item.description}
                        </p>
                      </div>
                    </article>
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
