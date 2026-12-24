import { create } from 'zustand';
import { api } from '../utils/api';

export interface Appointment {
  id: string;
  patient_id: string;
  doctor_id: string;
  date: string;
  status: 'scheduled' | 'pending' | 'completed' | 'cancelled';
  doctor_first_name?: string;
  doctor_last_name?: string;
  patient_first_name?: string;
  patient_last_name?: string;
  patient_email?: string;
  specialization?: string;
  reason: string;
  created_at: string;
  updated_at: string;
  doctor?: {
    id: string;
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
  updateAppointment: (id: string, status: Appointment['status']) => Promise<void>;
  cancelAppointment: (id: string, status?: Appointment['status']) => Promise<void>;
}

export const useAppointmentStore = create<AppointmentStore>((set) => ({
  appointments: [],
  isLoading: false,
  error: null,

  fetchAppointments: async () => {

    set({ isLoading: true, error: null });
    try {

      const response = await api.get('/appointments');

      set({ appointments: response.data as Appointment[], isLoading: false });

    } catch (error) {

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
          apt.id === id ? { ...apt, ...(response.data as Appointment) } : apt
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