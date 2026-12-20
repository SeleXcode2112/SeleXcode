import { API_BASE_URL, apiRequest } from './apiClient';
import { clearSwrCache, readSwrCache, writeSwrCache } from '../utils/swrCache';

function createResourceService(resourcePath) {
  const cacheKey = `${resourcePath}_v1`;
  let memoryCache = null;
  let inFlightList = null;

  const list = () => {
    if (inFlightList) return inFlightList;
    inFlightList = apiRequest(`/${resourcePath}`)
      .then((res) => {
        if (Array.isArray(res?.data)) {
          memoryCache = res.data;
          writeSwrCache(cacheKey, res.data);
        }
        return res;
      })
      .finally(() => {
        inFlightList = null;
      });
    return inFlightList;
  };

  list.getCached = () => {
    if (Array.isArray(memoryCache) && memoryCache.length > 0) return memoryCache;
    const persisted = readSwrCache(cacheKey);
    if (Array.isArray(persisted) && persisted.length > 0) {
      memoryCache = persisted;
      return persisted;
    }
    return null;
  };

  function invalidate() {
    memoryCache = null;
    inFlightList = null;
    clearSwrCache(cacheKey);
  }

  return {
    list,
    create: async (data) => {
      const res = await apiRequest(`/${resourcePath}`, {
        method: 'POST',
        body: JSON.stringify(data),
      });
      invalidate();
      return res;
    },
    update: async (id, data) => {
      const res = await apiRequest(`/${resourcePath}/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data),
      });
      invalidate();
      return res;
    },
    remove: async (id) => {
      const res = await apiRequest(`/${resourcePath}/${id}`, {
        method: 'DELETE',
      });
      invalidate();
      return res;
    },
  };
}

export const skillService = createResourceService('skills');
export const experienceService = createResourceService('experience');
export const serviceItemService = createResourceService('services');
export const testimonialService = createResourceService('testimonials');
export const contactInfoService = createResourceService('contact-info');

export const resumeService = {
  get: () => apiRequest('/cv', { cache: 'no-store' }),
  update: (data) =>
    apiRequest('/cv', {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  updateFile: (file, filename, onProgress) =>
    new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      const targetName = filename || file?.name || 'Solomon-Tareke-CV.pdf';
      const formData = new FormData();
      formData.append('filename', targetName);
      formData.append('file', file, targetName);

      xhr.open('PUT', `${API_BASE_URL}/cv/file`);

      const token = localStorage.getItem('selexcode_token');
      if (token) {
        xhr.setRequestHeader('Authorization', `Bearer ${token}`);
      }

      if (typeof onProgress === 'function') {
        xhr.upload.onprogress = (event) => {
          if (event.lengthComputable && event.total > 0) {
            onProgress(Math.round((event.loaded / event.total) * 100));
          }
        };
      }

      xhr.onload = () => {
        let payload = {};
        try {
          payload = JSON.parse(xhr.responseText || '{}');
        } catch {
          // Non-JSON error response
        }
        if (xhr.status >= 200 && xhr.status < 300) {
          resolve(payload);
          return;
        }
        if (xhr.status === 401 && token && typeof window !== 'undefined') {
          window.dispatchEvent(new CustomEvent('selexcode:unauthorized'));
        }
        reject(new Error(payload.message || 'Unable to upload CV right now. Please try again.'));
      };

      xhr.onerror = () => {
        reject(new Error('Unable to connect right now. Please check your internet connection and try again.'));
      };

      xhr.send(formData);
    }),
  reset: () =>
    apiRequest('/cv', {
      method: 'DELETE',
    }),
};
