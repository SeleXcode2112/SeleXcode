import { useEffect } from 'react';

/**
 * Accessible backdrop-and-Escape modal wrapper shared across detail and preview dialogs.
 */
export function ModalDialog({ isOpen, label, onClose, maxWidth = 'max-w-xl', children }) {
  useEffect(() => {
    if (!isOpen) return undefined;
    function onKeyDown(e) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={label}
      onClick={onClose}
      className="fixed inset-0 z-[90] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`w-full max-h-[90dvh] overflow-y-auto ${maxWidth} rounded-2xl border border-zinc-800 bg-surface p-5 shadow-2xl sm:p-7`}
      >
        {children}
      </div>
    </div>
  );
}
