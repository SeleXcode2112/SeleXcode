import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  BookOpen,
  Compass,
  Lightbulb,
  RefreshCw,
  SearchCheck,
  Sparkles,
} from 'lucide-react';
import { workingApproachStrengths } from '../../data/skillsPageData';
import { SectionHeading } from '../common/SectionHeading';
import { Reveal } from '../common/Reveal';
import { TiltCard } from '../common/TiltCard';

const STRENGTH_ICONS = {
  lightbulb: Lightbulb,
  sparkles: Sparkles,
  compass: Compass,
  search: SearchCheck,
  book: BookOpen,
  refresh: RefreshCw,
};

export function WorkingApproach() {
  return (
    <section
      id="working-approach"
      className="border-b border-zinc-800/70 bg-canvas py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="My Working Approach"
          title="More Than Just Technical Skills"
          subtitle="Great software depends on clear thinking, visual precision, and the discipline to adapt as requirements evolve."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {workingApproachStrengths.map((strength, idx) => {
            const Icon = STRENGTH_ICONS[strength.icon] || Lightbulb;
            return (
              <Reveal key={strength.title} delay={idx * 65}>
                <TiltCard className="h-full rounded-2xl border border-zinc-800/90 bg-surface p-6 transition-colors duration-300 hover:border-brand/50">
                  <div className="relative z-10 flex h-full flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="rounded-xl border border-brand/30 bg-brand/10 p-2.5 text-brand">
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="text-xs font-bold tracking-widest text-zinc-600">
                          0{idx + 1}
                        </span>
                      </div>

                      <h3 className="mt-5 text-lg font-bold text-white">{strength.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {strength.description}
                      </p>
                    </div>

                    <div className="mt-6 border-t border-zinc-800/80 pt-4">
                      <Link
                        to={strength.to}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand transition hover:text-orange-400"
                      >
                        <span>{strength.linkLabel}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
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
