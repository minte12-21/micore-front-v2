import { API } from '@/lib/api';

const KEY = 'micore_admin_token';
export const getToken = () => { try { return sessionStorage.getItem(KEY) || ''; } catch { return ''; } };
export const setToken = (t) => { try { sessionStorage.setItem(KEY, t); } catch {} };
export const clearToken = () => { try { sessionStorage.removeItem(KEY); } catch {} };

// fetch to /api/admin/... with the login token
export function adminFetch(path, opts = {}) {
  return fetch(`${API}/api/admin${path}`, { ...opts, headers: { ...(opts.headers || {}), Authorization: `Bearer ${getToken()}` } });
}
