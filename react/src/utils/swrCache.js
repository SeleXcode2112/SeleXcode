const CACHE_PREFIX = 'selexcode_swr_';
const DEFAULT_TTL_MS = 1000 * 60 * 15;

export function readSwrCache(key, ttlMs = DEFAULT_TTL_MS) {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(`${CACHE_PREFIX}${key}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return null;
    if (ttlMs > 0 && Date.now() - (parsed.ts || 0) > ttlMs) {
      return null;
    }
    return parsed.data ?? null;
  } catch {
    return null;
  }
}

export function writeSwrCache(key, data) {
  if (typeof window === 'undefined' || data == null) return;
  try {
    const payload = JSON.stringify({ ts: Date.now(), data });
    if (payload.length > 2_500_000) return;
    window.localStorage.setItem(`${CACHE_PREFIX}${key}`, payload);
  } catch {
    // Ignore storage quota or private-browsing errors
  }
}

export function clearSwrCache(key) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(`${CACHE_PREFIX}${key}`);
  } catch {
    // Ignore storage errors
  }
}
