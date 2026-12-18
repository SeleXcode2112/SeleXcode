import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, Download } from 'lucide-react';
import heroBanner from '../../assets/hero-banner.png';
import { siteConfig } from '../../data/siteConfig';

export function ProjectsHero() {
  function scrollToShowcase() {
    const el = document.getElementById('projects-showcase');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <section
      id="projects-hero"
      className="relative isolate flex min-h-[78vh] flex-col justify-center overflow-hidden border-b border-zinc-800/70 bg-canvas"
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

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:py-28">
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-brand/40 bg-surface/85 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-brand backdrop-blur-sm sm:text-xs sm:tracking-[0.22em]">
            MY CREATIVE WORK
          </p>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:mt-5 sm:text-5xl sm:leading-[1.08] lg:text-6xl">
            Turning Ideas Into <span className="text-brand">Digital Experiences</span>.
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-300 sm:mt-6 sm:text-lg">
            Explore a collection of projects where <span className="font-semibold text-brand">technology</span>,{' '}
            <span className="font-semibold text-brand">creativity</span>, and problem-solving come
            together to create meaningful digital experiences.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <button
              type="button"
              onClick={scrollToShowcase}
              className="cta-lead inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand/25 transition hover:bg-brand-bright sm:w-auto"
            >
              <span>Explore Projects</span>
              <ArrowDown className="cta-lead-arrow h-4 w-4" />
            </button>

            <Link
              to="/contact"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-zinc-700/80 bg-surface/75 px-6 py-3 text-sm font-semibold text-zinc-100 backdrop-blur-sm transition hover:-translate-y-0.5 hover:border-brand/60 hover:text-white sm:w-auto"
            >
              <span>Contact Me</span>
              <ArrowRight className="h-4 w-4 text-brand" />
            </Link>
            <a
              href={siteConfig.cvUrl}
              download={siteConfig.cvFilename}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-zinc-700/80 bg-surface/75 px-5 py-3 text-sm font-semibold text-zinc-200 backdrop-blur-sm transition hover:-translate-y-0.5 hover:border-brand/60 hover:text-white sm:w-auto"
            >
              <Download className="h-4 w-4 text-brand" />
              <span>Download CV</span>
            </a>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={scrollToShowcase}
        aria-label="Scroll to projects showcase"
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 items-center gap-1.5 rounded-full border border-zinc-800 bg-surface/80 px-3 py-1 text-xs text-muted backdrop-blur-sm transition hover:border-brand/50 hover:text-brand sm:inline-flex"
      >
        <span>Scroll</span>
        <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
      </button>
    </section>
  );
}
