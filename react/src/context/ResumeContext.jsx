import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { siteConfig } from '../data/siteConfig';
import { API_BASE_URL } from '../services/apiClient';
import { resumeService } from '../services/portfolioService';
import { readSwrCache, writeSwrCache } from '../utils/swrCache';

const CV_META_CACHE_KEY = 'cv_meta_v1';
const ResumeContext = createContext(null);

function normalizeCvState(data) {
  if (data?.isCustom || data?.url) {
    return {
      url: data.url || '',
      filename: data.filename || siteConfig.cvFilename,
      isCustom: true,
      updatedAt: data.updatedAt || String(Date.now()),
    };
  }
  return {
    url: siteConfig.cvUrl,
    filename: siteConfig.cvFilename,
    isCustom: false,
    updatedAt: null,
  };
}

function buildDownloadInfo(state) {
  const isExternal = Boolean(state.isCustom && /^https?:\/\//i.test(state.url || ''));
  let downloadUrl = state.url || siteConfig.cvUrl;

  if (state.isCustom && !isExternal) {
    const version = encodeURIComponent(state.updatedAt || 'latest');
    downloadUrl = `${API_BASE_URL}/cv/download?v=${version}`;
  }

  return { downloadUrl, isExternal };
}

export function ResumeProvider({ children }) {
  const initialMeta = readSwrCache(CV_META_CACHE_KEY);
  const [cv, setCv] = useState(() => normalizeCvState(initialMeta));
  const [loading, setLoading] = useState(true);
  const [blobUrl, setBlobUrl] = useState('');
  const cvRef = useRef(normalizeCvState(initialMeta));
  const blobUrlRef = useRef('');
  const blobPromiseRef = useRef(null);
  const metaPromiseRef = useRef(null);
  const lastFetchedAtRef = useRef(0);

  useEffect(() => {
    cvRef.current = cv;
  }, [cv]);

  const revokeBlob = useCallback(() => {
    if (blobUrlRef.current) {
      URL.revokeObjectURL(blobUrlRef.current);
      blobUrlRef.current = '';
    }
    blobPromiseRef.current = null;
    setBlobUrl('');
  }, []);

  const applyPayload = useCallback(
    (data) => {
      writeSwrCache(CV_META_CACHE_KEY, data || { isCustom: false, url: '', filename: '' });
      const next = normalizeCvState(data);
      const prev = cvRef.current;
      if (
        prev.isCustom === next.isCustom &&
        prev.url === next.url &&
        prev.filename === next.filename &&
        prev.updatedAt === next.updatedAt
      ) {
        return next;
      }
      revokeBlob();
      cvRef.current = next;
      setCv(next);
      return next;
    },
    [revokeBlob]
  );

  const refresh = useCallback(async () => {
    if (metaPromiseRef.current) return metaPromiseRef.current;
    lastFetchedAtRef.current = Date.now();
    const req = resumeService
      .get()
      .then((res) => {
        applyPayload(res?.data);
        return res?.data;
      })
      .catch(() => null)
      .finally(() => {
        setLoading(false);
        metaPromiseRef.current = null;
      });
    metaPromiseRef.current = req;
    return req;
  }, [applyPayload]);

  useEffect(() => {
    refresh();

    function onFocus() {
      if (Date.now() - lastFetchedAtRef.current > 10_000) {
        refresh();
      }
    }

    function onStorage(e) {
      if (e.key === `selexcode_swr_${CV_META_CACHE_KEY}` && e.newValue) {
        try {
          const parsed = JSON.parse(e.newValue);
          if (parsed?.data) applyPayload(parsed.data);
        } catch {
          // Ignore malformed storage payload
        }
      }
    }

    window.addEventListener('focus', onFocus);
    window.addEventListener('storage', onStorage);
    return () => {
      window.removeEventListener('focus', onFocus);
      window.removeEventListener('storage', onStorage);
    };
  }, [applyPayload, refresh]);

  useEffect(() => () => revokeBlob(), [revokeBlob]);

  const updateCv = useCallback(
    async (payload) => {
      const res = await resumeService.update(payload);
      revokeBlob();
      applyPayload(res?.data);
      return res?.data;
    },
    [applyPayload, revokeBlob]
  );

  const resetCv = useCallback(async () => {
    const res = await resumeService.reset();
    revokeBlob();
    applyPayload(res?.data);
    return res?.data;
  }, [applyPayload, revokeBlob]);

  const downloadInfo = useMemo(() => buildDownloadInfo(cv), [cv]);

  const ensureDownloadedBlobUrl = useCallback(async () => {
    if (metaPromiseRef.current) {
      await metaPromiseRef.current;
    }

    const activeState = cvRef.current;
    const info = buildDownloadInfo(activeState);
    if (info.isExternal) {
      return { blobUrl: '', filename: activeState.filename, isExternal: true, fallbackUrl: info.downloadUrl };
    }

    if (blobUrlRef.current) {
      return { blobUrl: blobUrlRef.current, filename: activeState.filename, isExternal: false, fallbackUrl: info.downloadUrl };
    }

    if (!blobPromiseRef.current) {
      const targetUrl = info.downloadUrl;
      blobPromiseRef.current = fetch(targetUrl)
        .then((res) => {
          if (!res.ok) throw new Error('CV fetch failed');
          return res.blob();
        })
        .then((blob) => {
          const nextUrl = URL.createObjectURL(blob);
          blobUrlRef.current = nextUrl;
          setBlobUrl(nextUrl);
          return nextUrl;
        })
        .catch(() => '')
        .finally(() => {
          blobPromiseRef.current = null;
        });
    }

    const readyUrl = await blobPromiseRef.current;
    return {
      blobUrl: readyUrl,
      filename: cvRef.current.filename,
      isExternal: false,
      fallbackUrl: buildDownloadInfo(cvRef.current).downloadUrl,
    };
  }, []);

  // Warm the local blob:// URL right after CV metadata resolves so clicks open the Save dialog instantly
  useEffect(() => {
    if (loading || downloadInfo.isExternal) return undefined;
    const timer = window.setTimeout(() => {
      ensureDownloadedBlobUrl();
    }, 150);
    return () => window.clearTimeout(timer);
  }, [loading, downloadInfo.isExternal, downloadInfo.downloadUrl, ensureDownloadedBlobUrl]);

  return (
    <ResumeContext.Provider
      value={{
        ...cv,
        ...downloadInfo,
        blobUrl,
        ensureDownloadedBlobUrl,
        loading,
        refresh,
        updateCv,
        resetCv,
      }}
    >
      {children}
    </ResumeContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useResume() {
  const ctx = useContext(ResumeContext);
  if (!ctx) {
    throw new Error('useResume must be used inside ResumeProvider');
  }
  return ctx;
}
