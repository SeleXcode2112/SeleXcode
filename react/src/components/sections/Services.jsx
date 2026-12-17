import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SectionHeading } from '../common/SectionHeading';
import { servicesCatalog } from '../../data/servicesData';
import { ServiceCard } from '../services/ServiceCard';
import { ServiceDetailModal } from '../services/ServiceDetailModal';

export function Services() {
  const [selectedService, setSelectedService] = useState(null);

  return (
    <section id="services" className="border-t border-zinc-800/60 bg-canvas-alt py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Services"
            title="How I Can Help"
            subtitle="Full-stack web development, UI/UX design, backend APIs, database architecture, and DevOps deployment."
          />
          <Link
            to="/services"
            className="mb-10 inline-flex items-center gap-2 self-start rounded-xl border border-zinc-800 bg-surface px-4 py-2.5 text-xs font-semibold text-zinc-100 transition hover:border-brand/60 hover:text-brand sm:self-auto"
          >
            <span>Explore Services Page</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-6">
          {servicesCatalog.map((service, idx) => (
            <div key={service.id} className={idx < 2 ? 'lg:col-span-3' : 'lg:col-span-2'}>
              <ServiceCard service={service} onLearnMore={setSelectedService} />
            </div>
          ))}
        </div>
      </div>

      <ServiceDetailModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
      />
    </section>
  );
}
