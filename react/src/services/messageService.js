import { apiRequest } from './apiClient';

const SESSION_KEY = 'selexcode_admin_messages_v1';
let memoryMessages = null;
let inFlightMessages = null;

function readSessionMessages() {
  if (Array.isArray(memoryMessages)) return memoryMessages;
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.sessionStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      memoryMessages = parsed;
      return parsed;
    }
  } catch {
    // Ignore storage access errors
  }
  return null;
}

function writeSessionMessages(list) {
  memoryMessages = list;
  if (typeof window === 'undefined' || !Array.isArray(list)) return;
  try {
    window.sessionStorage.setItem(SESSION_KEY, JSON.stringify(list));
  } catch {
    // Ignore storage quota errors
  }
}

export function clearMessageCache() {
  memoryMessages = null;
  inFlightMessages = null;
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.removeItem(SESSION_KEY);
  } catch {
    // Ignore storage access errors
  }
}

export const messageService = {
  getCached: () => readSessionMessages(),
  clearCache: clearMessageCache,
  submit: (payload) =>
    apiRequest('/messages', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  list: () => {
    if (inFlightMessages) return inFlightMessages;
    inFlightMessages = apiRequest('/messages')
      .then((res) => {
        if (Array.isArray(res?.data)) {
          writeSessionMessages(res.data);
        }
        return res;
      })
      .finally(() => {
        inFlightMessages = null;
      });
    return inFlightMessages;
  },
  update: async (id, data) => {
    const res = await apiRequest(`/messages/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    });
    clearMessageCache();
    return res;
  },
  markRead: async (id, isRead = true) => {
    const res = await apiRequest(`/messages/${id}/read`, {
      method: 'PATCH',
      body: JSON.stringify({ isRead }),
    });
    clearMessageCache();
    return res;
  },
  remove: async (id) => {
    const res = await apiRequest(`/messages/${id}`, {
      method: 'DELETE',
    });
    clearMessageCache();
    return res;
  },
};
