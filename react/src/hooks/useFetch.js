import { useEffect, useState } from 'react';

/**
 * Fetch remote data with graceful fallback data if the API is offline.
 */
export function useFetch(fetcher, fallbackData = []) {
  const [data, setData] = useState(fallbackData);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;

    fetcher()
      .then((res) => {
        if (!active) return;
        setData(res.data ?? fallbackData);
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
  }, [fetcher, fallbackData]);

  return { data, loading, error, setData };
}
