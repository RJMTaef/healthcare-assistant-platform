import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CalendarPlus, Users, Brain, Bell } from 'lucide-react';
import { useAuthStore } from '../stores/authStore';
import { useAppointmentStore } from '../stores/appointmentStore';
import { useNotificationStore } from '../stores/notificationStore';
import { DateTile, StatusChip, appointmentName, appointmentTime } from '../components/AppointmentSummary';

export default function Dashboard() {
  const user = useAuthStore(s => s.user);
  const { appointments, fetchAppointments, isLoading, error } = useAppointmentStore();
  const { notifications, fetchNotifications, isLoading: loadingNotes, error: notesError } = useNotificationStore();
  const isDoctor = user?.role === 'doctor';
  useEffect(() => { void fetchAppointments(); void fetchNotifications(); }, [fetchAppointments, fetchNotifications, user?.id]);

  const scheduled = appointments.filter(a => a.status === 'scheduled' || a.status === 'pending');
  const completed = appointments.filter(a => a.status === 'completed');
  const upcoming = [...scheduled].sort((a,b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  const metrics = [
    { label: 'Total appointments', value: appointments.length },
    { label: 'Scheduled or pending', value: scheduled.length },
    { label: 'Completed visits', value: completed.length },
  ];

  return (
    <div className="app-page">
      <div className="page-heading">
        <div><h1>Welcome, {user?.firstName || 'there'}.</h1><p>{new Date().toLocaleDateString(undefined, { weekday:'long', month:'long', day:'numeric', year:'numeric' })} · {isDoctor ? 'Your patient schedule' : 'Your appointment overview'}</p></div>
        {!isDoctor && <Link className="link-button link-button-primary" to="/appointments/new"><CalendarPlus size={17}/> Book appointment</Link>}
      </div>
      <section className="metric-grid" aria-label="Appointment summary">
        {metrics.map(m => <article className="metric" key={m.label}><p>{m.label}</p><strong>{isLoading || error ? '—' : m.value}</strong></article>)}
      </section>
      <div className="dashboard-grid">
        <section className="content-panel">
          <div className="panel-heading"><h2>Scheduled appointments</h2><Link to="/appointments">View all <span aria-hidden="true">→</span></Link></div>
          {isLoading ? <div className="empty-state">Loading appointments…</div> : error ? <div className="empty-state"><strong>Could not load appointments</strong><button className="inline-link" onClick={() => fetchAppointments()}>Try again</button></div> : upcoming.length === 0 ? <div className="empty-state"><strong>No scheduled appointments</strong>{isDoctor ? 'Future bookings will appear here.' : 'Book an appointment to get started.'}</div> : upcoming.slice(0,5).map(a => (
            <div className="record-row" key={a.id}><DateTile date={a.date}/><div className="row-main"><strong>{appointmentName(a,isDoctor)}</strong><p>{appointmentTime(a.date)} · {a.reason}</p></div><StatusChip status={a.status}/></div>
          ))}
        </section>
        <section className="content-panel">
          <div className="panel-heading"><h2>Notifications</h2><Bell size={17} className="text-gray-500"/></div>
          {loadingNotes ? <div className="empty-state">Loading notifications…</div> : notesError ? <div className="empty-state"><strong>Could not load notifications</strong><button className="inline-link" onClick={() => fetchNotifications()}>Try again</button></div> : notifications.length === 0 ? <div className="empty-state">You're all caught up.</div> : notifications.slice(0,5).map(n => (
            <div className="record-row" key={n.id}><span className="app-avatar"><Bell size={17}/></span><div className="row-main"><strong>{n.message}</strong><p>{new Date(n.created_at).toLocaleString(undefined,{dateStyle:'medium',timeStyle:'short'})}</p></div>{!n.is_read && <span className="status-dot" aria-label="Unread"/>}</div>
          ))}
        </section>
      </div>
      <div className="quick-link-list">
        <Link to="/appointments"><CalendarPlus size={18}/> Manage appointments <ArrowRight size={15} className="ml-auto"/></Link>
        <Link to="/patients"><Users size={18}/> {isDoctor ? 'View patients' : 'Find a doctor'} <ArrowRight size={15} className="ml-auto"/></Link>
        <Link to="/ai"><Brain size={18}/> Try the assistant <ArrowRight size={15} className="ml-auto"/></Link>
      </div>
    </div>
  );
}