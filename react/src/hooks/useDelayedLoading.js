import { useEffect, useState } from 'react';

/**
 * Delays showing loading UI so fast responses appear directly without a spinner flash,
 * surfacing the loader only when loading exceeds `delayMs` (e.g., slow or unreachable backend).
 */
export function useDelayedLoading(isLoading, delayMs = 1200) {
  const [showLoader, setShowLoader] = useState(false);

  useEffect(() => {
    if (!isLoading) return undefined;
    const timer = setTimeout(() => setShowLoader(true), delayMs);
    return () => clearTimeout(timer);
  }, [isLoading, delayMs]);

  return isLoading && showLoader;
}
