import { SectionHeading } from '../common/SectionHeading';
import { fallbackExperience } from '../../data/portfolioFallback';
import { useFetch } from '../../hooks/useFetch';
import { experienceService } from '../../services/portfolioService';

export function Experience() {
  const { data: items } = useFetch(experienceService.list, fallbackExperience);

  return (
    <section id="experience" className="border-t border-zinc-800/60 bg-canvas py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow="Timeline" title="Experience & Education" />
        <div className="space-y-4">
          {items.map((item) => (
            <div
              key={item._id}
              className="rounded-xl border border-zinc-800/90 bg-surface/90 p-5 transition hover:border-orange-500/45"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-semibold text-white">
                  {item.role} — <span className="text-orange-400">{item.organization}</span>
                </h3>
                <span className="text-xs text-zinc-400">{item.period}</span>
              </div>
              <p className="mt-2 text-sm text-zinc-400">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
