import { SectionHeading } from '../common/SectionHeading';
import { fallbackServices } from '../../data/portfolioFallback';
import { useFetch } from '../../hooks/useFetch';
import { serviceItemService } from '../../services/portfolioService';

export function Services() {
  const { data: services } = useFetch(serviceItemService.list, fallbackServices);

  return (
    <section id="services" className="border-t border-zinc-800/60 bg-canvas-alt py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow="Services" title="How I Can Help" />
        <div className="grid gap-6 md:grid-cols-2">
          {services.map((service) => (
            <div
              key={service._id}
              className="rounded-2xl border border-zinc-800/90 bg-surface/90 p-6 transition hover:border-orange-500/45"
            >
              <h3 className="text-lg font-bold text-white">{service.title}</h3>
              <p className="mt-2 text-sm text-zinc-400">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
