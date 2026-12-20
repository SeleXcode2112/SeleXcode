import { useEffect, useState } from 'react';

/**
 * Fetch remote data with instant SWR cache hydration and graceful fallback if offline.
 */
export function useFetch(fetcher, fallbackData = [], { allowEmpty = false } = {}) {
  const [data, setData] = useState(() => {
    const cached = typeof fetcher?.getCached === 'function' ? fetcher.getCached() : null;
    if (Array.isArray(cached) && (cached.length > 0 || allowEmpty)) {
      return cached;
    }
    return fallbackData;
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;

    fetcher()
      .then((res) => {
        if (!active) return;
        const incoming = res.data;
        const useFallback =
          Array.isArray(incoming) && incoming.length === 0 && !allowEmpty;
        setData(useFallback ? fallbackData : (incoming ?? fallbackData));
        setError(null);
      })
      .catch((err) => {
        if (!active) return;
        setError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [fetcher, fallbackData, allowEmpty]);

  return { data, loading, error, setData };
}
