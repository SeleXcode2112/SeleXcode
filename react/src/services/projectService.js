import { apiRequest } from './apiClient';

export const projectService = {
  list: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return apiRequest(`/projects${query ? `?${query}` : ''}`);
  },
  getByIdOrSlug: (idOrSlug) => apiRequest(`/projects/${idOrSlug}`),
  create: (data) =>
    apiRequest('/projects', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  update: (id, data) =>
    apiRequest(`/projects/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  remove: (id) =>
    apiRequest(`/projects/${id}`, {
      method: 'DELETE',
    }),
};
