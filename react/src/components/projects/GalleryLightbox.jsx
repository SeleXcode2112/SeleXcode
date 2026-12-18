import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { ProjectPreviewCanvas } from './ProjectPreviewCanvas';

export function GalleryLightbox({ items, activeIndex, project, onClose, onNavigate }) {
  const isOpen = activeIndex !== null && items[activeIndex];

  useEffect(() => {
    if (!isOpen) return undefined;

    function handleKey(e) {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((activeIndex + 1) % items.length);
      if (e.key === 'ArrowLeft') onNavigate((activeIndex - 1 + items.length) % items.length);
    }

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, activeIndex, items.length, onClose, onNavigate]);

  if (!isOpen) return null;

  const item = items[activeIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${item.title} preview`}
      onClick={onClose}
      className="fixed inset-0 z-[90] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90dvh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-zinc-800 bg-surface p-5 shadow-2xl sm:p-6"
      >
        <div className="flex items-center justify-between gap-4 border-b border-zinc-800 pb-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-brand">
              {item.viewport}
            </span>
            <h3 className="text-lg font-bold text-white">{item.title}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close lightbox"
            className="rounded-lg border border-zinc-700 bg-canvas-alt p-2 text-zinc-300 transition hover:border-brand hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 flex justify-center">
          <ProjectPreviewCanvas
            project={project}
            viewportLabel={item.viewport}
            variant={item.variant}
            fit="contain"
            className={
              item.variant === 'mobile'
                ? 'h-[65vh] max-h-[540px] w-full max-w-sm'
                : 'aspect-[16/10] max-h-[70vh] w-full'
            }
          />
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-muted">{item.caption}</p>

          {items.length > 1 && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onNavigate((activeIndex - 1 + items.length) % items.length)}
                aria-label="Previous preview"
                className="rounded-lg border border-zinc-700 bg-canvas-alt p-2 text-zinc-300 transition hover:border-brand hover:text-white"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="text-xs text-muted">
                {activeIndex + 1} / {items.length}
              </span>
              <button
                type="button"
                onClick={() => onNavigate((activeIndex + 1) % items.length)}
                aria-label="Next preview"
                className="rounded-lg border border-zinc-700 bg-canvas-alt p-2 text-zinc-300 transition hover:border-brand hover:text-white"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
