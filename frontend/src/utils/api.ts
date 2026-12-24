import axios from 'axios';

const baseURL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

export const api = axios.create({
  baseURL,
  timeout: 60000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Login and registration must never send an existing session token.
const isPublicAuth = (url?: string) => url === '/auth/login' || url === '/auth/register';

api.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token && !isPublicAuth(config.url) && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  response => response,
  error => {
    const token = localStorage.getItem('token');
    if (error.response?.status === 401 && !isPublicAuth(error.config?.url) &&
        token && error.config?.headers?.Authorization === `Bearer ${token}`) {
      window.dispatchEvent(new Event('healthcare:session-expired'));
    }
    return Promise.reject(error);
  }
);

export function getApiError(error: unknown, fallback: string): string {
  if (error && typeof error === 'object' && 'isAxiosError' in error && error.isAxiosError === true) {
    const apiError = error as { response?: { status?: number; data?: { message?: unknown } } };
    const status = apiError.response?.status;
    if (!status) return 'Unable to reach the server. Please try again shortly.';
    if (status >= 500) return 'The server is temporarily unable to complete your request. Please try again later.';
    if (status === 401) return fallback === 'Login failed' ? 'Incorrect email or password.' : 'Your session has expired. Please sign in again.';
    if (status === 409) return 'An account with that email already exists.';
    const message = apiError.response?.data?.message;
    if (typeof message === 'string' && message.length <= 200) return message;
  }
  return error instanceof Error ? error.message : fallback;
}

// Auth API functions
export async function login(email: string, password: string) {
  const response = await api.post('/auth/login', { email, password });
  return response.data;
}

export async function register(data: {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role: string;
  specialization?: string;
}) {
  const response = await api.post('/auth/register', data);
  return response.data;
}

export async function getProfile() {
  const response = await api.get('/auth/profile');
  return response.data;
}

export async function getDemoAppointments(_token: string) {
  // Simulate a delay (e.g. 1.5 s) to mimic a real API call.
  await new Promise(resolve => setTimeout(resolve, 1500));
  const demoAppointments = [
    { id: '1', date: '2025-06-15', reason: 'Annual Checkup', status: 'scheduled' },
    { id: '2', date: '2025-07-20', reason: 'Follow-up', status: 'pending' },
    { id: '3', date: '2025-08-10', reason: 'Consultation', status: 'scheduled' }
  ];
  return { appointments: demoAppointments };
}

export async function getDoctors() {
  const response = await api.get('/doctors');
  return response.data;
}

export async function updateProfile(data: { firstName: string; lastName: string; email: string }) {
  const response = await api.patch('/auth/profile', data);
  return response.data;
} 