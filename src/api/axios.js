import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api',
  headers: {
    Accept: 'application/json',
  },
});

// Intercepteur pour attacher automatiquement le token Bearer
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('takechap_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Intercepteur pour nettoyer la session locale si le backend rejette le token (401)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const url = error.config?.url || '';
    const isAuthAttempt = url.endsWith('/login') || url.endsWith('/register');

    if (status === 401 && !isAuthAttempt && localStorage.getItem('takechap_token')) {
      localStorage.removeItem('takechap_token');
      localStorage.removeItem('takechap_role');
      window.dispatchEvent(new Event('auth:unauthorized'));
    }

    return Promise.reject(error);
  }
);

export default api;
