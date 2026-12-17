import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  Database,
  Layers,
  Palette,
  Server,
  ServerCog,
} from 'lucide-react';
import { TiltCard } from '../common/TiltCard';

const SERVICE_ICONS = {
  code: Code2,
  palette: Palette,
  api: Server,
  database: Database,
  server: ServerCog,
  layers: Layers,
};

export function ServiceCard({ service, onLearnMore }) {
  const Icon = SERVICE_ICONS[service.icon] || Code2;
  const deliverables = service.deliverables || service.features || [];

  return (
    <TiltCard
      maxTilt={3}
      className="h-full rounded-2xl border border-zinc-800/90 bg-surface p-6 transition-colors duration-300 hover:border-brand/55 sm:p-7"
    >
      <article className="relative z-10 flex h-full flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-4">
            <div className="rounded-xl border border-brand/35 bg-brand/10 p-3 text-brand transition-transform duration-300 group-hover:scale-105">
              <Icon className="h-5 w-5" />
            </div>
            {service.number && (
              <span className="text-xs font-extrabold tracking-[0.2em] text-brand">
                {service.number}
              </span>
            )}
          </div>

          <h3 className="mt-5 text-xl font-bold text-white">{service.title}</h3>
          <p className="mt-2.5 text-sm leading-relaxed text-muted">
            {service.shortDescription || service.description}
          </p>

          {deliverables.length > 0 && (
            <div className="mt-5 border-t border-zinc-800/80 pt-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500">
                Key Deliverables
              </p>
              <ul className="mt-3 space-y-2">
                {deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-xs text-zinc-300">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-zinc-800/80 pt-5">
          {onLearnMore && (
            <button
              type="button"
              onClick={() => onLearnMore(service)}
              className="rounded-xl border border-zinc-700/80 bg-canvas px-4 py-2 text-xs font-semibold text-zinc-200 transition hover:border-brand/60 hover:text-white"
            >
              Learn More
            </button>
          )}
          <Link
            to="/#contact"
            state={{ subject: `Project Inquiry: ${service.title}` }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-brand px-4 py-2 text-xs font-semibold text-white shadow-sm shadow-brand/25 transition hover:bg-brand-bright"
          >
            <span>Get Started</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </article>
    </TiltCard>
  );
}
