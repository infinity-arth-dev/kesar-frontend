// When running via Vite dev server, the proxy forwards /api/* → backend (localhost:3000)
// so we use an empty base URL (relative paths). VITE_API_BASE_URL is used in production
// or when other devices on the network call the backend directly.
export const API_BASE_URL = (import.meta as any).env?.VITE_API_BASE_URL || '';

export async function fetchApi(endpoint: string, options: RequestInit = {}) {
  const token = localStorage.getItem('mk_token');
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string>),
  };

  // Only GET /api/products, GET /api/categories, GET /api/blogs, GET /api/cms are completely public without token
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  // If endpoint is already absolute (starts with http), use it directly.
  // Otherwise, prefix with API_BASE_URL (empty in dev → proxy handles it).
  const url = endpoint.startsWith('http')
    ? endpoint
    : `${API_BASE_URL}${endpoint.startsWith('/') ? endpoint : `/${endpoint}`}`;

  const response = await fetch(url, {
    ...options,
    headers,
    credentials: 'include', // ✅ send httpOnly cookies with every request
  });

  return response;
}

