import { useMemo, useState } from 'react';
import { servicesCatalog } from '../../data/servicesData';
import { SectionHeading } from '../common/SectionHeading';
import { Reveal } from '../common/Reveal';
import { ServiceCard } from './ServiceCard';
import { ServiceDetailModal } from './ServiceDetailModal';
import { useFetch } from '../../hooks/useFetch';
import { serviceItemService } from '../../services/portfolioService';
import { normalizeServices } from '../../utils/portfolioNormalizers';

export function ServicesShowcase() {
  const { data: rawServices } = useFetch(serviceItemService.list, servicesCatalog);
  const services = useMemo(() => normalizeServices(rawServices), [rawServices]);
  const [selectedService, setSelectedService] = useState(null);

  return (
    <section
      id="services-showcase"
      className="border-b border-zinc-800/70 bg-canvas py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="What I Do"
          title="End-to-end digital services"
          subtitle="Combining full-stack software engineering, visual design, and reliable deployment workflows."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-6">
          {services.map((service, idx) => {
            // Top 2 cards span 3 cols each (50/50), bottom 3 cards span 2 cols each (33/33/33) on lg
            const spanClass = idx < 2 ? 'lg:col-span-3' : 'lg:col-span-2';
            return (
              <Reveal key={service.id} delay={idx * 65} className={spanClass}>
                <ServiceCard service={service} onLearnMore={setSelectedService} />
              </Reveal>
            );
          })}
        </div>
      </div>

      <ServiceDetailModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
      />
    </section>
  );
}
