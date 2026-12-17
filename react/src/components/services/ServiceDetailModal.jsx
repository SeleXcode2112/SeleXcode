import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, X } from 'lucide-react';

export function ServiceDetailModal({ service, onClose }) {
  useEffect(() => {
    if (!service) return undefined;
    function onKeyDown(e) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [service, onClose]);

  if (!service) return null;

  const deliverables = service.deliverables || service.features || [];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${service.title} details`}
      onClick={onClose}
      className="fixed inset-0 z-[90] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl rounded-2xl border border-zinc-800 bg-surface p-6 shadow-2xl sm:p-8"
      >
        <div className="flex items-start justify-between gap-4 border-b border-zinc-800 pb-4">
          <div>
            {service.number && (
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand">
                Service {service.number}
              </span>
            )}
            <h3 className="mt-1 text-2xl font-bold text-white">{service.title}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close service details"
            className="rounded-lg border border-zinc-700 bg-canvas p-2 text-zinc-300 transition hover:border-brand hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 space-y-5">
          <p className="text-sm leading-relaxed text-zinc-300">
            {service.overview || service.shortDescription || service.description}
          </p>

          {service.idealFor && (
            <div className="rounded-xl border border-zinc-800 bg-canvas p-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
                Ideal For
              </p>
              <p className="mt-1 text-sm text-zinc-200">{service.idealFor}</p>
            </div>
          )}

          {deliverables.length > 0 && (
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">
                What&apos;s Included
              </p>
              <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs text-zinc-200">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-zinc-800 pt-5">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-zinc-700 px-4 py-2 text-xs font-semibold text-zinc-300 transition hover:border-zinc-500 hover:text-white"
          >
            Close
          </button>
          <Link
            to="/#contact"
            state={{ subject: `Project Inquiry: ${service.title}` }}
            onClick={onClose}
            className="inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-2 text-xs font-semibold text-white shadow-md shadow-brand/25 transition hover:bg-brand-bright"
          >
            <span>Get Started</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
