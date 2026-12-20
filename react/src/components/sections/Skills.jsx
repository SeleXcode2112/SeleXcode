import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Database, Layers, Layout, Palette, Server, Terminal } from 'lucide-react';
import { SectionHeading } from '../common/SectionHeading';
import { TiltCard } from '../common/TiltCard';
import { MatrixGrid } from '../common/MatrixGrid';
import { fallbackSkills } from '../../data/portfolioFallback';
import { useFetch } from '../../hooks/useFetch';
import { skillService } from '../../services/portfolioService';

const CATEGORY_ORDER = ['Frontend', 'Backend', 'Database', 'UI/UX', 'DevOps & Tools', 'Other'];

const CATEGORY_META = {
  Frontend: {
    icon: Layout,
    description: 'Accessible interfaces, responsive layouts, and interactive client apps.',
  },
  Backend: {
    icon: Server,
    description: 'RESTful services, server logic, authentication, and third-party APIs.',
  },
  Database: {
    icon: Database,
    description: 'Relational and document schema design, indexing, and query tuning.',
  },
  'UI/UX': {
    icon: Palette,
    description: 'Intuitive interfaces, responsive wireframes, and cohesive design systems.',
  },
  'DevOps & Tools': {
    icon: Terminal,
    description: 'Containers, automated CI/CD, Linux servers, Nginx, and monitoring.',
  },
  Other: {
    icon: Layers,
    description: 'Additional engineering workflows and supporting tools.',
  },
};

function CategoryHeader({ category, meta, action, compact = false }) {
  const Icon = meta.icon;
  return (
    <div className="flex flex-wrap items-start justify-between gap-4">
      <div className="flex items-start gap-3">
        <div className="rounded-xl border border-orange-500/25 bg-orange-500/10 p-2 text-orange-400">
          <Icon className="h-5 w-5" />
        </div>
        <div>
          <h3 className="text-base font-bold text-white sm:text-lg">{category}</h3>
          {!compact && (
            <p className="mt-1 text-xs leading-relaxed text-zinc-400">{meta.description}</p>
          )}
        </div>
      </div>
      {action}
    </div>
  );
}

function SkillBadge({ skill, detailed = false }) {
  return (
    <div
      className={`group card-interactive flex h-full w-full min-w-0 max-w-full items-center justify-center gap-2 rounded-xl border border-zinc-800/90 bg-canvas/85 text-center ${
        detailed ? 'px-3 py-3' : 'px-2.5 py-2.5'
      }`}
    >
      <span
        aria-hidden="true"
        className="h-1.5 w-1.5 shrink-0 rounded-full bg-orange-400/80 transition group-hover:bg-orange-400"
      />
      <span className="min-w-0 break-words text-xs font-medium leading-snug text-zinc-100 group-hover:text-white sm:text-sm">
        {skill.name}
      </span>
    </div>
  );
}

export function Skills({ preview = false }) {
  const { data: skills } = useFetch(skillService.list, fallbackSkills);
  const [selectedCategory, setSelectedCategory] = useState('All');

  const grouped = useMemo(() => {
    const sorted = [...skills].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
    const map = new Map();

    for (const skill of sorted) {
      const cat = CATEGORY_META[skill.category] ? skill.category : 'Other';
      if (!map.has(cat)) map.set(cat, []);
      map.get(cat).push(skill);
    }

    return CATEGORY_ORDER.filter((cat) => map.has(cat)).map((cat) => ({
      category: cat,
      items: map.get(cat),
      meta: CATEGORY_META[cat],
    }));
  }, [skills]);

  const filterTabs = useMemo(
    () => [
      { key: 'All', label: 'All' },
      ...grouped.map((g) => ({ key: g.category, label: g.category })),
    ],
    [grouped]
  );

  const isSingleView = selectedCategory !== 'All';
  const visibleGroups = isSingleView
    ? grouped.filter((g) => g.category === selectedCategory)
    : grouped;

  return (
    <section
      id="skills"
      className={`border-t border-zinc-800/60 bg-canvas ${
        preview ? 'py-12 sm:py-16' : 'py-24 sm:py-28'
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Technical Stack"
            title="Full-stack & DevOps capabilities"
            subtitle={
              preview
                ? 'Core technologies across frontend, backend, databases, and deployment—explore the full ecosystem on the Skills page.'
                : 'From pixel-clean browser interfaces and multi-database APIs to Linux servers, CI/CD pipelines, and production monitoring.'
            }
          />

          {!preview && (
            <div
              className="-mx-4 mb-6 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0 lg:mb-10"
              role="tablist"
              aria-label="Filter skills by category"
            >
              {filterTabs.map((tab) => {
                const active = selectedCategory === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(tab.key)}
                    className={`inline-flex shrink-0 items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                      active
                        ? 'bg-orange-500 text-white shadow-md shadow-orange-500/20'
                        : 'border border-zinc-800 bg-surface text-zinc-300 hover:border-orange-500/50 hover:text-white'
                    }`}
                  >
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {preview ? (
          <div className="grid gap-4 md:grid-cols-2">
            {grouped.map(({ category, items, meta }, idx) => {
              const Icon = meta.icon;
              const isLastOdd = grouped.length % 2 === 1 && idx === grouped.length - 1;
              return (
                <TiltCard
                  key={category}
                  maxTilt={4}
                  className={`rounded-2xl border border-zinc-800/90 bg-surface p-5 sm:p-6 ${
                    isLastOdd ? 'md:col-span-2' : ''
                  }`}
                >
                  <Link
                    to="/skills"
                    className="relative z-10 flex h-full items-start justify-between gap-4"
                  >
                    <div className="flex items-start gap-3">
                      <div className="rounded-xl border border-orange-500/25 bg-orange-500/10 p-2 text-orange-400">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-white">{category}</h3>
                        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-zinc-400">
                          {meta.description}
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 rounded-full border border-zinc-800 bg-canvas px-2.5 py-1 text-[11px] font-semibold text-orange-300">
                      {items.length} skills
                    </span>
                  </Link>
                </TiltCard>
              );
            })}
          </div>
        ) : (
        <div className="space-y-4">
          {visibleGroups.map(({ category, items, meta }) => (
            <TiltCard
              key={category}
              maxTilt={3.5}
              className={`rounded-2xl border border-zinc-800/90 bg-surface/90 ${
                isSingleView ? 'p-6 sm:p-8' : 'p-5 sm:p-6'
              }`}
            >
              <div className="relative z-10 flex flex-col gap-5 lg:flex-row lg:items-center lg:gap-8">
                <div className="lg:w-72 lg:shrink-0">
                  <CategoryHeader
                    category={category}
                    meta={meta}
                    action={
                      isSingleView ? (
                        <button
                          type="button"
                          onClick={() => setSelectedCategory('All')}
                          className="text-xs font-semibold text-orange-400 hover:underline"
                        >
                          View all →
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setSelectedCategory(category)}
                          aria-label={`Filter ${category} skills`}
                          className="shrink-0 rounded-lg border border-zinc-800 bg-canvas p-1.5 text-zinc-400 transition hover:border-orange-500/50 hover:text-orange-400"
                        >
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      )
                    }
                  />
                </div>

                <MatrixGrid
                  items={items}
                  variant="wide"
                  className="flex-1 border-t border-zinc-800/80 pt-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8"
                  renderItem={(entry) => (
                    <SkillBadge
                      key={entry._id || entry.name}
                      skill={entry}
                      detailed={isSingleView}
                    />
                  )}
                />
              </div>
            </TiltCard>
          ))}
        </div>
        )}

        <div className="mt-10 flex justify-center">
          <Link
            to="/skills"
            className="cta-lead inline-flex items-center gap-2 rounded-xl bg-brand px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand/30 transition hover:bg-brand-bright"
          >
            <span>Explore Full Skills &amp; Ecosystem Page</span>
            <ArrowRight className="cta-lead-arrow h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
