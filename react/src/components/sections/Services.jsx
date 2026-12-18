import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Code2, Database, Layers, Palette, Server, ServerCog } from 'lucide-react';
import { SectionHeading } from '../common/SectionHeading';
import { TiltCard } from '../common/TiltCard';
import { servicesCatalog } from '../../data/servicesData';
import { ServiceCard } from '../services/ServiceCard';
import { ServiceDetailModal } from '../services/ServiceDetailModal';
import { useFetch } from '../../hooks/useFetch';
import { serviceItemService } from '../../services/portfolioService';
import { normalizeServices } from '../../utils/portfolioNormalizers';

const COMPACT_ICONS = {
  code: Code2,
  palette: Palette,
  api: Server,
  database: Database,
  server: ServerCog,
  layers: Layers,
};

export function Services({ preview = false }) {
  const { data: rawServices } = useFetch(serviceItemService.list, servicesCatalog);
  const services = useMemo(() => normalizeServices(rawServices), [rawServices]);
  const [selectedService, setSelectedService] = useState(null);

  return (
    <section
      id="services"
      className={`border-t border-zinc-800/60 bg-canvas-alt ${
        preview ? 'py-16 sm:py-20' : 'py-24 sm:py-28'
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Services"
            title="How I Can Help"
            subtitle={
              preview
                ? 'Core engineering and UI/UX capabilities—explore deliverables and work process on the Services page.'
                : 'Full-stack web development, UI/UX design, backend APIs, database architecture, and DevOps deployment.'
            }
          />
          <Link
            to="/services"
            className="cta-lead mb-6 inline-flex items-center gap-2 self-start rounded-xl bg-brand px-5 py-2.5 text-xs font-semibold text-white shadow-lg shadow-brand/30 transition hover:bg-brand-bright sm:mb-10 sm:self-auto"
          >
            <span>Explore Services &amp; Process</span>
            <ArrowRight className="cta-lead-arrow h-3.5 w-3.5" />
          </Link>
        </div>

        {preview ? (
          <div className="grid gap-4 md:grid-cols-2">
            {services.map((service, idx) => {
              const Icon = COMPACT_ICONS[service.icon] || Code2;
              const isLastOdd = services.length % 2 === 1 && idx === services.length - 1;

              return (
                <TiltCard
                  key={service.id}
                  maxTilt={4}
                  className={`rounded-2xl border border-zinc-800/90 bg-surface p-5 sm:p-6 ${
                    isLastOdd ? 'md:col-span-2' : ''
                  }`}
                >
                  <Link
                    to="/services"
                    className={`relative z-10 flex h-full ${
                      isLastOdd
                        ? 'flex-col justify-between gap-4 sm:flex-row sm:items-center sm:gap-6'
                        : 'flex-col justify-between'
                    }`}
                  >
                    <div className={isLastOdd ? 'flex items-center gap-3 sm:shrink-0' : ''}>
                      <div
                        className={`flex items-center justify-between ${
                          isLastOdd ? 'gap-3' : ''
                        }`}
                      >
                        <div className="rounded-xl border border-brand/30 bg-brand/10 p-2 text-brand transition-transform duration-300 group-hover:scale-105">
                          <Icon className="h-4 w-4" />
                        </div>
                        <span className="text-xs font-bold tracking-widest text-brand">
                          {service.number}
                        </span>
                      </div>
                      {!isLastOdd && (
                        <>
                          <h3 className="mt-3.5 text-base font-bold text-white">{service.title}</h3>
                          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted">
                            {service.shortDescription}
                          </p>
                        </>
                      )}
                    </div>

                    {isLastOdd && (
                      <div className="flex-1">
                        <h3 className="text-base font-bold text-white">{service.title}</h3>
                        <p className="mt-1 text-xs leading-relaxed text-muted">
                          {service.shortDescription}
                        </p>
                      </div>
                    )}
                  </Link>
                </TiltCard>
              );
            })}
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-6">
            {services.map((service, idx) => (
              <div key={service.id} className={idx < 2 ? 'lg:col-span-3' : 'lg:col-span-2'}>
                <ServiceCard service={service} onLearnMore={setSelectedService} />
              </div>
            ))}
          </div>
        )}
      </div>

      {!preview && (
        <ServiceDetailModal
          service={selectedService}
          onClose={() => setSelectedService(null)}
        />
      )}
    </section>
  );
}
