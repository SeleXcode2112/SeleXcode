import { useState } from 'react';
import { ecosystemGroups } from '../../data/skillsPageData';
import { SectionHeading } from '../common/SectionHeading';
import { Reveal } from '../common/Reveal';
import { TiltCard } from '../common/TiltCard';
import { TechIcon } from '../common/TechBrandIcons';
import { MatrixGrid } from '../common/MatrixGrid';

export function ToolsEcosystem() {
  const [selectedGroup, setSelectedGroup] = useState('all');

  const tabs = [
    { id: 'all', label: 'All Ecosystem' },
    ...ecosystemGroups.map((g) => ({ id: g.id, label: g.title })),
  ];

  const visibleGroups =
    selectedGroup === 'all'
      ? ecosystemGroups
      : ecosystemGroups.filter((g) => g.id === selectedGroup);

  return (
    <section
      id="tools-ecosystem"
      className="border-b border-zinc-800/70 bg-canvas-alt py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Ecosystem"
            title="Tools & Technologies"
            subtitle="Organized across languages, frameworks, API workflows, and DevOps infrastructure."
          />

          <div
            className="-mx-4 mb-6 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0 lg:mb-10"
            role="tablist"
            aria-label="Filter technology ecosystem"
          >
            {tabs.map((tab) => {
              const active = selectedGroup === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedGroup(tab.id)}
                  className={`shrink-0 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                    active
                      ? 'bg-brand text-white shadow-md shadow-brand/25'
                      : 'border border-zinc-800 bg-surface text-zinc-300 hover:border-brand/50 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-10">
          {visibleGroups.map((group, groupIndex) => (
            <Reveal key={group.id} delay={groupIndex * 80}>
              <TiltCard maxTilt={3} className="rounded-2xl border border-zinc-800/80 bg-surface/80 p-6 sm:p-7">
                <div className="relative z-10">
                  <div className="border-b border-zinc-800/80 pb-4">
                    <h3 className="text-lg font-bold text-white">{group.title}</h3>
                    <p className="mt-1 text-xs text-muted">{group.subtitle}</p>
                  </div>

                  <MatrixGrid
                    items={group.items}
                    variant="ecosystem"
                    className="mt-6"
                    renderItem={(item) => (
                      <div
                        key={item.name}
                        className="group chip-interactive flex h-full w-full min-w-0 max-w-full items-center gap-3 rounded-xl border border-zinc-800/90 bg-canvas p-3.5"
                      >
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-brand/25 bg-brand/10 text-brand transition-transform duration-200 group-hover:scale-110 group-hover:bg-brand/15">
                          <TechIcon name={item.name} className="h-4 w-4" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-semibold text-white">
                            {item.name}
                          </p>
                          <p className="truncate text-[11px] text-muted">{item.category}</p>
                        </div>
                      </div>
                    )}
                  />
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
