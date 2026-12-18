export const API_BASE_URL = (
  import.meta.env.VITE_API_URL || (import.meta.env.DEV ? 'http://localhost:5000/api' : '/api')
).replace(/\/+$/, '');

/**
 * Lightweight fetch wrapper with JSON parsing, Bearer auth, and 401 session invalidation hook.
 */
export async function apiRequest(endpoint, options = {}) {
  const token = localStorage.getItem('selexcode_token');
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  };

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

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
    throw new Error(payload.message || `Request failed (${response.status})`);
  }

  return payload;
}
