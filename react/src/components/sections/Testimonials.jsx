import { SectionHeading } from '../common/SectionHeading';
import { TiltCard } from '../common/TiltCard';
import { useFetch } from '../../hooks/useFetch';
import { testimonialService } from '../../services/portfolioService';

const EMPTY_TESTIMONIALS = [];

export function Testimonials() {
  const { data: testimonials } = useFetch(testimonialService.list, EMPTY_TESTIMONIALS, {
    allowEmpty: true,
  });

  if (!testimonials.length) {
    return null;
  }

  return (
    <section id="testimonials" className="border-t border-zinc-800/60 bg-canvas py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow="Testimonials" title="What People Say" />
        <div className="grid gap-6 md:grid-cols-2">
          {testimonials.map((item) => (
            <TiltCard
              key={item._id}
              maxTilt={4}
              className="rounded-2xl border border-zinc-800/90 bg-surface/90 p-6"
            >
              <blockquote className="relative z-10">
                <p className="text-zinc-300">“{item.quote}”</p>
                <footer className="mt-4 text-sm font-medium text-orange-400">
                  {item.author} — {item.role}
                  {item.company ? `, ${item.company}` : ''}
                </footer>
              </blockquote>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
