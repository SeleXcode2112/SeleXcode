import { apiRequest } from './apiClient';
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
  reset: () =>
    apiRequest('/cv', {
      method: 'DELETE',
    }),
};
