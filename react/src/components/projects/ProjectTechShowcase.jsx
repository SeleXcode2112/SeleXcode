import { projectTechStackGroups } from '../../data/projectsData';
import { SectionHeading } from '../common/SectionHeading';
import { Reveal } from '../common/Reveal';
import { TiltCard } from '../common/TiltCard';
import { TechIcon } from '../common/TechBrandIcons';
import { getMatrixItemSpan, MATRIX_GRID_CLASS } from '../../utils/matrixLayout';

export function ProjectTechShowcase() {
  return (
    <section
      id="projects-tech-stack"
      className="border-b border-zinc-800/70 bg-canvas-alt py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Technology Stack"
          title="Built with dependable tools"
          subtitle="Technologies used across the showcased web concepts, full-stack applications, and deployment workflows."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {projectTechStackGroups.map((group, idx) => {
            const total = projectTechStackGroups.length;
            const isLastOdd = total % 2 === 1 && idx === total - 1;

            return (
              <Reveal
                key={group.group}
                delay={idx * 60}
                className={isLastOdd ? 'h-full md:col-span-2' : 'h-full'}
              >
                <TiltCard
                  maxTilt={4}
                  className="h-full min-h-[200px] rounded-2xl border border-zinc-800/90 bg-surface p-7 sm:p-8"
                >
                  <div
                    className={`relative z-10 flex h-full ${
                      isLastOdd
                        ? 'flex-col justify-center gap-5 md:flex-row md:items-center md:gap-8'
                        : 'flex-col justify-between gap-5'
                    }`}
                  >
                    <h3
                      className={`text-sm font-bold uppercase tracking-widest text-brand ${
                        isLastOdd ? 'md:w-36 md:shrink-0' : ''
                      }`}
                    >
                      {group.group}
                    </h3>
                    <div
                      className={`${
                        isLastOdd
                          ? `${MATRIX_GRID_CLASS.medium} flex-1 border-t border-zinc-800/80 pt-5 md:border-t-0 md:border-l md:pt-0 md:pl-8`
                          : MATRIX_GRID_CLASS.compact
                      }`}
                    >
                      {group.items.map((tech, techIdx) => (
                        <span
                          key={tech}
                          className={`chip-interactive inline-flex h-full w-full items-center justify-center gap-1.5 rounded-lg border border-zinc-800 bg-canvas px-2.5 py-2 text-center text-xs font-medium leading-snug text-zinc-200 ${getMatrixItemSpan(
                            techIdx,
                            group.items.length,
                            isLastOdd ? 'medium' : 'compact'
                          )}`}
                        >
                          <TechIcon name={tech} className="h-3.5 w-3.5 shrink-0 text-brand" />
                          <span>{tech}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
