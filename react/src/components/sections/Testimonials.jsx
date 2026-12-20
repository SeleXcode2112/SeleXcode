import { useEffect, useRef, useState } from 'react';
import { Quote } from 'lucide-react';
import { SectionHeading } from '../common/SectionHeading';
import { TiltCard } from '../common/TiltCard';
import { useFetch } from '../../hooks/useFetch';
import { testimonialService } from '../../services/portfolioService';

const EMPTY_TESTIMONIALS = [];
const CARD_MIN_SLOT_PX = 380;

function getInitials(name = '') {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('') || 'SX';
}

function TestimonialAvatar({ avatarUrl, author }) {
  const [failed, setFailed] = useState(false);

  if (avatarUrl && !failed) {
    return (
      <img
        src={avatarUrl}
        alt={author}
        loading="lazy"
        onError={() => setFailed(true)}
        className="h-12 w-12 shrink-0 rounded-full border border-brand/40 bg-canvas object-cover shadow-sm"
      />
    );
  }

  return (
    <span
      aria-hidden="true"
      className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-brand/35 bg-brand/15 text-xs font-bold text-orange-300"
    >
      {getInitials(author)}
    </span>
  );
}

function TestimonialCard({ item, className = '' }) {
  const byline = [item.role, item.company].filter(Boolean).join(', ');

  return (
    <TiltCard
      maxTilt={4}
      className={`h-full rounded-2xl border border-zinc-800/90 bg-surface/90 p-6 ${className}`}
    >
      <blockquote className="relative z-10 flex h-full flex-col justify-between gap-5">
        <div>
          <Quote className="mb-3 h-5 w-5 text-brand/75" aria-hidden="true" />
          <p className="text-sm leading-relaxed text-zinc-300 sm:text-base">“{item.quote}”</p>
        </div>

        <footer className="flex items-center gap-3.5 border-t border-zinc-800/80 pt-4">
          <TestimonialAvatar
            key={item.avatarUrl || item._id}
            avatarUrl={item.avatarUrl}
            author={item.author}
          />
          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-white">{item.author}</p>
            {byline && <p className="truncate text-xs font-medium text-orange-400">{byline}</p>}
          </div>
        </footer>
      </blockquote>
    </TiltCard>
  );
}

export function Testimonials({ preview = false }) {
  const { data: testimonials } = useFetch(testimonialService.list, EMPTY_TESTIMONIALS, {
    allowEmpty: true,
  });
  const containerRef = useRef(null);
  const [containerWidth, setContainerWidth] = useState(0);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;

    const updateWidth = () => setContainerWidth(el.clientWidth);
    updateWidth();

    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', updateWidth);
      return () => window.removeEventListener('resize', updateWidth);
    }

    const observer = new ResizeObserver(updateWidth);
    observer.observe(el);
    return () => observer.disconnect();
  }, [testimonials.length]);

  if (!testimonials.length) {
    return null;
  }

  const exceedsViewport =
    testimonials.length > 1 &&
    containerWidth > 0 &&
    testimonials.length * CARD_MIN_SLOT_PX > containerWidth;

  const durationSeconds = Math.max(22, testimonials.length * 7);

  return (
    <section
      id="testimonials"
      className={`border-t border-zinc-800/60 bg-canvas ${
        preview ? 'py-12 sm:py-16' : 'py-24 sm:py-28'
      }`}
    >
      <div ref={containerRef} className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow="Testimonials" title="What People Say" />

        {exceedsViewport ? (
          <div className="marquee-viewport relative -mx-4 overflow-hidden px-4 py-2 sm:-mx-6 sm:px-6">
            <div
              className="marquee-track items-stretch"
              style={{ animationDuration: `${durationSeconds}s` }}
            >
              {[0, 1].map((dupIndex) => (
                <div
                  key={dupIndex}
                  aria-hidden={dupIndex === 1}
                  className="flex shrink-0 items-stretch gap-6 pr-6"
                >
                  {testimonials.map((item) => (
                    <div
                      key={`${dupIndex}-${item._id}`}
                      className="w-[272px] shrink-0 sm:w-[360px]"
                    >
                      <TestimonialCard item={item} />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div
            className={`grid gap-6 ${
              testimonials.length === 1 ? 'max-w-2xl' : 'md:grid-cols-2'
            }`}
          >
            {testimonials.map((item) => (
              <TestimonialCard key={item._id} item={item} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
