import { apiRequest } from './apiClient';
import { clearSwrCache, readSwrCache, writeSwrCache } from '../utils/swrCache';

const PROJECTS_CACHE_KEY = 'projects_v1';
let cachedList = null;
let inFlightList = null;
const cachedDetails = new Map();
const inFlightDetails = new Map();

function invalidateCache() {
  cachedList = null;
  inFlightList = null;
  cachedDetails.clear();
  inFlightDetails.clear();
  clearSwrCache(PROJECTS_CACHE_KEY);
}

export const projectService = {
  getCachedList: () => {
    if (Array.isArray(cachedList) && cachedList.length > 0) return cachedList;
    const persisted = readSwrCache(PROJECTS_CACHE_KEY);
    if (Array.isArray(persisted) && persisted.length > 0) {
      cachedList = persisted;
      return persisted;
    }
    return cachedList;
  },
  getCachedDetail: (idOrSlug) => {
    const key = String(idOrSlug || '').toLowerCase();
    if (cachedDetails.has(key)) return cachedDetails.get(key);
    const list = projectService.getCachedList();
    if (Array.isArray(list)) {
      return list.find(
        (p) =>
          String(p._id || '').toLowerCase() === key ||
          String(p.slug || '').toLowerCase() === key
      );
    }
    return null;
  },
  list: async (params = {}) => {
    const query = new URLSearchParams(params).toString();
    if (!query && inFlightList) return inFlightList;

    const promise = apiRequest(`/projects${query ? `?${query}` : ''}`)
      .then((res) => {
        if (!query && Array.isArray(res?.data)) {
          cachedList = res.data;
          writeSwrCache(PROJECTS_CACHE_KEY, res.data);
        }
        return res;
      })
      .finally(() => {
        if (!query) inFlightList = null;
      });

    if (!query) inFlightList = promise;
    return promise;
  },
  getByIdOrSlug: async (idOrSlug) => {
    const key = String(idOrSlug || '').toLowerCase();
    if (inFlightDetails.has(key)) return inFlightDetails.get(key);

    const promise = apiRequest(`/projects/${encodeURIComponent(idOrSlug)}`)
      .then((res) => {
        if (res?.data) {
          cachedDetails.set(key, res.data);
          if (res.data.slug) cachedDetails.set(res.data.slug.toLowerCase(), res.data);
          if (res.data._id) cachedDetails.set(String(res.data._id).toLowerCase(), res.data);
        }
        return res;
      })
      .finally(() => {
        inFlightDetails.delete(key);
      });

    inFlightDetails.set(key, promise);
    return promise;
  },
  create: async (data) => {
    const res = await apiRequest('/projects', {
      method: 'POST',
      body: JSON.stringify(data),
    });
    invalidateCache();
    return res;
  },
  update: async (id, data) => {
    const res = await apiRequest(`/projects/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
    invalidateCache();
    return res;
  },
  remove: async (id) => {
    const res = await apiRequest(`/projects/${id}`, {
      method: 'DELETE',
    });
    invalidateCache();
    return res;
  },
};
