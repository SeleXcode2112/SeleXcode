import { useEffect, useMemo, useState } from 'react';
import { FolderSearch, RotateCcw, Search } from 'lucide-react';
import { projectFilterCategories, projectsList } from '../../data/projectsData';
import { SectionHeading } from '../common/SectionHeading';
import { Loader } from '../common/Loader';
import { Reveal } from '../common/Reveal';
import { ProjectCard } from './ProjectCard';
import { projectService } from '../../services/projectService';
import { normalizeProjects } from '../../utils/portfolioNormalizers';
import { useDelayedLoading } from '../../hooks/useDelayedLoading';

export function ProjectsShowcase() {
  const initialCache = projectService.getCachedList();
  const [rawProjects, setRawProjects] = useState(() => initialCache || []);
  const [loading, setLoading] = useState(!initialCache);
  const showLoader = useDelayedLoading(loading, 1200);
  const [activeCategory, setActiveCategory] = useState('All Projects');
  const [query, setQuery] = useState('');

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

  const filterTabs = useMemo(() => {
    const extra = new Set();
    allProjects.forEach((p) => {
      (p.categories || []).forEach((c) => {
        if (c && !projectFilterCategories.includes(c)) extra.add(c);
      });
    });
    return [...projectFilterCategories, ...extra];
  }, [allProjects]);

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();

    return allProjects.filter((project) => {
      const matchesCategory =
        activeCategory === 'All Projects' ||
        (project.categories || []).includes(activeCategory) ||
        project.category === activeCategory;

      if (!matchesCategory) return false;
      if (!q) return true;

      const haystack = [
        project.title,
        project.summary,
        project.primaryCategory,
        ...(project.techStack || []),
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [allProjects, activeCategory, query]);

  function resetFilters() {
    setActiveCategory('All Projects');
    setQuery('');
  }

  return (
    <section
      id="projects-showcase"
      className="border-b border-zinc-800/70 bg-canvas py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end lg:gap-6">
          <SectionHeading
            eyebrow="Featured Projects"
            title="Selected concepts & builds"
            subtitle="Concept redesigns and original full-stack builds focused on structure, usability, and clean implementation."
          />

          <div className="relative mb-6 w-full lg:mb-10 lg:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects or tech..."
              aria-label="Search projects"
              className="w-full rounded-xl border border-zinc-800 bg-surface py-2.5 pr-4 pl-10 text-sm text-white placeholder:text-zinc-500 outline-none transition focus:border-brand"
            />
          </div>
        </div>

        {/* Category Filter Tabs (horizontally scrollable on small viewports) */}
        <div
          className="-mx-4 mb-8 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:mb-10 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {filterTabs.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(category)}
                className={`shrink-0 rounded-xl px-4 py-2 text-xs font-semibold transition ${
                  active
                    ? 'bg-brand text-white shadow-md shadow-brand/25'
                    : 'border border-zinc-800 bg-surface text-zinc-300 hover:border-brand/50 hover:text-white'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {loading && rawProjects.length === 0 ? (
          showLoader ? (
            <Loader size="sm" label="Connecting to projects..." />
          ) : (
            <div className="min-h-[260px]" aria-hidden="true" />
          )
        ) : filteredProjects.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-800 bg-surface/60 px-6 py-16 text-center">
            <div className="rounded-2xl border border-brand/30 bg-brand/10 p-4 text-brand">
              <FolderSearch className="h-7 w-7" />
            </div>
            <h3 className="mt-4 text-lg font-bold text-white">No matching projects found</h3>
            <p className="mt-2 max-w-md text-sm text-muted">
              Try switching to another category or clearing your search query to view all showcased
              concepts and applications.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand px-4 py-2 text-xs font-semibold text-white transition hover:bg-brand-bright"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset Filters</span>
            </button>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {filteredProjects.map((project, idx) => {
              const isFeaturedLayout =
                activeCategory === 'All Projects' && !query.trim() && project.featured;

              return (
                <Reveal
                  key={`${activeCategory}-${project._id}`}
                  delay={idx * 55}
                  className={isFeaturedLayout ? 'md:col-span-2' : ''}
                >
                  <ProjectCard
                    project={project}
                    variant={isFeaturedLayout ? 'featured' : 'standard'}
                  />
                </Reveal>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
