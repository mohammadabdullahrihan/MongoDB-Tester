const API_BASE = import.meta.env.VITE_API_URL || '';

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(data.error || data.message || `Request failed (${res.status})`);
  }

  return data;
}

export const api = {
  getStatus: () => request('/api/status'),
  testConnection: (connectionString) =>
    request('/api/test-connection', {
      method: 'POST',
      body: JSON.stringify({ connectionString }),
    }),
  disconnect: () =>
    request('/api/disconnect', { method: 'POST' }),
  createDemoData: () =>
    request('/api/create-demo-data', { method: 'POST' }),
  getDocuments: (collection) =>
    request(`/api/documents${collection ? `?collection=${encodeURIComponent(collection)}` : ''}`),
  insert: (body) =>
    request('/api/insert', { method: 'POST', body: JSON.stringify(body) }),
  update: (body) =>
    request('/api/update', { method: 'PUT', body: JSON.stringify(body) }),
  delete: (email) =>
    request('/api/delete', { method: 'DELETE', body: JSON.stringify({ email }) }),
  query: (filter, collection) =>
    request('/api/query', {
      method: 'POST',
      body: JSON.stringify({ filter, collection }),
    }),
};
