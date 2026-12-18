import { Monitor, Smartphone } from 'lucide-react';

const THEME_ACCENTS = {
  amazon: 'from-amber-500/20 via-orange-500/10 to-transparent',
  apple: 'from-zinc-400/15 via-zinc-500/10 to-transparent',
  netflix: 'from-rose-500/20 via-orange-500/10 to-transparent',
  youtube: 'from-red-500/20 via-orange-500/10 to-transparent',
  ecommerce: 'from-brand/20 via-orange-500/10 to-transparent',
  dashboard: 'from-orange-500/20 via-amber-400/10 to-transparent',
  forum: 'from-brand/20 via-amber-500/10 to-transparent',
  garage: 'from-orange-600/20 via-zinc-700/15 to-transparent',
  chatgpt: 'from-emerald-500/20 via-brand/10 to-transparent',
};

function EmptyScreenshotFrame({ title, label, isMobile = false, accentClass }) {
  const Icon = isMobile ? Smartphone : Monitor;
  return (
    <div
      className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br ${accentClass} p-4 text-center`}
    >
      <div className="rounded-xl border border-brand/30 bg-brand/10 p-2.5 text-brand">
        <Icon className="h-5 w-5" />
      </div>
      <p className="mt-2.5 line-clamp-1 text-xs font-semibold text-white">{title}</p>
      <p className="mt-1 text-[11px] text-muted">{label || 'Screenshot not uploaded yet'}</p>
    </div>
  );
}

/**
 * Renders an authentic project screenshot (fully visible via object-contain) or clean empty frame.
 * Supports both 'desktop' and 'mobile' phone-bezel viewports without fake wireframe skeletons.
 */
export function ProjectPreviewCanvas({
  project,
  className = '',
  viewportLabel = '',
  variant = 'desktop',
  fit = 'auto',
}) {
  const accentClass = THEME_ACCENTS[project.previewTheme] || THEME_ACCENTS.ecommerce;
  const isMobile = variant === 'mobile';
  const activeImage = isMobile ? project.mobileImageUrl || project.imageUrl : project.imageUrl;
  const isContainOnly = fit === 'contain';

  if (isMobile) {
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden rounded-xl border border-zinc-800/90 bg-canvas p-1.5 sm:p-4 ${className}`}
      >
        <div className="flex aspect-[9/16] h-full max-w-full flex-col overflow-hidden rounded-[1.35rem] border-2 border-zinc-700/90 bg-surface shadow-xl transition-transform duration-500 group-hover:scale-[1.03]">
          <div className="flex items-center justify-between border-b border-zinc-800/90 bg-surface px-3 py-1.5">
            <span className="text-[9px] font-medium text-zinc-400">Mobile</span>
            <span className="h-1.5 w-8 rounded-full bg-zinc-700" />
            <span className="text-[8px] font-semibold text-brand">9:16</span>
          </div>

          {activeImage ? (
            <div className="relative flex-1 overflow-hidden bg-canvas-alt">
              <img
                src={activeImage}
                alt={`${project.title} mobile preview`}
                loading="lazy"
                decoding="async"
                className={`h-full w-full ${
                  isContainOnly
                    ? 'object-contain p-1'
                    : 'object-cover object-top sm:object-contain sm:p-1'
                }`}
              />
            </div>
          ) : (
            <div className="relative flex-1 bg-canvas-alt">
              <EmptyScreenshotFrame
                title={project.title}
                label="Mobile view pending"
                isMobile
                accentClass={accentClass}
              />
            </div>
          )}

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
        <div
          className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${accentClass} bg-canvas-alt`}
        >
          <img
            src={activeImage}
            alt={`${project.title} preview`}
            loading="lazy"
            decoding="async"
            className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.02] ${
              isContainOnly
                ? 'object-contain p-1.5'
                : 'object-cover object-top sm:object-contain sm:p-1.5'
            }`}
          />
        </div>
      ) : (
        <EmptyScreenshotFrame
          title={project.title}
          label={viewportLabel || project.projectType || 'Screenshot pending'}
          accentClass={accentClass}
        />
      )}
    </div>
  );
}
