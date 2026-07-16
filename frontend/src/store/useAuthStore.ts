'use client';
import { create } from 'zustand';
import api from '@/lib/api';
import { User, LoginForm, SignupForm } from '@/types';

interface AuthState {
  user: User | null;
  loading: boolean;
  error: string | null;
  isInitialized: boolean;
  setUser: (user: User | null) => void;
  initialize: () => void;
  login: (data: LoginForm) => Promise<void>;
  signup: (data: SignupForm) => Promise<{ message: string } | void>;
  googleLogin: (credential: string) => Promise<void>;
  logout: () => Promise<void>;
  verifyOTP: (email: string, otp: string) => Promise<void>;
  resendOTP: (email: string) => Promise<any>;
  updateLanguage: (nativeLanguage: string) => Promise<any>;
  switchLanguage: (nativeLanguage: string) => Promise<any>;
  forgotPassword: (email: string) => Promise<void>;
  resetPassword: (email: string, otp: string, password: string) => Promise<void>;
  refreshSession: () => Promise<void>;
  clearError: () => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  loading: false,
  error: null,
  isInitialized: false,

  initialize: () => {
    if (typeof window === 'undefined') return;
    const stored = localStorage.getItem('user');
    const accessToken = localStorage.getItem('accessToken');
    if (stored && accessToken) {
      try {
        const user = JSON.parse(stored);
        set({ user, isInitialized: true });
      } catch {
        localStorage.removeItem('user');
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        set({ isInitialized: true });
      }
    } else {
      set({ isInitialized: true });
    }
  },

  setUser: (user) => {
    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
      localStorage.setItem('accessToken', user.accessToken);
      localStorage.setItem('refreshToken', user.refreshToken);
    } else {
      localStorage.removeItem('user');
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
    }
    set({ user });
  },

  login: async (data) => {
    set({ loading: true, error: null });
    try {
      const res = await api.post('/auth/login', data);
      const user = res.data;
      localStorage.setItem('user', JSON.stringify(user));
      localStorage.setItem('accessToken', user.accessToken);
      localStorage.setItem('refreshToken', user.refreshToken);
      set({ user, loading: false });
    } catch (err: any) {
      const message = err.response?.data?.message || 'Login failed. Please try again.';
      set({ error: message, loading: false });
      throw err;
    }
  },

  signup: async (data) => {
    set({ loading: true, error: null });
    try {
      const res = await api.post('/auth/signup', data);
      const user = res.data;
      localStorage.setItem('user', JSON.stringify(user));
      localStorage.setItem('accessToken', user.accessToken);
      localStorage.setItem('refreshToken', user.refreshToken);
      set({ user, loading: false });
      return { message: res.data.message };
    } catch (err: any) {
      const message = err.response?.data?.message || 'Signup failed. Please try again.';
      set({ error: message, loading: false });
      throw err;
    }
  },

  googleLogin: async (credential) => {
    set({ loading: true, error: null });
    try {
      const res = await api.post('/auth/google', { credential });
      const user = res.data;
      localStorage.setItem('user', JSON.stringify(user));
      localStorage.setItem('accessToken', user.accessToken);
      localStorage.setItem('refreshToken', user.refreshToken);
      set({ user, loading: false });
    } catch (err: any) {
      const message = err.response?.data?.message || 'Google login failed.';
      set({ error: message, loading: false });
      throw err;
    }
  },

  logout: async () => {
    try {
      const refreshToken = localStorage.getItem('refreshToken');
      if (refreshToken) {
        await api.post('/auth/logout', { refreshToken }).catch(() => {});
      }
    } finally {
      localStorage.removeItem('user');
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
      set({ user: null, error: null });
    }
  },

  verifyOTP: async (email, otp) => {
    set({ loading: true, error: null });
    try {
      await api.post('/auth/verify-otp', { email, otp });
      const storedUser = JSON.parse(localStorage.getItem('user') || '{}');
      storedUser.isVerified = true;
      localStorage.setItem('user', JSON.stringify(storedUser));
      set((state) => ({ user: state.user ? { ...state.user, isVerified: true } : null, loading: false }));
    } catch (err: any) {
      const message = err.response?.data?.message || 'OTP verification failed';
      set({ error: message, loading: false });
      throw err;
    }
  },

  resendOTP: async (email: string) => {
    set({ loading: true, error: null });
    try {
      const res = await api.post('/auth/resend-otp', { email });
      set({ loading: false });
      return res.data;
    } catch (err: any) {
      const message = err.response?.data?.message || 'Failed to resend OTP';
      set({ error: message, loading: false });
      throw err;
    }
  },

  updateLanguage: async (nativeLanguage: string) => {
    try {
      const { data } = await api.put('/profile', { nativeLanguage });
      localStorage.setItem('user', JSON.stringify(data));
      set({ user: data });
      return data;
    } catch (err: any) {
      const message = err.response?.data?.message || 'Failed to update language';
      set({ error: message });
      throw err;
    }
  },

  switchLanguage: async (nativeLanguage: string) => {
    set({ loading: true, error: null });
    try {
      const { data } = await api.post('/profile/switch-language', { nativeLanguage });
      localStorage.setItem('user', JSON.stringify(data));
      set({ user: data, loading: false });
      return data;
    } catch (err: any) {
      const message = err.response?.data?.message || 'Failed to switch language';
      set({ error: message, loading: false });
      throw err;
    }
  },

  forgotPassword: async (email) => {
    set({ loading: true, error: null });
    try {
      const res = await api.post('/auth/forgot-password', { email });
      set({ loading: false });
      return res.data;
    } catch (err: any) {
      const message = err.response?.data?.message || 'Failed to send OTP';
      set({ error: message, loading: false });
      throw err;
    }
  },

  resetPassword: async (email, otp, password) => {
    set({ loading: true, error: null });
    try {
      await api.post('/auth/reset-password', { email, otp, password });
      set({ loading: false });
    } catch (err: any) {
      const message = err.response?.data?.message || 'Password reset failed';
      set({ error: message, loading: false });
      throw err;
    }
  },

  refreshSession: async () => {
    try {
      const refreshToken = localStorage.getItem('refreshToken');
      if (!refreshToken) return;
      const { data } = await api.post('/auth/refresh-token', { refreshToken });
      localStorage.setItem('accessToken', data.accessToken);
      localStorage.setItem('refreshToken', data.refreshToken);
    } catch {
      get().logout();
    }
  },

  clearError: () => set({ error: null }),
}));
