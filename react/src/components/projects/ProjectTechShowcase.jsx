import { projectTechStackGroups } from '../../data/projectsData';
import { SectionHeading } from '../common/SectionHeading';
import { Reveal } from '../common/Reveal';
import { TechIcon } from '../common/TechBrandIcons';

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

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projectTechStackGroups.map((group, idx) => (
            <Reveal key={group.group} delay={idx * 60}>
              <div className="h-full rounded-2xl border border-zinc-800/90 bg-surface p-6 transition hover:border-brand/45">
                <h3 className="text-sm font-bold uppercase tracking-widest text-brand">
                  {group.group}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-canvas px-3 py-1.5 text-xs font-medium text-zinc-200 transition hover:border-brand/50 hover:text-white"
                    >
                      <TechIcon name={tech} className="h-3.5 w-3.5 text-brand" />
                      <span>{tech}</span>
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
