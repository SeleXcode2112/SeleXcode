const THEME_ACCENTS = {
  amazon: {
    bar: 'from-amber-500/35 via-orange-500/15 to-transparent',
    pill: 'bg-amber-400/20 text-amber-300 border-amber-400/30',
  },
  apple: {
    bar: 'from-zinc-200/20 via-zinc-400/10 to-transparent',
    pill: 'bg-zinc-200/15 text-zinc-200 border-zinc-400/25',
  },
  netflix: {
    bar: 'from-rose-500/35 via-orange-500/15 to-transparent',
    pill: 'bg-rose-500/20 text-rose-300 border-rose-400/30',
  },
  youtube: {
    bar: 'from-red-500/30 via-orange-500/15 to-transparent',
    pill: 'bg-red-500/20 text-red-300 border-red-400/30',
  },
  ecommerce: {
    bar: 'from-brand/35 via-orange-500/15 to-transparent',
    pill: 'bg-brand/20 text-orange-300 border-brand/35',
  },
  dashboard: {
    bar: 'from-orange-500/30 via-amber-400/15 to-transparent',
    pill: 'bg-orange-500/20 text-orange-300 border-orange-400/35',
  },
  forum: {
    bar: 'from-brand/35 via-amber-500/15 to-transparent',
    pill: 'bg-brand/20 text-orange-300 border-brand/35',
  },
  garage: {
    bar: 'from-orange-600/35 via-zinc-700/20 to-transparent',
    pill: 'bg-orange-500/20 text-orange-300 border-orange-400/35',
  },
  chatgpt: {
    bar: 'from-emerald-500/25 via-brand/15 to-transparent',
    pill: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/30',
  },
};

function WireframeScene({ theme }) {
  if (theme === 'forum') {
    return (
      <div className="flex h-full flex-col justify-between gap-2.5 p-4">
        <div className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-900/85 px-3 py-2">
          <div className="h-2 w-20 rounded bg-brand/80" />
          <div className="h-4 w-16 rounded bg-brand/60" />
        </div>
        <div className="space-y-2">
          {[1, 2, 3].map((row) => (
            <div
              key={row}
              className="flex items-center justify-between rounded-lg border border-zinc-800/90 bg-zinc-900/80 px-3 py-2.5"
            >
              <div className="space-y-1.5">
                <div className="h-2 w-36 rounded bg-zinc-200/75" />
                <div className="h-1.5 w-24 rounded bg-zinc-500/60" />
              </div>
              <div className="h-5 w-10 rounded-md border border-brand/30 bg-brand/15" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (theme === 'garage') {
    return (
      <div className="flex h-full flex-col justify-between gap-2.5 p-4">
        <div className="grid grid-cols-3 gap-2">
          {[1, 2, 3].map((slot) => (
            <div key={slot} className="rounded-lg border border-zinc-800 bg-zinc-900/90 p-2">
              <div className="h-2 w-10 rounded bg-brand/75" />
              <div className="mt-2 h-1.5 w-14 rounded bg-zinc-500/60" />
            </div>
          ))}
        </div>
        <div className="grid flex-1 grid-cols-2 gap-2">
          {[1, 2].map((card) => (
            <div
              key={card}
              className="flex flex-col justify-between rounded-xl border border-zinc-800 bg-zinc-900/80 p-3"
            >
              <div className="h-10 rounded-lg bg-zinc-800/90" />
              <div className="mt-2 flex items-center justify-between">
                <div className="h-2 w-14 rounded bg-zinc-400/60" />
                <div className="h-3 w-8 rounded bg-brand/70" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (theme === 'chatgpt') {
    return (
      <div className="grid h-full grid-cols-12 gap-2.5 p-4">
        <div className="col-span-4 space-y-2 rounded-lg border border-zinc-800 bg-zinc-900/75 p-2.5">
          <div className="h-4 w-full rounded bg-brand/40" />
          <div className="h-2 w-4/5 rounded bg-zinc-700" />
          <div className="h-2 w-3/4 rounded bg-zinc-700" />
          <div className="h-2 w-5/6 rounded bg-zinc-800" />
        </div>
        <div className="col-span-8 flex flex-col justify-between rounded-lg border border-zinc-800 bg-zinc-900/65 p-3">
          <div className="space-y-2">
            <div className="ml-auto h-5 w-3/4 rounded-lg bg-brand/25" />
            <div className="h-8 w-5/6 rounded-lg border border-zinc-800 bg-zinc-950/80" />
          </div>
          <div className="h-5 w-full rounded-lg border border-zinc-700/80 bg-zinc-950" />
        </div>
      </div>
    );
  }

  if (theme === 'apple') {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-2.5 px-6 text-center">
        <div className="h-2.5 w-24 rounded-full bg-zinc-200/80" />
        <div className="h-2 w-40 rounded-full bg-zinc-500/50" />
        <div className="mt-2 h-16 w-36 rounded-2xl border border-zinc-700/80 bg-gradient-to-b from-zinc-700/40 to-zinc-900/90 shadow-inner" />
        <div className="mt-1 flex gap-2">
          <div className="h-4 w-12 rounded-full bg-brand/70" />
          <div className="h-4 w-12 rounded-full border border-zinc-700" />
        </div>
      </div>
    );
  }

  if (theme === 'netflix') {
    return (
      <div className="flex h-full flex-col justify-between p-4">
        <div className="rounded-xl border border-zinc-800/90 bg-gradient-to-r from-rose-950/60 via-zinc-900/80 to-zinc-950 p-3">
          <div className="h-2.5 w-20 rounded bg-rose-400/70" />
          <div className="mt-2 h-2 w-32 rounded bg-zinc-400/50" />
          <div className="mt-3 flex gap-1.5">
            <div className="h-4 w-10 rounded bg-white/80" />
            <div className="h-4 w-10 rounded bg-zinc-700/80" />
          </div>
        </div>
        <div className="grid grid-cols-4 gap-2">
          {[1, 2, 3, 4].map((slot) => (
            <div
              key={slot}
              className="h-12 rounded-lg border border-zinc-800 bg-zinc-900/90 transition-transform duration-300 group-hover:translate-y-[-2px]"
            />
          ))}
        </div>
      </div>
    );
  }

  if (theme === 'youtube') {
    return (
      <div className="grid h-full grid-cols-12 gap-2.5 p-4">
        <div className="col-span-3 space-y-2 rounded-lg border border-zinc-800/80 bg-zinc-900/60 p-2">
          <div className="h-2 w-full rounded bg-brand/60" />
          <div className="h-2 w-4/5 rounded bg-zinc-700" />
          <div className="h-2 w-3/4 rounded bg-zinc-700" />
          <div className="h-2 w-5/6 rounded bg-zinc-800" />
        </div>
        <div className="col-span-9 grid grid-cols-2 gap-2">
          {[1, 2, 3, 4].map((slot) => (
            <div key={slot} className="space-y-1.5">
              <div className="h-11 rounded-lg border border-zinc-800 bg-zinc-900/90" />
              <div className="h-1.5 w-4/5 rounded bg-zinc-500/50" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (theme === 'dashboard') {
    return (
      <div className="flex h-full flex-col justify-between gap-2.5 p-4">
        <div className="grid grid-cols-3 gap-2">
          {[1, 2, 3].map((slot) => (
            <div key={slot} className="rounded-lg border border-zinc-800 bg-zinc-900/90 p-2">
              <div className="h-1.5 w-8 rounded bg-zinc-600" />
              <div className="mt-2 h-3 w-12 rounded bg-brand/75" />
            </div>
          ))}
        </div>
        <div className="flex flex-1 items-end gap-2 rounded-xl border border-zinc-800 bg-zinc-900/70 p-3">
          {[42, 68, 54, 88, 62, 95, 74].map((pct, i) => (
            <div
              key={i}
              className="flex-1 rounded-t bg-gradient-to-t from-brand to-amber-400/80"
              style={{ height: `${pct}%` }}
            />
          ))}
        </div>
      </div>
    );
  }

  // Amazon & E-commerce storefront grid layout
  return (
    <div className="flex h-full flex-col justify-between gap-2.5 p-4">
      <div className="flex items-center justify-between gap-2 rounded-lg border border-zinc-800 bg-zinc-900/80 px-3 py-2">
        <div className="h-2 w-12 rounded bg-brand/80" />
        <div className="h-3 flex-1 rounded bg-zinc-800" />
        <div className="h-3 w-6 rounded bg-brand/60" />
      </div>
      <div className="grid flex-1 grid-cols-3 gap-2">
        {[1, 2, 3].map((slot) => (
          <div
            key={slot}
            className="flex flex-col justify-between rounded-lg border border-zinc-800/90 bg-zinc-900/80 p-2"
          >
            <div className="h-12 rounded bg-zinc-800/80" />
            <div className="mt-2 space-y-1">
              <div className="h-1.5 w-full rounded bg-zinc-500/50" />
              <div className="h-2 w-1/2 rounded bg-brand/75" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function MobileWireframeScene() {
  return (
    <div className="flex h-full flex-col justify-between gap-2 p-2.5">
      <div className="flex items-center justify-between rounded-md border border-zinc-800 bg-zinc-900/90 px-2 py-1.5">
        <div className="h-1.5 w-10 rounded bg-brand/85" />
        <div className="h-1.5 w-4 rounded bg-zinc-600" />
      </div>
      <div className="rounded-lg border border-brand/25 bg-zinc-900/90 p-2.5">
        <div className="h-2 w-16 rounded bg-white/75" />
        <div className="mt-1.5 h-1.5 w-full rounded bg-zinc-600/70" />
        <div className="mt-2 h-4 w-12 rounded bg-brand/75" />
      </div>
      <div className="space-y-1.5">
        {[1, 2].map((row) => (
          <div
            key={row}
            className="rounded-md border border-zinc-800 bg-zinc-900/80 px-2.5 py-2"
          >
            <div className="h-1.5 w-3/4 rounded bg-zinc-300/70" />
            <div className="mt-1 h-1 w-1/2 rounded bg-zinc-600/70" />
          </div>
        ))}
      </div>
      <div className="flex items-center justify-around rounded-md border border-zinc-800 bg-zinc-900/90 py-1.5">
        <span className="h-1.5 w-3 rounded bg-brand" />
        <span className="h-1.5 w-3 rounded bg-zinc-600" />
        <span className="h-1.5 w-3 rounded bg-zinc-600" />
      </div>
    </div>
  );
}

/**
 * Renders an authentic project screenshot (fully visible via object-contain) or wireframe preview.
 * Supports both 'desktop' browser frames and 'mobile' phone frames.
 */
export function ProjectPreviewCanvas({
  project,
  className = '',
  viewportLabel = '',
  variant = 'desktop',
}) {
  const accent = THEME_ACCENTS[project.previewTheme] || THEME_ACCENTS.ecommerce;
  const isMobile = variant === 'mobile';
  const activeImage = isMobile ? project.mobileImageUrl || project.imageUrl : project.imageUrl;

  if (isMobile) {
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden rounded-xl border border-zinc-800/90 bg-canvas p-3 sm:p-4 ${className}`}
      >
        <div
          className={`flex h-full aspect-[9/16] max-w-full flex-col overflow-hidden rounded-[1.35rem] border-2 border-zinc-700/90 bg-surface shadow-xl transition-transform duration-500 group-hover:scale-[1.03]`}
        >
          {/* Phone Notch & Status Header */}
          <div className="flex items-center justify-between border-b border-zinc-800/90 bg-surface px-3 py-1.5">
            <span className="text-[9px] font-medium text-zinc-400">Mobile</span>
            <span className="h-1.5 w-8 rounded-full bg-zinc-700" />
            <span className={`rounded px-1.5 py-0.5 text-[8px] font-medium ${accent.pill}`}>
              9:16
            </span>
          </div>

          {activeImage ? (
            <div className="relative flex-1 overflow-hidden bg-canvas-alt">
              <img
                src={activeImage}
                alt={`${project.title} mobile preview`}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-contain p-1"
              />
            </div>
          ) : (
            <div className={`relative flex-1 bg-gradient-to-br ${accent.bar}`}>
              <MobileWireframeScene />
            </div>
          )}

          {/* Home Indicator */}
          <div className="flex justify-center border-t border-zinc-800/80 bg-surface py-1.5">
            <span className="h-1 w-10 rounded-full bg-zinc-700" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-zinc-800/90 bg-canvas ${className}`}
    >
      {activeImage ? (
        <div className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${accent.bar} bg-canvas-alt`}>
          <img
            src={activeImage}
            alt={`${project.title} preview`}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-contain p-1.5 transition-transform duration-500 group-hover:scale-[1.02]"
          />
        </div>
      ) : (
        <div className="flex h-full flex-col transition-transform duration-500 group-hover:scale-[1.03]">
          {/* Browser Chrome */}
          <div className="flex items-center justify-between border-b border-zinc-800/90 bg-surface px-3.5 py-2">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-zinc-700" />
              <span className="h-2 w-2 rounded-full bg-zinc-700" />
              <span className="h-2 w-2 rounded-full bg-zinc-700" />
            </div>
            <span className="truncate rounded-md bg-canvas px-2.5 py-0.5 text-[10px] text-zinc-400">
              {project.slug}
            </span>
            <span
              className={`rounded-md border px-2 py-0.5 text-[10px] font-medium ${accent.pill}`}
            >
              {viewportLabel || project.projectType || 'Preview'}
            </span>
          </div>

          <div className={`relative flex-1 bg-gradient-to-br ${accent.bar}`}>
            <WireframeScene theme={project.previewTheme} />
          </div>
        </div>
      )}
    </div>
  );
}
