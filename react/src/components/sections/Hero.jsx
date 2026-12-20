import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowRight, Mail } from 'lucide-react';
import heroBanner from '../../assets/hero-banner.webp';
import heroVideo from '../../assets/videos/video-banner.mp4';
import { useAuth } from '../../context/AuthContext';
import { useContactInfo } from '../../context/ContactInfoContext';
import { siteConfig } from '../../data/siteConfig';
import { DownloadCvLink } from '../common/DownloadCvLink';
import { GitHubIcon, LinkedInIcon } from '../common/SocialIcons';

export function Hero() {
  const videoRef = useRef(null);
  const { isAdmin } = useAuth();
  const { summary } = useContactInfo();
  const [enableVideo, setEnableVideo] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const conn = navigator.connection;
    const slowNet = conn?.saveData || conn?.effectiveType === 'slow-2g' || conn?.effectiveType === '2g';
    if (reduced || slowNet) return undefined;

    let timer;
    const startVideo = () => {
      timer = window.setTimeout(() => setEnableVideo(true), 400);
    };

    // Wait until initial page assets load before streaming the 3.6 MB ambient hero video
    if (document.readyState === 'complete') {
      startVideo();
      return () => window.clearTimeout(timer);
    }

    window.addEventListener('load', startVideo, { once: true });
    return () => {
      window.removeEventListener('load', startVideo);
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <section
      id="hero"
      className="relative isolate flex min-h-[calc(100vh-4rem)] flex-col justify-center overflow-hidden bg-canvas"
    >
      <img
        src={heroBanner}
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        decoding="async"
        className="hero-banner-img pointer-events-none absolute inset-0 h-full w-full select-none object-cover object-center contrast-115 brightness-115"
      />
      {enableVideo && (
        <video
          ref={videoRef}
          src={heroVideo}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          aria-hidden="true"
          onCanPlay={() => setVideoReady(true)}
          className={`hero-banner-video pointer-events-none absolute inset-0 h-full w-full select-none object-cover object-center contrast-115 brightness-115 transition-opacity duration-700 ${
            videoReady ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-canvas/75 via-canvas/25 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-canvas-alt via-canvas-alt/40 to-transparent"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:py-28">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-canvas/80 px-3 py-1.5 text-[11px] font-medium text-zinc-200 backdrop-blur-sm sm:px-3.5 sm:text-xs">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span>{summary.availability}</span>
          </div>

          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.25em] text-orange-400">
            {siteConfig.ownerName} · {siteConfig.role} · {siteConfig.tagline}
          </p>

          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-5xl sm:leading-[1.08] lg:text-6xl">
            Building scalable web products at{' '}
            <span className="bg-gradient-to-r from-orange-500 to-amber-400 bg-clip-text text-transparent">
              {siteConfig.brand}
            </span>
            .
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
            Engineering responsive React &amp; Tailwind interfaces, resilient Node.js APIs, and
            production-grade MongoDB architectures built for speed and clarity.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <a
              href="#projects"
              className="cta-lead inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand/25 transition hover:bg-brand-bright sm:w-auto"
            >
              <span>View Projects</span>
              <ArrowRight className="cta-lead-arrow h-4 w-4" />
            </a>
            {!isAdmin && (
              <a
                href="#contact"
                className="inline-flex w-full items-center justify-center rounded-lg border border-zinc-700/80 bg-canvas/75 px-6 py-3 text-sm font-semibold text-zinc-100 backdrop-blur-sm transition hover:border-orange-500/60 hover:text-white sm:w-auto"
              >
                Get in Touch
              </a>
            )}
            <DownloadCvLink className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-brand/40 bg-surface/80 px-5 py-3 text-sm font-semibold text-orange-300 backdrop-blur-sm transition hover:border-brand hover:bg-surface-hover hover:text-white sm:w-auto" />
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-5 text-sm text-zinc-400">
            <a
              href={summary.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 transition hover:text-orange-400"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>GitHub</span>
            </a>
            <a
              href={summary.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 transition hover:text-orange-400"
            >
              <LinkedInIcon className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>
            <a
              href={summary.emailHref}
              className="inline-flex items-center gap-2 transition hover:text-orange-400"
            >
              <Mail className="h-4 w-4" />
              <span>{summary.email}</span>
            </a>
          </div>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 items-center gap-1.5 rounded-full border border-zinc-800/80 bg-canvas/80 px-3 py-1 text-xs text-zinc-400 backdrop-blur-sm transition hover:border-orange-500/50 hover:text-orange-400 sm:inline-flex"
      >
        <span>Scroll</span>
        <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
      </a>
    </section>
  );
}
