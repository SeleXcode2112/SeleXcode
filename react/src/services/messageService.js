import { apiRequest } from './apiClient';

export const messageService = {
  submit: (payload) =>
    apiRequest('/messages', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  list: () => apiRequest('/messages'),
  update: (id, data) =>
    apiRequest(`/messages/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    }),
  markRead: (id, isRead = true) =>
    apiRequest(`/messages/${id}/read`, {
      method: 'PATCH',
      body: JSON.stringify({ isRead }),
    }),
  remove: (id) =>
    apiRequest(`/messages/${id}`, {
      method: 'DELETE',
    }),
};
