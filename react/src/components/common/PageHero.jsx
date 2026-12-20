import heroBanner from '../../assets/hero-banner.webp';

/**
 * Shared atmospheric hero header for dedicated portfolio pages.
 */
export function PageHero({ eyebrow, titleStart, titleHighlight, description, children }) {
  return (
    <section className="relative isolate flex min-h-[54vh] items-center overflow-hidden border-b border-zinc-800/70 bg-canvas">
      <img
        src={heroBanner}
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        decoding="async"
        className="hero-banner-img pointer-events-none absolute inset-0 h-full w-full select-none object-cover object-center brightness-105 contrast-110"
      />
      <div
        aria-hidden="true"
        className="bg-grid-subtle pointer-events-none absolute inset-0 opacity-45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-canvas/90 via-canvas/55 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-canvas to-transparent"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:py-24">
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-brand/40 bg-surface/85 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-brand backdrop-blur-sm sm:text-xs sm:tracking-[0.22em]">
            {eyebrow}
          </p>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:mt-5 sm:text-5xl sm:leading-[1.08] lg:text-6xl">
            {titleStart}
            <span className="text-brand">{titleHighlight}</span>
          </h1>

          {description && (
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-300 sm:mt-5 sm:text-lg">
              {description}
            </p>
          )}

          {children && (
            <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4 [&>*]:justify-center sm:[&>*]:w-auto">
              {children}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
