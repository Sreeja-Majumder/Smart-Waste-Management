import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

// ==========================================
// MEMBER 1 & 2 ORIGINAL API LOGIC
// ==========================================

export async function apiRequest(path, options = {}) {
  const { headers: optionHeaders, ...fetchOptions } = options;
  const isFormData = fetchOptions.body instanceof FormData;
  const headers = {
    // FormData sets its own multipart Content-Type (with boundary) automatically —
    // forcing 'application/json' here would break file uploads like the complaint photo.
    ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
    ...(optionHeaders || {}),
  };

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...fetchOptions,
    headers,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || 'Something went wrong');
  }

  return data;
}

export function saveAuthSession(data) {
  if (data?.token) {
    localStorage.setItem('cleanGridToken', data.token);
    localStorage.setItem('token', data.token); // Sync for Member 3
  }

  if (data?.user) {
    localStorage.setItem('cleanGridUser', JSON.stringify(data.user));
  }
}

export function getAuthUser() {
  const storedUser = localStorage.getItem('cleanGridUser');

  if (!storedUser) {
    return null;
  }

  try {
    return JSON.parse(storedUser);
  } catch {
    localStorage.removeItem('cleanGridUser');
    return null;
  }
}

export function getAuthToken() {
  return localStorage.getItem('cleanGridToken') || localStorage.getItem('token');
}

export function clearAuthSession() {
  localStorage.removeItem('cleanGridToken');
  localStorage.removeItem('cleanGridUser');
  localStorage.removeItem('token');
}

export function authHeaders() {
  const token = getAuthToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}

// ==========================================
// MEMBER 3 AXIOS INTEGRATION
// ==========================================

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = getAuthToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      clearAuthSession();
      window.location.href = '/';
    }
    return Promise.reject(error);
  }
);

export { api };
export default api;