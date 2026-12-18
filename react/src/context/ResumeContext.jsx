import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { siteConfig } from '../data/siteConfig';
import { resumeService } from '../services/portfolioService';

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
        updatedAt: data.updatedAt || null,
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
    return () => {
      active = false;
    };
  }, [applyPayload]);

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

  return (
    <ResumeContext.Provider
      value={{
        ...cv,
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
