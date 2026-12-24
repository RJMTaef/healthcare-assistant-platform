import type { Appointment } from '../stores/appointmentStore';

export function appointmentName(appointment: Appointment, isDoctor: boolean) {
  if (isDoctor) return [appointment.patient_first_name, appointment.patient_last_name].filter(Boolean).join(' ') || 'Patient';
  const name = [appointment.doctor_first_name || appointment.doctor?.first_name, appointment.doctor_last_name || appointment.doctor?.last_name].filter(Boolean).join(' ');
  return name ? 'Dr. ' + name.replace(/^Dr\.\s*/i, '') : 'Doctor';
}

export function DateTile({ date }: { date: string }) {
  const value = new Date(date);
  return <span className="date-tile"><small>{value.toLocaleDateString(undefined, { month: 'short' })}</small><strong>{value.getDate()}</strong></span>;
}

export function StatusChip({ status }: { status: Appointment['status'] }) {
  return <span className={'status-chip status-' + status}>{status}</span>;
}

export function appointmentTime(date: string) {
  return new Date(date).toLocaleString(undefined, { weekday:'short', month:'short', day:'numeric', hour:'numeric', minute:'2-digit' });
}