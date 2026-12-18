import loaderGif from '../../assets/SeleXcode-loader.gif';

const sizeClasses = {
  sm: 'h-20 w-20',
  md: 'h-32 w-32',
  lg: 'h-44 w-44',
};

/**
 * SeleXcode animated loader using the brand GIF on a matching pure-black surface.
 */
export function Loader({
  fullScreen = false,
  size = 'md',
  label = '',
  className = '',
}) {
  const content = (
    <div className={`flex flex-col items-center justify-center gap-3 ${className}`}>
      <div className="overflow-hidden rounded-full bg-black p-2 shadow-xl shadow-black/20 ring-1 ring-brand/20">
        <img
          src={loaderGif}
          alt="Loading SeleXcode"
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
