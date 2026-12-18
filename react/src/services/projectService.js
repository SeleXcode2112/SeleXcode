import { apiRequest } from './apiClient';

let cachedList = null;
const cachedDetails = new Map();

function invalidateCache() {
  cachedList = null;
  cachedDetails.clear();
}

export const projectService = {
  getCachedList: () => cachedList,
  getCachedDetail: (idOrSlug) => {
    const key = String(idOrSlug || '').toLowerCase();
    if (cachedDetails.has(key)) return cachedDetails.get(key);
    if (Array.isArray(cachedList)) {
      return cachedList.find(
        (p) =>
          String(p._id || '').toLowerCase() === key ||
          String(p.slug || '').toLowerCase() === key
      );
    }
    return null;
  },
  list: async (params = {}) => {
    const query = new URLSearchParams(params).toString();
    const res = await apiRequest(`/projects${query ? `?${query}` : ''}`);
    if (!query && Array.isArray(res?.data)) {
      cachedList = res.data;
    }
    return res;
  },
  getByIdOrSlug: async (idOrSlug) => {
    const res = await apiRequest(`/projects/${encodeURIComponent(idOrSlug)}`);
    if (res?.data) {
      cachedDetails.set(String(idOrSlug).toLowerCase(), res.data);
      if (res.data.slug) cachedDetails.set(res.data.slug.toLowerCase(), res.data);
      if (res.data._id) cachedDetails.set(String(res.data._id).toLowerCase(), res.data);
    }
    return res;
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
