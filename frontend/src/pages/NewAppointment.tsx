import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../stores/authStore';
import { AppointmentForm } from '../components/appointments/AppointmentForm';

export function NewAppointment() {
  const navigate = useNavigate();
  const { user } = useAuthStore();

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  if (!user) {
    return null;
  }

  return (
    <div className="app-page">
      <div className="page-heading flex-col">
        <h1 >New Appointment</h1>
        <p >
          Schedule a fictional appointment with a registered doctor.
        </p>
      </div>

      <AppointmentForm />
    </div>
  );
} 