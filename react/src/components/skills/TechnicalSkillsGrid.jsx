import { useMemo, useState } from 'react';
import { Database, Layout, Palette, Server, Terminal } from 'lucide-react';
import { SectionHeading } from '../common/SectionHeading';
import { Reveal } from '../common/Reveal';
import { TiltCard } from '../common/TiltCard';
import { TechIcon } from '../common/TechBrandIcons';
import { useFetch } from '../../hooks/useFetch';
import { skillService } from '../../services/portfolioService';
import { buildTechnicalSkillCategories } from '../../utils/portfolioNormalizers';
import { getMatrixItemSpan, MATRIX_GRID_CLASS } from '../../utils/matrixLayout';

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
            className="-mx-4 mb-6 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0 lg:mb-10"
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
                  className={`shrink-0 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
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

        <div className="space-y-5">
          {visibleCategories.map((category, index) => {
            const Icon = CATEGORY_ICON_MAP[category.icon] || Layout;

            return (
              <Reveal key={category.key || category.title} delay={index * 60}>
                <TiltCard className="rounded-2xl border border-zinc-800/90 bg-surface p-6 sm:p-7">
                  <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:gap-10">
                    <div className="lg:w-80 lg:shrink-0">
                      <div className="flex items-center gap-3.5">
                        <div className="rounded-xl border border-brand/30 bg-brand/10 p-2.5 text-brand transition-transform duration-300 group-hover:scale-105">
                          <Icon className="h-5 w-5" />
                        </div>
                        <h3 className="text-xl font-bold text-white">
                          {category.title}
                        </h3>
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-muted">
                        {category.description}
                      </p>
                    </div>

                    <div
                      className={`${MATRIX_GRID_CLASS.wide} flex-1 border-t border-zinc-800/80 pt-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8`}
                    >
                      {category.tags.map((tag, tagIdx) => (
                        <span
                          key={tag}
                          className={`chip-interactive inline-flex h-full w-full items-center justify-center gap-2 rounded-lg border border-zinc-800 bg-canvas-alt px-2.5 py-2 text-center text-xs font-medium leading-snug text-zinc-200 ${getMatrixItemSpan(
                            tagIdx,
                            category.tags.length,
                            'wide'
                          )}`}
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
