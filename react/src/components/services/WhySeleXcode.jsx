import { Cpu, Lightbulb, Smartphone, Sparkles, TrendingUp } from 'lucide-react';
import { whyChoosePoints } from '../../data/servicesData';
import { SectionHeading } from '../common/SectionHeading';
import { Reveal } from '../common/Reveal';
import { TiltCard } from '../common/TiltCard';

const WHY_ICONS = {
  lightbulb: Lightbulb,
  cpu: Cpu,
  sparkles: Sparkles,
  smartphone: Smartphone,
  trending: TrendingUp,
};

export function WhySeleXcode() {
  return (
    <section
      id="why-selexcode"
      className="border-b border-zinc-800/70 bg-canvas-alt py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Why Choose SeleXcode?"
          title="Built with care, clarity & craft"
          subtitle="Every engagement is grounded in honest communication, clean engineering, and thoughtful design."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {whyChoosePoints.map((point, idx) => {
            const Icon = WHY_ICONS[point.icon] || Lightbulb;
            return (
              <Reveal
                key={point.title}
                delay={idx * 65}
                className={idx === 0 ? 'sm:col-span-2 lg:col-span-1' : ''}
              >
                <TiltCard
                  maxTilt={3}
                  className="h-full rounded-2xl border border-zinc-800/90 bg-surface p-6 transition-colors duration-300 hover:border-brand/50"
                >
                  <div className="relative z-10">
                    <div className="inline-flex rounded-xl border border-brand/30 bg-brand/10 p-2.5 text-brand">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-white">{point.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {point.description}
                    </p>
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
