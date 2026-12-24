import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, UserRound, Stethoscope } from 'lucide-react';
import { useAuthStore } from '../stores/authStore';
import { useAppointmentStore } from '../stores/appointmentStore';
import { getDoctors } from '../utils/api';
import { Input } from '../components/ui/Input';

interface Doctor { id: string; first_name: string; last_name: string; specialization?: string; }
interface Person { id: string; name: string; detail: string; }

export default function Patients() {
  const user = useAuthStore(s=>s.user);
  const isDoctor = user?.role === 'doctor';
  const { appointments, fetchAppointments, isLoading, error } = useAppointmentStore();
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loadingDoctors, setLoadingDoctors] = useState(false);
  const [doctorError, setDoctorError] = useState(false);
  const [search,setSearch] = useState('');
  useEffect(()=>{
    if(isDoctor) { void fetchAppointments(); return; }
    let active = true;
    setLoadingDoctors(true);
    setDoctorError(false);
    getDoctors().then(data => { if(active) setDoctors(data as Doctor[]); }).catch(()=>{if(active) setDoctorError(true);}).finally(()=>{if(active) setLoadingDoctors(false);});
    return ()=>{active=false;};
  },[isDoctor,fetchAppointments,user?.id]);

  const patients = Array.from(new Map(appointments.map(a=>[String(a.patient_id), {id:String(a.patient_id), name:[a.patient_first_name,a.patient_last_name].filter(Boolean).join(' ')||'Patient',detail:'Appointment record'}])).values());
  const people:Person[] = isDoctor ? patients : doctors.map(d=>({id:d.id,name:'Dr. '+d.first_name+' '+d.last_name, detail:d.specialization||'Healthcare provider'}));
  const filtered = people.filter(p=>(p.name+' '+p.detail).toLowerCase().includes(search.toLowerCase()));
  const title = isDoctor ? 'Patients' : 'Doctors';
  return <div className="app-page">
    <div className="page-heading"><div><h1>{title}</h1><p>{isDoctor?'Patients with appointments assigned to you.':'Browse registered doctors and book a fictional appointment.'}</p></div></div>
    <section className="content-panel">
      <div className="panel-heading flex-wrap"><h2>{title} directory</h2><div className="w-full sm:w-64"><Input aria-label={'Search '+title.toLowerCase()} placeholder={'Search '+title.toLowerCase()} value={search} onChange={e=>setSearch(e.target.value)} leftIcon={<Search size={16}/>}/></div></div>
      {(isDoctor?isLoading:loadingDoctors)?<div className="empty-state">Loading {title.toLowerCase()}…</div>:(isDoctor?error:doctorError)?<div role="alert" className="empty-state">Could not load the directory. Refresh to try again.</div>:filtered.length===0?<div className="empty-state">No matching {title.toLowerCase()}.</div>:filtered.map(p=><article className="record-row" key={p.id}><span className="app-avatar">{isDoctor?<UserRound size={18}/>:<Stethoscope size={18}/>}</span><div className="row-main"><strong>{p.name}</strong><p>{p.detail}</p></div>{!isDoctor&&<Link className="link-button link-button-outline" to={'/appointments/new?doctor='+encodeURIComponent(p.id)}>Book appointment</Link>}</article>)}
    </section>
  </div>;
}