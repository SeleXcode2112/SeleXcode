import loaderWebp from '../../assets/SeleXcode-loader.webp';

// Warm the browser image cache once on startup so the loader paints instantly when shown
if (typeof window !== 'undefined') {
  const preload = new Image();
  preload.src = loaderWebp;
}

const sizeClasses = {
  sm: 'h-20 w-20',
  md: 'h-32 w-32',
  lg: 'h-44 w-44',
};

/**
 * SeleXcode animated loader using the original brand animation (optimized animated WebP).
 */
export function Loader({
  fullScreen = false,
  size = 'md',
  label = '',
  className = '',
}) {
  const content = (
    <div className={`flex flex-col items-center justify-center gap-3 ${className}`}>
      <div className="overflow-hidden rounded-full bg-black p-2 shadow-xl shadow-black/20 ring-1 ring-brand/30">
        <img
          src={loaderWebp}
          alt="Loading SeleXcode"
          width={240}
          height={209}
          fetchPriority="high"
          decoding="sync"
          className={`${sizeClasses[size] || sizeClasses.md} select-none object-contain`}
        />
      </div>
      {label && (
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand">
          {label}
        </p>
      )}
    </div>
  );

  if (fullScreen) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="fixed inset-0 z-[100] flex items-center justify-center bg-canvas transition-colors duration-200"
      >
        {content}
      </div>
    );
  }

  return (
    <div role="status" aria-live="polite" className="flex items-center justify-center py-12">
      {content}
    </div>
  );
}
