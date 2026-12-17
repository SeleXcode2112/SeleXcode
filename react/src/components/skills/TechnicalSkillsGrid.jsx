import { useMemo, useState } from 'react';
import { Database, Layout, Palette, Server, Terminal } from 'lucide-react';
import { SectionHeading } from '../common/SectionHeading';
import { Reveal } from '../common/Reveal';
import { TiltCard } from '../common/TiltCard';
import { TechIcon } from '../common/TechBrandIcons';
import { useFetch } from '../../hooks/useFetch';
import { skillService } from '../../services/portfolioService';
import { buildTechnicalSkillCategories } from '../../utils/portfolioNormalizers';

const EMPTY_DB_SKILLS = [];

const CATEGORY_ICON_MAP = {
  layout: Layout,
  server: Server,
  database: Database,
  palette: Palette,
  terminal: Terminal,
};

export function TechnicalSkillsGrid() {
  const { data: dbSkills } = useFetch(skillService.list, EMPTY_DB_SKILLS, { allowEmpty: true });
  const categories = useMemo(() => buildTechnicalSkillCategories(dbSkills), [dbSkills]);
  const [activeKey, setActiveKey] = useState('All');

  const filterKeys = useMemo(
    () => ['All', ...categories.map((cat) => cat.key)],
    [categories]
  );
  const visibleCategories =
    activeKey === 'All'
      ? categories
      : categories.filter((cat) => cat.key === activeKey);

  return (
    <section
      id="technical-skills"
      className="border-b border-zinc-800/70 bg-canvas py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Technical Skills"
            title="Core engineering & design capabilities"
            subtitle="Structured across frontend interfaces, backend APIs, databases, UI/UX craft, and cloud delivery workflows."
          />

          <div
            className="mb-10 flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter technical skill domains"
          >
            {filterKeys.map((key) => {
              const selected = activeKey === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveKey(key)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                    selected
                      ? 'bg-brand text-white shadow-md shadow-brand/25'
                      : 'border border-zinc-800 bg-surface text-zinc-300 hover:border-brand/50 hover:text-white'
                  }`}
                >
                  {key}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {visibleCategories.map((category, index) => {
            const Icon = CATEGORY_ICON_MAP[category.icon] || Layout;
            const spanClass =
              activeKey === 'All' && category.spanWide ? 'md:col-span-2' : '';

            return (
              <Reveal key={category.number} delay={index * 70} className={spanClass}>
                <TiltCard className="h-full rounded-2xl border border-zinc-800/90 bg-surface p-6 sm:p-7">
                  <div className="relative z-10 flex h-full flex-col">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-3.5">
                        <div className="rounded-xl border border-brand/30 bg-brand/10 p-2.5 text-brand transition-transform duration-300 group-hover:scale-105">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand">
                            {category.number}
                          </span>
                          <h3 className="mt-0.5 text-xl font-bold text-white">
                            {category.title}
                          </h3>
                        </div>
                      </div>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {category.description}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2.5 border-t border-zinc-800/80 pt-5">
                      {category.tags.map((tag) => (
                        <span
                          key={tag}
                          className="chip-interactive inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-canvas-alt px-3 py-1.5 text-xs font-medium text-zinc-200"
                        >
                          <TechIcon
                            name={tag}
                            className="h-3.5 w-3.5 shrink-0 text-brand transition-transform duration-200 group-hover:scale-110"
                          />
                          <span>{tag}</span>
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
