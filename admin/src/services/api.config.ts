import axios from 'axios';
import { API_BASE_URL, STORAGE_KEYS, ROUTES } from '@/constants';
import type { ApiError } from '@/types';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' }
});

apiClient.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
    if (token) config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const apiError: ApiError = {
      message: error.response?.data?.message || error.response?.data?.error || error.message || 'Erreur réseau',
      statusCode: error.response?.status || 0,
      errors: error.response?.data?.errors
    };
    if (apiError.statusCode === 401 && typeof window !== 'undefined') {
      localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
      localStorage.removeItem('admin_name');
      // On dispatch un custom event pour que le ReduxProvider ou Layout puisse intercepter et faire un dispatch(logout())
      window.dispatchEvent(new Event('auth:unauthorized'));
    }
    return Promise.reject(apiError);
  }
);

export default apiClient;
