import { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Calendar, Clock, User, MapPin, Stethoscope, Star } from 'lucide-react';
import { useAppointmentStore } from '../stores/appointmentStore';
import { useAuthStore } from '../stores/authStore';
import { useNotificationStore } from '../stores/notificationStore';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/Card';
import { Spinner } from '../components/ui/Spinner';
import { Toast } from '../components/ui/Toast';

// Sample appointments for doctors
const sampleDoctorAppointments = [
  {
    id: 1,
    patient_id: 1,
    doctor_id: 1,
    date: '2024-01-15T10:00:00Z',
    status: 'scheduled' as const,
    reason: 'Annual check-up and consultation',
    created_at: '2024-01-10T09:00:00Z',
    updated_at: '2024-01-10T09:00:00Z',
    patient_first_name: 'Sarah',
    patient_last_name: 'Johnson',
    patient_email: 'sarah.johnson@email.com'
  },
  {
    id: 2,
    patient_id: 2,
    doctor_id: 1,
    date: '2024-01-16T14:30:00Z',
    status: 'pending' as const,
    reason: 'Follow-up consultation',
    created_at: '2024-01-11T11:00:00Z',
    updated_at: '2024-01-11T11:00:00Z',
    patient_first_name: 'Michael',
    patient_last_name: 'Chen',
    patient_email: 'michael.chen@email.com'
  },
  {
    id: 3,
    patient_id: 3,
    doctor_id: 1,
    date: '2024-01-17T09:15:00Z',
    status: 'completed' as const,
    reason: 'Routine examination',
    created_at: '2024-01-12T08:00:00Z',
    updated_at: '2024-01-12T08:00:00Z',
    patient_first_name: 'Emily',
    patient_last_name: 'Davis',
    patient_email: 'emily.davis@email.com'
  }
];

// Sample appointments for patients
const samplePatientAppointments = [
  {
    id: 1,
    patient_id: 1,
    doctor_id: 1,
    date: '2024-01-15T10:00:00Z',
    status: 'scheduled' as const,
    reason: 'Annual check-up and consultation',
    created_at: '2024-01-10T09:00:00Z',
    updated_at: '2024-01-10T09:00:00Z',
    doctor_first_name: 'Dr. Kuddus',
    doctor_last_name: 'Ali',
    specialization: 'Cardiology'
  },
  {
    id: 2,
    patient_id: 1,
    doctor_id: 2,
    date: '2024-01-20T14:30:00Z',
    status: 'pending' as const,
    reason: 'Follow-up consultation',
    created_at: '2024-01-11T11:00:00Z',
    updated_at: '2024-01-11T11:00:00Z',
    doctor_first_name: 'Dr. Sarah',
    doctor_last_name: 'Wilson',
    specialization: 'Dermatology'
  },
  {
    id: 3,
    patient_id: 1,
    doctor_id: 3,
    date: '2024-01-25T09:15:00Z',
    status: 'completed' as const,
    reason: 'Routine examination',
    created_at: '2024-01-12T08:00:00Z',
    updated_at: '2024-01-12T08:00:00Z',
    doctor_first_name: 'Dr. Michael',
    doctor_last_name: 'Brown',
    specialization: 'General Medicine'
  }
];

export function Appointments() {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const {
    appointments,
    isLoading,
    error,
    fetchAppointments,
    updateAppointment,
    cancelAppointment,
  } = useAppointmentStore();

  const { addNotification } = useNotificationStore();
  const [isUpdating, setIsUpdating] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const [showSampleData, setShowSampleData] = useState(false);

  // Memoize fetchAppointments to prevent infinite loops
  const memoizedFetchAppointments = useCallback(() => {
    console.log('memoizedFetchAppointments called');
    fetchAppointments();
  }, [fetchAppointments]);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    console.log('Appointments useEffect - calling fetchAppointments');
    memoizedFetchAppointments();
  }, [user, navigate, memoizedFetchAppointments]);

  // Show sample data if no real appointments exist
  useEffect(() => {
    console.log('Appointments useEffect triggered:', { isLoading, appointmentsLength: appointments.length, showSampleData });
    if (!isLoading && appointments.length === 0) {
      console.log('Setting showSampleData to true');
      setShowSampleData(true);
    } else if (appointments.length > 0) {
      console.log('Setting showSampleData to false');
      setShowSampleData(false);
    }
  }, [appointments, isLoading]);

  // Also show sample data if there's an error and no appointments
  useEffect(() => {
    if (error && appointments.length === 0) {
      console.log('Error detected, setting showSampleData to true');
      setShowSampleData(true);
    }
  }, [error, appointments.length]);

  const handleComplete = async (id: number) => {
    try {
      setIsUpdating(true);
      await updateAppointment(id, 'completed');
      setToast({ message: 'Appointment marked as completed.', type: 'success' });
      await addNotification('appointment', 'Appointment marked as completed.');
    } catch (error) {
      setToast({ message: 'Failed to complete appointment.', type: 'error' });
    } finally {
      setIsUpdating(false);
    }
  };

  const handleCancel = async (id: number) => {
    try {
      setIsUpdating(true);
      await cancelAppointment(id, 'cancelled');
      setToast({ message: 'Appointment cancelled.', type: 'success' });
      await addNotification('appointment', 'Appointment cancelled.');
    } catch (error) {
      setToast({ message: 'Failed to cancel appointment.', type: 'error' });
    } finally {
      setIsUpdating(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'scheduled': return 'border-blue-500 text-blue-600';
      case 'pending': return 'border-yellow-500 text-yellow-600';
      case 'completed': return 'border-green-500 text-green-600';
      case 'cancelled': return 'border-red-500 text-red-600';
      default: return 'border-gray-300 text-gray-600';
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (isLoading) {
    return (
      <div className="flex h-[calc(100vh-4rem)] items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex h-[calc(100vh-4rem)] items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-red-600">Error</h2>
          <p className="mt-2 text-gray-600">{error}</p>
          <Button
            variant="outline"
            className="mt-4"
            onClick={() => fetchAppointments()}
          >
            Try Again
          </Button>
        </div>
      </div>
    );
  }

  const isDoctor = user?.role === 'doctor';
  const sampleAppointments = isDoctor ? sampleDoctorAppointments : samplePatientAppointments;
  const displayAppointments = showSampleData ? sampleAppointments : appointments;

  // Fallback: if no appointments and not loading, always show sample data
  const finalAppointments = displayAppointments.length > 0 ? displayAppointments : sampleAppointments;
  const shouldShowSampleNotice = showSampleData || (appointments.length === 0 && !isLoading);

  // Force show sample data if nothing else is working
  const forceShowSample = finalAppointments.length === 0 || (!isLoading && appointments.length === 0);
  const displayData = forceShowSample ? sampleAppointments : finalAppointments;

  console.log('Appointments render debug:', {
    user,
    isDoctor,
    showSampleData,
    appointmentsLength: appointments.length,
    sampleAppointmentsLength: sampleAppointments.length,
    displayAppointmentsLength: displayAppointments.length,
    finalAppointmentsLength: finalAppointments.length,
    forceShowSample,
    displayDataLength: displayData.length,
    displayAppointments,
    finalAppointments,
    displayData
  });

  return (
    <div className="p-8 bg-gradient-to-br from-gray-50 via-white to-blue-50/30 min-h-screen">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      
      {/* Enhanced Header with 3D Effect */}
      <div className="mb-8 transform transition-all duration-1000 animate-fade-in-up">
        <div className="relative">
          {/* Background decoration */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 to-purple-600/5 rounded-3xl blur-3xl"></div>
          
          <div className="relative bg-white/80 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl shadow-blue-500/10">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800 bg-clip-text text-transparent">
                  Appointments
                </h1>
                <p className="text-gray-600 mt-3 text-lg">
                  {isDoctor 
                    ? 'Manage your healthcare appointments and patient schedules'
                    : 'View and manage your upcoming healthcare appointments'
                  }
                </p>
              </div>
              
              {/* Animated button */}
              <Button
                onClick={() => navigate('/appointments/new')}
                className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-2xl shadow-blue-500/25 hover:shadow-blue-500/40 transform hover:scale-105 transition-all duration-300"
              >
                <Plus className="h-5 w-5" />
                {isDoctor ? 'New Appointment' : 'Book Appointment'}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Stats Overview with 3D Effects */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {[
          { title: 'Total Appointments', value: displayData.length, icon: <Calendar className="h-6 w-6" />, color: 'from-blue-500 to-blue-600', bgColor: 'bg-blue-500/10' },
          { title: 'Scheduled', value: displayData.filter(apt => apt.status === 'scheduled').length, icon: <Clock className="h-6 w-6" />, color: 'from-emerald-500 to-emerald-600', bgColor: 'bg-emerald-500/10' },
          { title: 'Pending', value: displayData.filter(apt => apt.status === 'pending').length, icon: <Clock className="h-6 w-6" />, color: 'from-amber-500 to-amber-600', bgColor: 'bg-amber-500/10' },
          { title: 'Completed', value: displayData.filter(apt => apt.status === 'completed').length, icon: <Clock className="h-6 w-6" />, color: 'from-purple-500 to-purple-600', bgColor: 'bg-purple-500/10' }
        ].map((stat, index) => (
          <div
            key={index}
            className="group relative transform transition-all duration-500 hover:scale-105 hover:-translate-y-2 animate-fade-in-up"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            {/* 3D Card Effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-lg group-hover:shadow-2xl transition-all duration-500"></div>
            <div className="absolute inset-0 bg-gradient-to-br from-white/80 to-transparent rounded-2xl border border-white/20 backdrop-blur-sm"></div>
            
            <div className="relative p-6 rounded-2xl">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-2">{stat.title}</p>
                  <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                </div>
                <div className={`w-14 h-14 ${stat.bgColor} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                  <div className="text-white">
                    {stat.icon}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Enhanced Appointments List */}
      {displayData.length === 0 ? (
        <div className="transform transition-all duration-1000 animate-fade-in-up">
          <Card className="border-0 shadow-2xl shadow-blue-500/10 bg-white/80 backdrop-blur-xl overflow-hidden">
            <CardContent className="p-12 text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl shadow-blue-500/25">
                <Calendar className="h-12 w-12 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">No appointments found</h2>
              <p className="text-gray-600 mb-8 text-lg">
                {isDoctor 
                  ? 'Schedule your first appointment to get started'
                  : 'Book your first appointment to get started'
                }
              </p>
              <Button
                onClick={() => navigate('/appointments/new')}
                className="flex items-center gap-2 mx-auto bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-2xl shadow-blue-500/25 hover:shadow-blue-500/40 transform hover:scale-105 transition-all duration-300"
              >
                <Plus className="h-5 w-5" />
                {isDoctor ? 'Schedule Appointment' : 'Book Appointment'}
              </Button>
            </CardContent>
          </Card>
        </div>
      ) : (
        <div className="space-y-6">
          {shouldShowSampleNotice && (
            <div className="transform transition-all duration-1000 animate-fade-in-up">
              <Card variant="outlined" className="border-blue-200 bg-gradient-to-r from-blue-50 to-purple-50 shadow-lg shadow-blue-500/10">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                      <span className="text-white text-lg">📋</span>
                    </div>
                    <p className="text-blue-800 font-medium">
                      Showing sample data. {isDoctor ? 'Create real appointments' : 'Book real appointments'} to see them here.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
          
          {displayData.map((appointment, index) => (
            <div
              key={appointment.id}
              className="transform transition-all duration-1000 animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <Card className="border-0 shadow-xl shadow-blue-500/10 bg-white/80 backdrop-blur-xl hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-300 group">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-6">
                        <div className="relative">
                          <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                            {isDoctor ? (
                              <User className="h-8 w-8 text-white" />
                            ) : (
                              <Stethoscope className="h-8 w-8 text-white" />
                            )}
                          </div>
                          <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg animate-pulse">
                            <Star className="h-3 w-3 text-white" />
                          </div>
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-300">
                            {isDoctor 
                              ? `patient_first_name` in appointment 
                                ? `${appointment.patient_first_name} ${appointment.patient_last_name}`
                                : 'Patient Name'
                              : `doctor_first_name` in appointment
                                ? `Dr. ${appointment.doctor_first_name} ${appointment.doctor_last_name}`
                                : 'Doctor Name'
                            }
                          </h3>
                          <p className="text-gray-500 text-lg">
                            {isDoctor 
                              ? `patient_email` in appointment ? appointment.patient_email : 'Patient Email'
                              : `specialization` in appointment ? appointment.specialization : 'Specialization'
                            }
                          </p>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-200/50">
                          <Calendar className="h-5 w-5 text-blue-600" />
                          <span className="text-gray-700 font-medium">{formatDate(appointment.date)}</span>
                        </div>
                        <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl border border-emerald-200/50">
                          <MapPin className="h-5 w-5 text-emerald-600" />
                          <span className="text-gray-700 font-medium">Consultation Room 3</span>
                        </div>
                      </div>
                      
                      <div className="p-4 bg-gray-50 rounded-xl border border-gray-200/50 mb-6">
                        <p className="text-gray-700 text-lg">{appointment.reason}</p>
                      </div>
                      
                      <div className="flex items-center gap-3">
                        <span className={`inline-flex px-4 py-2 text-sm font-semibold rounded-full border-2 ${getStatusColor(appointment.status)}`}>
                          {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
                        </span>
                        <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                      </div>
                    </div>
                    
                    <div className="flex flex-col gap-3 ml-8">
                      {isDoctor && appointment.status === 'scheduled' && (
                        <>
                          <Button
                            size="sm"
                            onClick={() => handleComplete(appointment.id)}
                            disabled={isUpdating}
                            className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                          >
                            Mark Complete
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleCancel(appointment.id)}
                            disabled={isUpdating}
                            className="w-full border-red-300 text-red-600 hover:bg-red-50 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                          >
                            Cancel
                          </Button>
                        </>
                      )}
                      {isDoctor && appointment.status === 'pending' && (
                        <>
                          <Button
                            size="sm"
                            onClick={() => handleComplete(appointment.id)}
                            disabled={isUpdating}
                            className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                          >
                            Confirm
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleCancel(appointment.id)}
                            disabled={isUpdating}
                            className="w-full border-red-300 text-red-600 hover:bg-red-50 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                          >
                            Decline
                          </Button>
                        </>
                      )}
                      {!isDoctor && appointment.status === 'scheduled' && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleCancel(appointment.id)}
                          disabled={isUpdating}
                          className="w-full border-red-300 text-red-600 hover:bg-red-50 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                        >
                          Cancel Appointment
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      )}
    </div>
  );
} 