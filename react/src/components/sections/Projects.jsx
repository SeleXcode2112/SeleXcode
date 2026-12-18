import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SectionHeading } from '../common/SectionHeading';
import { Loader } from '../common/Loader';
import { projectsList } from '../../data/projectsData';
import { ProjectCard } from '../projects/ProjectCard';
import { projectService } from '../../services/projectService';
import { normalizeProjects } from '../../utils/portfolioNormalizers';
import { useDelayedLoading } from '../../hooks/useDelayedLoading';

export function Projects({ preview = false }) {
  const initialCache = projectService.getCachedList();
  const [rawProjects, setRawProjects] = useState(() => initialCache || []);
  const [loading, setLoading] = useState(!initialCache);
  const showLoader = useDelayedLoading(loading, 1200);

  useEffect(() => {
    let active = true;
    projectService
      .list()
      .then((res) => {
        if (!active) return;
        const incoming = res?.data;
        setRawProjects(Array.isArray(incoming) && incoming.length > 0 ? incoming : projectsList);
      })
      .catch(() => {
        if (!active) return;
        setRawProjects((prev) => (prev.length > 0 ? prev : projectsList));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const allProjects = useMemo(() => normalizeProjects(rawProjects), [rawProjects]);

  const featured = useMemo(() => {
    const marked = allProjects.filter((project) => project.featured);
    return marked.length > 0 ? marked : allProjects;
  }, [allProjects]);

  const displayed = preview ? featured.slice(0, 2) : featured;
  const projectCount = allProjects.length || projectsList.length;

  return (
    <section
      id="projects"
      className={`border-t border-zinc-800/60 bg-canvas-alt ${
        preview ? 'py-16 sm:py-20' : 'py-24 sm:py-28'
      }`}
    >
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
            className="cta-lead mb-8 inline-flex items-center gap-2 self-start rounded-xl bg-brand px-5 py-2.5 text-xs font-semibold text-white shadow-lg shadow-brand/30 transition hover:bg-brand-bright sm:mb-10 sm:self-auto"
          >
            <span>Explore All Projects ({projectCount})</span>
            <ArrowRight className="cta-lead-arrow h-3.5 w-3.5" />
          </Link>
        </div>

        {loading && rawProjects.length === 0 ? (
          showLoader ? (
            <Loader size="sm" label="Connecting to projects..." />
          ) : (
            <div className="min-h-[240px]" aria-hidden="true" />
          )
        ) : (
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
        )}
      </div>
    </section>
  );
}
