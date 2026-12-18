import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { siteConfig } from '../data/siteConfig';
import { resumeService } from '../services/portfolioService';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
const ResumeContext = createContext(null);

export function ResumeProvider({ children }) {
  const [cv, setCv] = useState({
    url: siteConfig.cvUrl,
    filename: siteConfig.cvFilename,
    isCustom: false,
    updatedAt: null,
  });
  const [loading, setLoading] = useState(true);

  const applyPayload = useCallback((data) => {
    if (data?.url) {
      setCv({
        url: data.url,
        filename: data.filename || siteConfig.cvFilename,
        isCustom: true,
        updatedAt: data.updatedAt || String(Date.now()),
      });
    } else {
      setCv({
        url: siteConfig.cvUrl,
        filename: siteConfig.cvFilename,
        isCustom: false,
        updatedAt: null,
      });
    }
  }, []);

  const refresh = useCallback(async () => {
    try {
      const res = await resumeService.get();
      applyPayload(res?.data);
      return res?.data;
    } catch {
      return null;
    } finally {
      setLoading(false);
    }
  }, [applyPayload]);

  useEffect(() => {
    let active = true;
    resumeService
      .get()
      .then((res) => {
        if (active) applyPayload(res?.data);
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });

    function onFocus() {
      refresh();
    }
    window.addEventListener('focus', onFocus);

    return () => {
      active = false;
      window.removeEventListener('focus', onFocus);
    };
  }, [applyPayload, refresh]);

  const updateCv = useCallback(
    async (payload) => {
      const res = await resumeService.update(payload);
      applyPayload(res?.data);
      return res?.data;
    },
    [applyPayload]
  );

  const resetCv = useCallback(async () => {
    const res = await resumeService.reset();
    applyPayload(res?.data);
    return res?.data;
  }, [applyPayload]);

  const downloadInfo = useMemo(() => {
    const isExternal = Boolean(cv.isCustom && /^https?:\/\//i.test(cv.url || ''));
    let downloadUrl = cv.url || siteConfig.cvUrl;

    if (cv.isCustom && cv.url?.startsWith('data:')) {
      const version = encodeURIComponent(cv.updatedAt || 'latest');
      downloadUrl = `${API_BASE_URL}/cv/download?v=${version}`;
    }

    return {
      downloadUrl,
      isExternal,
    };
  }, [cv.isCustom, cv.updatedAt, cv.url]);

  return (
    <ResumeContext.Provider
      value={{
        ...cv,
        ...downloadInfo,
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
