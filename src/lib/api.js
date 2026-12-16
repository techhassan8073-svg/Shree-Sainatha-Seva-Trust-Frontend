const BASE = (import.meta.env.VITE_API_URL || 'http://localhost:4000').replace(/\/$/, '');
const TOKEN_KEY = 'sst_admin_token';

export const auth = {
  get token() { return localStorage.getItem(TOKEN_KEY); },
  set(token) { localStorage.setItem(TOKEN_KEY, token); },
  clear() { localStorage.removeItem(TOKEN_KEY); },
};

export class ApiError extends Error {
  constructor(message, status) { super(message); this.status = status; }
}

async function request(path, { method = 'GET', body, admin = false, raw = false } = {}) {
  const headers = {};
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  if (admin && auth.token) headers.Authorization = `Bearer ${auth.token}`;
  let res;
  try {
    res = await fetch(`${BASE}${path}`, { method, headers, body: body !== undefined ? JSON.stringify(body) : undefined });
  } catch {
    throw new ApiError('network', 0);
  }
  if (res.status === 401 && admin) {
    auth.clear();
    window.dispatchEvent(new Event('sst:logout'));
  }
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new ApiError(data.error || `Request failed (${res.status})`, res.status);
  }
  return raw ? res : res.json();
}

const qs = (params) => {
  const s = new URLSearchParams(Object.entries(params).filter(([, v]) => v !== '' && v != null)).toString();
  return s ? `?${s}` : '';
};

export const api = {
  // public
  createDonation: (data) => request('/api/donations', { method: 'POST', body: data }),
  stats: () => request('/api/stats'),
  recentDonors: () => request('/api/donors/recent'),
  sevas: () => request('/api/sevas'),

  // admin
  login: (username, password) => request('/api/auth/login', { method: 'POST', body: { username, password } }),
  admins: () => request('/api/admin/admins', { admin: true }),
  createAdmin: (data) => request('/api/admin/admins', { method: 'POST', body: data, admin: true }),
  deleteAdmin: (id) => request(`/api/admin/admins/${id}`, { method: 'DELETE', admin: true }),
  me: () => request('/api/auth/me', { admin: true }),
  summary: () => request('/api/admin/summary', { admin: true }),
  donations: (filters) => request(`/api/admin/donations${qs(filters)}`, { admin: true }),
  updateDonation: (id, data) => request(`/api/admin/donations/${id}`, { method: 'PATCH', body: data, admin: true }),
  deleteDonation: (id) => request(`/api/admin/donations/${id}`, { method: 'DELETE', admin: true }),
  getDonation: (id) => request(`/api/admin/donations/${id}`, { admin: true }),
  async exportCsv(filters) {
    const res = await request(`/api/admin/donations/export.csv${qs(filters)}`, { admin: true, raw: true });
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = Object.assign(document.createElement('a'), {
      href: url, download: `donations-${new Date().toISOString().slice(0, 10)}.csv`,
    });
    a.click();
    URL.revokeObjectURL(url);
  },
  settings: () => request('/api/admin/settings', { admin: true }),
  saveSettings: (data) => request('/api/admin/settings', { method: 'PUT', body: data, admin: true }),
  changePassword: (data) => request('/api/admin/password', { method: 'POST', body: data, admin: true }),
  adminSevas: () => request('/api/admin/sevas', { admin: true }),
  createSeva: (data) => request('/api/admin/sevas', { method: 'POST', body: data, admin: true }),
  updateSeva: (id, data) => request(`/api/admin/sevas/${id}`, { method: 'PUT', body: data, admin: true }),
  deleteSeva: (id) => request(`/api/admin/sevas/${id}`, { method: 'DELETE', admin: true }),
};
