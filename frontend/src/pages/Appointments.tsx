import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarPlus } from 'lucide-react';
import { useAppointmentStore } from '../stores/appointmentStore';
import type { Appointment } from '../stores/appointmentStore';
import { useAuthStore } from '../stores/authStore';
import { useNotificationStore } from '../stores/notificationStore';
import { Button } from '../components/ui/Button';
import { Toast } from '../components/ui/Toast';
import { DateTile, StatusChip, appointmentName, appointmentTime } from '../components/AppointmentSummary';

const filters = ['all', 'scheduled', 'pending', 'completed', 'cancelled'] as const;
type Filter = typeof filters[number];

export function Appointments() {
  const user = useAuthStore(s => s.user);
  const { appointments, fetchAppointments, isLoading, error, updateAppointment, cancelAppointment } = useAppointmentStore();
  const addNotification = useNotificationStore(s => s.addNotification);
  const [filter,setFilter] = useState<Filter>('all');
  const [updating,setUpdating] = useState<string | null>(null);
  const [toast,setToast] = useState<{message:string;type:'success'|'error'} | null>(null);
  const isDoctor = user?.role === 'doctor';
  useEffect(() => { void fetchAppointments(); }, [fetchAppointments, user?.id]);
  const displayed = appointments.filter(a=>filter==='all'||a.status===filter).sort((a,b)=>new Date(b.date).getTime()-new Date(a.date).getTime());

  const changeStatus = async (appointment: Appointment, status: 'completed' | 'cancelled') => {
    if (!window.confirm(status === 'cancelled' ? 'Cancel this appointment?' : 'Mark this appointment as complete?')) return;
    setUpdating(appointment.id);
    try {
      if(status==='cancelled') await cancelAppointment(appointment.id);
      else await updateAppointment(appointment.id, status);
      setToast({message: status === 'cancelled' ? 'Appointment cancelled.' : 'Appointment marked complete.',type:'success'});
      await addNotification('appointment', status === 'cancelled' ? 'Appointment cancelled.' : 'Appointment marked complete.');
      await fetchAppointments();
    } catch {
      setToast({message:'Could not update this appointment. Please try again.',type:'error'});
    } finally { setUpdating(null); }
  };

  return (
    <div className="app-page">
      {toast && <Toast {...toast} onClose={()=>setToast(null)}/>}
      <div className="page-heading"><div><h1>Appointments</h1><p>{isDoctor ? 'Review patient bookings and update their status.' : 'Review and manage your bookings.'}</p></div>
        {!isDoctor && <Link className="link-button link-button-primary" to="/appointments/new"><CalendarPlus size={17}/> Book appointment</Link>}
      </div>
      <section className="metric-grid" aria-label="Appointment summary">
        {[['Total',appointments.length],['Scheduled',appointments.filter(a=>a.status==='scheduled').length],['Completed',appointments.filter(a=>a.status==='completed').length]].map(([label,value])=><article key={label} className="metric"><p>{label}</p><strong>{isLoading || error ? '—' : value}</strong></article>)}
      </section>
      <section className="content-panel">
        <div className="panel-heading"><h2>Appointment history</h2><span className="text-sm text-gray-500">{isLoading||error?'':displayed.length+' results'}</span></div>
        <div className="filter-row" aria-label="Filter appointments">{filters.map(value=><button type="button" key={value} aria-pressed={filter===value} onClick={()=>setFilter(value)} className="capitalize">{value}</button>)}</div>
        {isLoading ? <div className="empty-state">Loading appointments…</div> : error ? <div className="empty-state"><strong>{error}</strong><button className="inline-link" onClick={()=>fetchAppointments()}>Try again</button></div> : displayed.length===0 ? <div className="empty-state"><strong>No {filter==='all'?'':filter+' '}appointments</strong>{filter!=='all'?'Choose another filter.':isDoctor?'Patient bookings will appear here.':'Book a fictional appointment to get started.'}</div> : displayed.map(a=><article className="record-row" key={a.id}>
          <DateTile date={a.date}/>
          <div className="row-main"><strong>{appointmentName(a,isDoctor)}</strong><p>{appointmentTime(a.date)} · {a.reason}</p>{!isDoctor && a.specialization && <p>{a.specialization}</p>}</div>
          <StatusChip status={a.status}/>
          {(a.status==='scheduled'||a.status==='pending') && <div className="flex flex-wrap gap-2">
            {isDoctor && <Button size="sm" variant="outline" disabled={updating!==null} onClick={()=>changeStatus(a,'completed')}>Complete</Button>}
            <Button size="sm" variant="ghost" disabled={updating!==null} onClick={()=>changeStatus(a,'cancelled')}>Cancel</Button>
          </div>}
        </article>)}
      </section>
    </div>
  );
}