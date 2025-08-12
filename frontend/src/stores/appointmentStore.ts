import { create } from 'zustand';
import { api } from '../utils/api';

export interface Appointment {
  id: number;
  patient_id: number;
  doctor_id: number;
  date: string;
  status: 'scheduled' | 'completed' | 'cancelled';
  reason: string;
  created_at: string;
  updated_at: string;
  doctor?: {
    id: number;
    first_name: string;
    last_name: string;
    specialization: string;
  };
}

interface AppointmentStore {
  appointments: Appointment[];
  isLoading: boolean;
  error: string | null;
  fetchAppointments: () => Promise<void>;
  createAppointment: (appointmentData: Omit<Appointment, 'id' | 'created_at' | 'updated_at'>) => Promise<void>;
  updateAppointment: (id: number, status: Appointment['status']) => Promise<void>;
  cancelAppointment: (id: number, status?: Appointment['status']) => Promise<void>;
}

export const useAppointmentStore = create<AppointmentStore>((set, get) => ({
  appointments: [],
  isLoading: false,
  error: null,

  fetchAppointments: async () => {
    console.log('fetchAppointments called');
    set({ isLoading: true, error: null });
    try {
      console.log('Making API call to /appointments');
      const response = await api.get('/appointments');
      console.log('Appointments API response:', response.data);
      set({ appointments: response.data as Appointment[], isLoading: false });
      console.log('Store state updated with appointments:', response.data);
    } catch (error) {
      console.error('Error fetching appointments:', error);
      set({ error: 'Failed to fetch appointments', isLoading: false });
    }
  },

  createAppointment: async (appointmentData) => {
    set({ isLoading: true, error: null });
    try {
      const response = await api.post('/appointments', appointmentData);
      set((state) => ({
        appointments: [...state.appointments, response.data as Appointment],
        isLoading: false,
      }));
    } catch (error) {
      set({ error: 'Failed to create appointment', isLoading: false });
      throw error;
    }
  },

  updateAppointment: async (id, status) => {
    set({ isLoading: true, error: null });
    try {
      const response = await api.patch(`/appointments/${id}`, { status });
      set((state) => ({
        appointments: state.appointments.map((apt) =>
          apt.id === id ? (response.data as Appointment) : apt
        ),
        isLoading: false,
      }));
    } catch (error) {
      set({ error: 'Failed to update appointment', isLoading: false });
      throw error;
    }
  },

  cancelAppointment: async (id, status = 'cancelled') => {
    set({ isLoading: true, error: null });
    try {
      await api.delete(`/appointments/${id}`);
      set((state) => ({
        appointments: state.appointments.map((apt) =>
          apt.id === id ? { ...apt, status } : apt
        ),
        isLoading: false,
      }));
    } catch (error) {
      set({ error: 'Failed to cancel appointment', isLoading: false });
      throw error;
    }
  },
})); 