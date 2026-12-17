import { useMemo, useState } from 'react';
import { Database, Layers, Layout, Server, Terminal } from 'lucide-react';
import { SectionHeading } from '../common/SectionHeading';
import { fallbackSkills } from '../../data/portfolioFallback';
import { useFetch } from '../../hooks/useFetch';
import { skillService } from '../../services/portfolioService';

const CATEGORY_ORDER = ['Frontend', 'Backend', 'Database', 'DevOps & Tools', 'Other'];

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
  'DevOps & Tools': {
    icon: Terminal,
    description: 'Containers, automated CI/CD, Linux servers, Nginx, and monitoring.',
  },
  Other: {
    icon: Layers,
    description: 'Additional engineering workflows and supporting tools.',
  },
};

function CategoryHeader({ category, meta, action }) {
  const Icon = meta.icon;
  return (
    <div className="flex flex-wrap items-start justify-between gap-4">
      <div className="flex items-start gap-3.5">
        <div className="rounded-xl border border-orange-500/25 bg-orange-500/10 p-2.5 text-orange-400">
          <Icon className="h-5 w-5" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-white">{category}</h3>
          <p className="mt-1 text-xs leading-relaxed text-zinc-400">{meta.description}</p>
        </div>
      </div>
      {action}
    </div>
  );
}

function SkillBadge({ skill, detailed = false }) {
  const level = Math.min(100, Math.max(0, Number(skill.level ?? 80)));

  return (
    <div
      className={`group rounded-xl border border-zinc-800/90 bg-canvas/85 transition hover:border-orange-500/45 hover:bg-surface-hover ${
        detailed ? 'p-4' : 'px-3.5 py-2.5'
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm font-medium text-zinc-100 group-hover:text-white">
          {skill.name}
        </span>
        {detailed && (
          <span className="text-xs font-semibold text-orange-400">{level}%</span>
        )}
      </div>
      <div
        className={`overflow-hidden rounded-full bg-zinc-800/90 ${
          detailed ? 'mt-3 h-1.5' : 'mt-2 h-1'
        }`}
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-orange-500 to-amber-400 transition-all duration-500"
          style={{ width: `${level}%` }}
        />
      </div>
    </div>
  );
}

export function Skills() {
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
      { key: 'All', label: 'All', count: skills.length },
      ...grouped.map((g) => ({ key: g.category, label: g.category, count: g.items.length })),
    ],
    [grouped, skills.length]
  );

  const isSingleView = selectedCategory !== 'All';
  const visibleGroups = isSingleView
    ? grouped.filter((g) => g.category === selectedCategory)
    : grouped;

  return (
    <section
      id="skills"
      className="border-t border-zinc-800/60 bg-canvas py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Technical Stack"
            title="Full-stack & DevOps capabilities"
            subtitle="From pixel-clean browser interfaces and multi-database APIs to Linux servers, CI/CD pipelines, and production monitoring."
          />

          <div
            className="mb-10 flex flex-wrap gap-2"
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
                  className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                    active
                      ? 'bg-orange-500 text-white shadow-md shadow-orange-500/20'
                      : 'border border-zinc-800 bg-surface text-zinc-300 hover:border-orange-500/50 hover:text-white'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`rounded-md px-1.5 py-0.5 text-[11px] ${
                      active ? 'bg-black/20 text-white' : 'bg-zinc-800 text-zinc-400'
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className={isSingleView ? 'space-y-6' : 'grid gap-6 md:grid-cols-2'}>
          {visibleGroups.map(({ category, items, meta }) => (
            <div
              key={category}
              className={`flex flex-col rounded-2xl border border-zinc-800/90 bg-surface/90 transition hover:border-orange-500/40 ${
                isSingleView ? 'p-6 sm:p-8' : 'p-6'
              }`}
            >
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
                      View all categories →
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setSelectedCategory(category)}
                      className="shrink-0 rounded-lg border border-zinc-800 bg-canvas px-2.5 py-1 text-xs font-medium text-zinc-400 transition hover:border-orange-500/50 hover:text-orange-400"
                    >
                      {items.length} skills
                    </button>
                  )
                }
              />

              <div
                className={
                  isSingleView
                    ? 'mt-6 grid gap-3 border-t border-zinc-800/80 pt-6 sm:grid-cols-2 lg:grid-cols-3'
                    : 'mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-3'
                }
              >
                {items.map((skill) => (
                  <SkillBadge
                    key={skill._id || skill.name}
                    skill={skill}
                    detailed={isSingleView}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
