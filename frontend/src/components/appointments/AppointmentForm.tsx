import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { useAppointmentStore } from '../../stores/appointmentStore';
import { useAuthStore } from '../../stores/authStore';
import { useNotificationStore } from '../../stores/notificationStore';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { getDoctors, getApiError } from '../../utils/api';

interface Doctor { id:string; first_name:string; last_name:string; specialization?:string; }

export function AppointmentForm() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const { createAppointment, isLoading } = useAppointmentStore();
  const user = useAuthStore(s=>s.user);
  const addNotification = useNotificationStore(s=>s.addNotification);
  const [doctorId,setDoctorId] = useState(params.get('doctor') || '');
  const [date,setDate] = useState('');
  const [time,setTime] = useState('');
  const [reason,setReason] = useState('');
  const [error,setError] = useState('');
  const [doctors,setDoctors] = useState<Doctor[]>([]);
  const [loadingDoctors,setLoadingDoctors] = useState(true);

  useEffect(()=>{
    let active=true;
    getDoctors().then(data=>{if(active)setDoctors(data as Doctor[]);}).catch(()=>{if(active)setError('Could not load doctors. Refresh to try again.');}).finally(()=>{if(active)setLoadingDoctors(false);});
    return()=>{active=false;};
  },[]);

  const handleSubmit = async (e:React.FormEvent)=>{
    e.preventDefault();setError('');
    const appointmentDate = new Date(date+'T'+time);
    if(!user || user.role !== 'patient') {setError('Only patient accounts can book appointments.');return;}
    if(!doctorId || !doctors.some(d=>d.id===doctorId) || !Number.isFinite(appointmentDate.getTime()) || appointmentDate<=new Date() || !reason.trim()) {
      setError('Choose a doctor, a future date and time, and a fictional reason.');return;
    }
    try {
      await createAppointment({doctor_id: doctorId, patient_id:String(user.id), date:appointmentDate.toISOString(), reason:reason.trim(), status:'scheduled'});
      await addNotification('appointment','Appointment scheduled.');
      navigate('/appointments');
    } catch(err){setError(getApiError(err,'Could not book the appointment.'));}
  };

  if(user?.role==='doctor') return <section className="content-panel p-6"><h2 className="font-semibold">Book from a patient account</h2><p className="mt-2 text-sm text-gray-600">Doctors can review and update existing appointments.</p><Link to="/appointments" className="inline-link mt-4 inline-block">Return to appointments</Link></section>;
  return <section className="content-panel max-w-2xl">
    <div className="panel-heading"><h2>Appointment details</h2></div>
    <form onSubmit={handleSubmit} className="panel-body space-y-5">
      {error&&<p role="alert" className="form-error">{error}</p>}
      <div><label htmlFor="doctor" className="block text-sm font-medium mb-1">Doctor</label><select id="doctor" required value={doctorId} onChange={e=>setDoctorId(e.target.value)} disabled={loadingDoctors} className="w-full rounded-md border border-gray-300 bg-white p-2.5 text-sm">
        <option value="">{loadingDoctors?'Loading doctors…':'Select a doctor'}</option>{doctors.map(d=><option key={d.id} value={d.id}>Dr. {d.first_name} {d.last_name}</option>)}
      </select></div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4"><Input type="date" label="Date" value={date} onChange={e=>setDate(e.target.value)} required/><Input type="time" label="Time" value={time} onChange={e=>setTime(e.target.value)} required/></div>
      <div><label htmlFor="reason" className="block text-sm font-medium mb-1">Reason for visit</label><textarea id="reason" rows={4} required placeholder="e.g. Fictional follow-up visit" value={reason} onChange={e=>setReason(e.target.value)} className="w-full rounded-md border border-gray-300 p-3 text-sm"/><p className="mt-1 text-xs text-gray-500">Use a fictional description, not personal medical information.</p></div>
      <div className="flex flex-wrap items-center justify-end gap-3"><Link to="/appointments" className="link-button link-button-outline">Cancel</Link><Button type="submit" loading={isLoading} disabled={loadingDoctors||doctors.length===0}>Book appointment</Button></div>
    </form>
  </section>;
}