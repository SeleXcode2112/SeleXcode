import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, Download } from 'lucide-react';
import heroBanner from '../../assets/hero-banner.png';
import { siteConfig } from '../../data/siteConfig';
import { servicesHeroData } from '../../data/servicesData';

export function ServicesHero() {
  function scrollToServices() {
    const el = document.getElementById('services-showcase');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <section
      id="services-hero"
      className="relative isolate flex min-h-[75vh] items-center overflow-hidden border-b border-zinc-800/70 bg-canvas"
    >
      <img
        src={heroBanner}
        alt=""
        aria-hidden="true"
        decoding="async"
        className="hero-banner-img pointer-events-none absolute inset-0 h-full w-full select-none object-cover object-center brightness-105 contrast-110"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-canvas/90 via-canvas/55 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-canvas to-transparent"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-brand/40 bg-surface/85 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-brand backdrop-blur-sm">
            {servicesHeroData.eyebrow}
          </p>

          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-white sm:text-6xl sm:leading-[1.08]">
            {servicesHeroData.headingStart}
            <span className="text-brand">{servicesHeroData.headingHighlight}</span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
            {servicesHeroData.description}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={scrollToServices}
              className="cta-lead inline-flex items-center gap-2 rounded-xl bg-brand px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand/25 transition hover:bg-brand-bright"
            >
              <span>{servicesHeroData.ctaPrimary}</span>
              <ArrowDown className="cta-lead-arrow h-4 w-4" />
            </button>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-700/80 bg-surface/75 px-6 py-3 text-sm font-semibold text-zinc-100 backdrop-blur-sm transition hover:-translate-y-0.5 hover:border-brand/60 hover:text-white"
            >
              <span>{servicesHeroData.ctaSecondary}</span>
              <ArrowRight className="h-4 w-4 text-brand" />
            </Link>
            <a
              href={siteConfig.cvUrl}
              download={siteConfig.cvFilename}
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-700/80 bg-surface/75 px-5 py-3 text-sm font-semibold text-zinc-200 backdrop-blur-sm transition hover:-translate-y-0.5 hover:border-brand/60 hover:text-white"
            >
              <Download className="h-4 w-4 text-brand" />
              <span>Download CV</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
