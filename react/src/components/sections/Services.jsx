import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Code2, Database, Palette, Server, ServerCog } from 'lucide-react';
import { SectionHeading } from '../common/SectionHeading';
import { servicesCatalog } from '../../data/servicesData';
import { ServiceCard } from '../services/ServiceCard';
import { ServiceDetailModal } from '../services/ServiceDetailModal';

const COMPACT_ICONS = {
  code: Code2,
  palette: Palette,
  api: Server,
  database: Database,
  server: ServerCog,
};

export function Services({ preview = false }) {
  const [selectedService, setSelectedService] = useState(null);

  return (
    <section id="services" className="border-t border-zinc-800/60 bg-canvas-alt py-24 sm:py-28">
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
            className="cta-lead mb-10 inline-flex items-center gap-2 self-start rounded-xl border border-zinc-800 bg-surface px-4 py-2.5 text-xs font-semibold text-zinc-100 transition hover:border-brand/60 hover:text-brand sm:self-auto"
          >
            <span>Explore Services &amp; Process</span>
            <ArrowRight className="cta-lead-arrow h-3.5 w-3.5 text-brand" />
          </Link>
        </div>

        {preview ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {servicesCatalog.map((service) => {
              const Icon = COMPACT_ICONS[service.icon] || Code2;
              return (
                <Link
                  key={service.id}
                  to="/services"
                  className="group flex flex-col justify-between rounded-2xl border border-zinc-800/90 bg-surface p-6 transition hover:-translate-y-0.5 hover:border-brand/50 hover:bg-surface-hover"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="rounded-xl border border-brand/30 bg-brand/10 p-2.5 text-brand">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="text-xs font-bold tracking-widest text-brand">
                        {service.number}
                      </span>
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-white">{service.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {service.shortDescription}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-brand transition group-hover:text-orange-400">
                    <span>View Deliverables</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-6">
            {servicesCatalog.map((service, idx) => (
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
