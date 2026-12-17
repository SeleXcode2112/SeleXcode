import { useEffect, useState } from 'react';
import { Award, CheckCircle2, ExternalLink, ImagePlus, Maximize2, ShieldCheck, X } from 'lucide-react';
import { Reveal } from '../common/Reveal';
import { TiltCard } from '../common/TiltCard';
import { siteConfig } from '../../data/siteConfig';

function CertificatePlaceholder({ cert }) {
  return (
    <div className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-xl border border-dashed border-brand/45 bg-gradient-to-br from-canvas via-surface to-canvas-alt p-5">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 -right-10 h-32 w-32 rounded-full bg-brand/15 blur-2xl"
      />
      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-brand/35 bg-brand/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-orange-300">
          <ShieldCheck className="h-3 w-3 text-brand" />
          Certificate Placeholder
        </span>
        <Award className="h-5 w-5 text-brand/80" />
      </div>

      <div className="relative z-10 my-auto py-3 text-center">
        <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-zinc-400">
          {cert.organization || 'Verified Issuer'}
        </p>
        <p className="mt-1.5 text-sm font-bold text-white sm:text-base">{cert.role}</p>
        <p className="mt-1 text-xs text-orange-300/90">Awarded to {siteConfig.ownerName}</p>
      </div>

      <div className="relative z-10 flex items-center justify-center gap-1.5 border-t border-zinc-800/80 pt-2.5 text-[11px] text-muted">
        <ImagePlus className="h-3.5 w-3.5 text-brand" />
        <span>Upload certificate image via Admin → Certificates</span>
      </div>
    </div>
  );
}

function CertificateLightbox({ cert, onClose }) {
  useEffect(() => {
    if (!cert) return undefined;
    function onKeyDown(e) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [cert, onClose]);

  if (!cert) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${cert.role} preview`}
      onClick={onClose}
      className="fixed inset-0 z-[90] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl rounded-2xl border border-zinc-800 bg-surface p-5 shadow-2xl sm:p-6"
      >
        <div className="flex items-start justify-between gap-4 border-b border-zinc-800 pb-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
              {cert.organization} · {cert.period}
            </p>
            <h3 className="mt-1 text-lg font-bold text-white sm:text-xl">{cert.role}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close certificate preview"
            className="rounded-lg border border-zinc-700 bg-canvas p-2 text-zinc-300 transition hover:border-brand hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 overflow-hidden rounded-xl border border-zinc-800 bg-canvas">
          <img
            src={cert.imageUrl}
            alt={cert.role}
            className="max-h-[70vh] w-full object-contain"
          />
        </div>
      </div>
    </div>
  );
}

export function CertificateShowcase({ certificates = [] }) {
  const [zoomedCert, setZoomedCert] = useState(null);

  if (!certificates.length) {
    return null;
  }

  return (
    <div id="certificates" className="mt-16 border-t border-zinc-800/70 pt-14">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
            Verified Credentials
          </p>
          <h3 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Certificates &amp; Training Proof
          </h3>
          <p className="mt-2 max-w-2xl text-sm text-muted">
            Official credentials validating hands-on engineering training and project completion.
          </p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {certificates.map((cert, idx) => (
          <Reveal key={cert._id || cert.role} delay={idx * 70}>
            <TiltCard
              maxTilt={3.5}
              className="h-full rounded-2xl border border-brand/25 bg-surface p-5 sm:p-6"
            >
              <article className="relative z-10 flex h-full flex-col justify-between gap-5">
                <div>
                  {cert.imageUrl ? (
                    <button
                      type="button"
                      onClick={() => setZoomedCert(cert)}
                      aria-label={`Inspect ${cert.role} full size`}
                      className="group relative block aspect-[16/10] w-full overflow-hidden rounded-xl border border-zinc-800 bg-canvas"
                    >
                      <img
                        src={cert.imageUrl}
                        alt={cert.role}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg border border-zinc-700/80 bg-canvas/90 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                        <Maximize2 className="h-3 w-3 text-brand" />
                        <span>View Full Size</span>
                      </span>
                    </button>
                  ) : (
                    <CertificatePlaceholder cert={cert} />
                  )}

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-brand/30 bg-brand/10 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-orange-300">
                      <Award className="h-3 w-3" />
                      {cert.organization}
                    </span>
                    <span className="text-xs font-medium text-zinc-400">{cert.period}</span>
                  </div>

                  <h4 className="mt-3 text-lg font-bold text-white">{cert.role}</h4>

                  {cert.credentialId && (
                    <p className="mt-1 text-xs font-medium text-zinc-400">
                      Credential: <span className="text-zinc-200">{cert.credentialId}</span>
                    </p>
                  )}

                  {cert.description && (
                    <p className="mt-2.5 text-sm leading-relaxed text-muted">{cert.description}</p>
                  )}

                  {cert.highlights?.length > 0 && (
                    <ul className="mt-4 space-y-1.5 border-t border-zinc-800/80 pt-3.5">
                      {cert.highlights.map((point) => (
                        <li key={point} className="flex items-start gap-2 text-xs text-zinc-300">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {cert.credentialUrl && (
                  <div className="border-t border-zinc-800/80 pt-4">
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-brand/40 bg-brand/10 px-4 py-2 text-xs font-semibold text-orange-300 transition hover:bg-brand hover:text-white"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>Verify Credential</span>
                    </a>
                  </div>
                )}
              </article>
            </TiltCard>
          </Reveal>
        ))}
      </div>

      <CertificateLightbox cert={zoomedCert} onClose={() => setZoomedCert(null)} />
    </div>
  );
}
