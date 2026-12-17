import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SectionHeading } from '../common/SectionHeading';
import { projectsList } from '../../data/projectsData';
import { ProjectCard } from '../projects/ProjectCard';

export function Projects({ preview = false }) {
  const featured = projectsList.filter((project) => project.featured);
  const displayed = preview ? featured.slice(0, 2) : featured;

  return (
    <section id="projects" className="border-t border-zinc-800/60 bg-canvas-alt py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Projects"
            title="Selected Work"
            subtitle={
              preview
                ? 'Highlights from my full-stack builds—visit the Projects page for filters, tech stacks, and interactive case studies.'
                : 'A selection of UI concept redesigns and original full-stack builds.'
            }
          />
          <Link
            to="/projects"
            className="cta-lead mb-10 inline-flex items-center gap-2 self-start rounded-xl border border-zinc-800 bg-surface px-4 py-2.5 text-xs font-semibold text-zinc-100 transition hover:border-brand/60 hover:text-brand sm:self-auto"
          >
            <span>Explore All Projects ({projectsList.length})</span>
            <ArrowRight className="cta-lead-arrow h-3.5 w-3.5 text-brand" />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {displayed.map((project, idx) => {
            const isFeaturedWide = !preview && idx === 0;
            return (
              <div key={project._id} className={isFeaturedWide ? 'md:col-span-2' : ''}>
                <ProjectCard
                  project={project}
                  variant={isFeaturedWide ? 'featured' : 'standard'}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
