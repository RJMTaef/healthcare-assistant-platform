import { create } from 'zustand';
import { useAppointmentStore } from './appointmentStore';
import { useNotificationStore } from './notificationStore';
import { login as loginApi, register as registerApi, getProfile as getProfileApi, updateProfile as updateProfileApi, getApiError } from '../utils/api';

export interface User {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  role: 'patient' | 'doctor' | 'admin';
  createdAt: string;
  updatedAt: string;
}

interface AuthResponse {
  token: string;
  user: User;
}

interface AuthStore {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (data: {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    role: string;
    specialization?: string;
  }) => Promise<void>;
  logout: () => void;
  fetchProfile: () => Promise<void>;
  editProfile: (data: { firstName: string; lastName: string; email: string }) => Promise<void>;
  initializeAuth: () => void;
}

export const useAuthStore = create<AuthStore>((set, get) => ({
  user: null,
  token: localStorage.getItem('token'),
  isLoading: Boolean(localStorage.getItem('token')),
  error: null,

  initializeAuth: () => {
    if (get().token && !get().user) {
      void get().fetchProfile();
    } else {
      set({ isLoading: false });
    }
  },

  login: async (email, password) => {
    set({ isLoading: true, error: null });
    try {
      const response = await loginApi(email, password) as AuthResponse;
      if (!response.token || !response.user) throw new Error('The server returned an invalid login response.');
      localStorage.setItem('token', response.token);
      set({ user: response.user, token: response.token, isLoading: false });
    } catch (error) {
      set({
        error: getApiError(error, 'Login failed'),
        isLoading: false,
      });
      throw error;
    }
  },

  register: async (data) => {
    set({ isLoading: true, error: null });
    try {
      // Registration creates the account but the backend issues JWTs only on login.
      await registerApi(data);
      await get().login(data.email, data.password);
    } catch (error) {
      set({
        error: getApiError(error, 'Registration failed'),
        isLoading: false,
      });
      throw error;
    }
  },

  logout: () => {
    localStorage.removeItem('token');
    useAppointmentStore.setState({ appointments: [], isLoading: false, error: null });
    useNotificationStore.setState({ notifications: [], isLoading: false, error: null });
    set({ user: null, token: null, isLoading: false, error: null });
  },

  fetchProfile: async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      set({ isLoading: false });
      return;
    }

    set({ isLoading: true, error: null });
    try {
      const user = await getProfileApi() as User;
      if (get().token === token) set({ user, isLoading: false });
    } catch (error) {
      if (get().token !== token) return; // A newer session or logout already won.
      const message = getApiError(error, 'Failed to fetch profile');
      // A session that could not be restored must not open protected routes.
      if (!get().user) {
        get().logout();
        set({ error: message });
      } else {
        set({ error: message, isLoading: false });
      }
    }
  },

  editProfile: async (data) => {
    set({ isLoading: true, error: null });
    try {
      const user = await updateProfileApi(data) as User;
      set({ user, isLoading: false });
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Failed to update profile',
        isLoading: false,
      });
      throw error;
    }
  },
})); 