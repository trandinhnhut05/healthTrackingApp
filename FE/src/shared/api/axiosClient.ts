import axios from 'axios';
import { API_BASE_URL } from '../config';
import { useAuthStore } from '../store/useAuthStore';

const axiosClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 5000,
  headers: {
    'Content-Type': 'application/json',
  },
});

let onUnauthorizedCallback: (() => void) | null = null;

export const setOnUnauthorized = (callback: () => void) => {
  onUnauthorizedCallback = callback;
};

// Add request interceptor to attach JWT token
axiosClient.interceptors.request.use(
  (config) => {
    const token = useAuthStore.getState().token;
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add response interceptor to handle errors
axiosClient.interceptors.response.use(
  (response) => {
    return response.data;
  },
  async (error) => {
    if (error.response) {
      // Handle session expiration (401 Unauthorized)
      if (error.response.status === 401) {
        await useAuthStore.getState().logout();
        if (onUnauthorizedCallback) {
          onUnauthorizedCallback();
        }
      }
      return Promise.reject(error.response.data || error.response);
    }
    return Promise.reject(error);
  }
);

export default axiosClient;
