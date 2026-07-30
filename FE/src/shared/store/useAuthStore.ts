import { create } from 'zustand';
import { storage } from '../utils/storage';
import { API_BASE_URL } from '../config';

interface AuthState {
  token: string | null;
  role: string | null;
  user: any | null;
  isInitialized: boolean;
  initialize: () => Promise<void>;
  login: (token: string, role: string, user: any) => Promise<void>;
  logout: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  token: null,
  role: null,
  user: null,
  isInitialized: false,
  initialize: async () => {
    try {
      const token = await storage.getItem('token');
      const role = await storage.getItem('role');
      const userStr = await storage.getItem('user');
      let user = userStr ? JSON.parse(userStr) : null;

      if (token) {
        try {
          const response = await fetch(`${API_BASE_URL}/auth/me`, {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${token}`
            }
          });
          if (response.ok) {
            const result = await response.json();
            if (result.success && result.data) {
              user = {
                email: result.data.email,
                fullName: result.data.fullName
              };
              await storage.setItem('user', JSON.stringify(user));
              set({ token, role, user, isInitialized: true });
              return;
            }
          }
          throw new Error('Token invalid or expired');
        } catch (e) {
          console.warn('Token validation failed, logging out:', e);
          await storage.removeItem('token');
          await storage.removeItem('role');
          await storage.removeItem('user');
          set({ token: null, role: null, user: null, isInitialized: true });
          return;
        }
      }

      set({ token, role, user, isInitialized: true });
    } catch (error) {
      console.error('Failed to initialize auth store:', error);
      set({ isInitialized: true });
    }
  },
  login: async (token, role, user) => {
    try {
      await storage.setItem('token', token);
      await storage.setItem('role', role);
      await storage.setItem('user', JSON.stringify(user));
      set({ token, role, user });
    } catch (error) {
      console.error('Failed to save login info:', error);
    }
  },
  logout: async () => {
    try {
      await storage.removeItem('token');
      await storage.removeItem('role');
      await storage.removeItem('user');
      set({ token: null, role: null, user: null });
    } catch (error) {
      console.error('Failed to logout:', error);
    }
  },
}));
