import { ArrowRight } from 'lucide-react';
import heroBanner from '../../assets/hero-banner.png';

export function Hero() {
  return (
    <section
      id="hero"
      className="relative isolate flex min-h-[calc(100vh-4.25rem)] items-center overflow-hidden bg-[#08090C]"
    >
      <img
        src={heroBanner}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover object-center brightness-115 contrast-105 saturate-110"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#08090C]/80 via-[#08090C]/35 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-zinc-950 to-transparent"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 py-24 sm:px-6">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-zinc-950/70 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-orange-400 backdrop-blur-sm">
            Build · Innovate · Grow
          </p>
          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
            Building scalable web experiences at{' '}
            <span className="text-orange-400">SeleXcode</span>.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-zinc-300">
            Designing and engineering clean React interfaces, resilient Node.js APIs, and
            production-ready MongoDB systems.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-orange-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-500/25 transition hover:bg-orange-400"
            >
              View Projects <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="rounded-lg border border-zinc-700/80 bg-zinc-950/60 px-5 py-3 text-sm font-semibold text-zinc-100 backdrop-blur-sm transition hover:border-orange-500/60 hover:text-white"
            >
              Get in Touch
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
