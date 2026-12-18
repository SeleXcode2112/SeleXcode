export const API_BASE_URL = (
  import.meta.env.VITE_API_URL || (import.meta.env.DEV ? 'http://localhost:5000/api' : '/api')
).replace(/\/+$/, '');

function fallbackStatusMessage(status) {
  if (status === 401) return 'Please sign in to continue.';
  if (status === 403) return 'You do not have permission to perform this action.';
  if (status === 404) return 'The requested item could not be found.';
  if (status === 413) return 'The uploaded file is too large. Please choose a smaller file.';
  if (status === 429) return 'Too many attempts. Please wait a moment and try again.';
  if (status >= 500) return 'Service is temporarily unavailable. Please try again in a moment.';
  return 'Something went wrong. Please check your details and try again.';
}

/**
 * Lightweight fetch wrapper with friendly error handling, Bearer auth, and 401 invalidation.
 */
export async function apiRequest(endpoint, options = {}) {
  const token = localStorage.getItem('selexcode_token');
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  };

  let response;
  try {
    response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });
  } catch {
    throw new Error('Unable to connect right now. Please check your internet connection and try again.');
  }

  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    if (
      response.status === 401 &&
      token &&
      endpoint !== '/auth/login' &&
      endpoint !== '/auth/password' &&
      typeof window !== 'undefined'
    ) {
      window.dispatchEvent(new CustomEvent('selexcode:unauthorized'));
    }
    throw new Error(payload.message || fallbackStatusMessage(response.status));
  }

  return payload;
}
