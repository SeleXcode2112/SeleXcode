import { apiRequest } from './apiClient';

function createResourceService(resourcePath) {
  return {
    list: () => apiRequest(`/${resourcePath}`),
    create: (data) =>
      apiRequest(`/${resourcePath}`, {
        method: 'POST',
        body: JSON.stringify(data),
      }),
    update: (id, data) =>
      apiRequest(`/${resourcePath}/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data),
      }),
    remove: (id) =>
      apiRequest(`/${resourcePath}/${id}`, {
        method: 'DELETE',
      }),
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
