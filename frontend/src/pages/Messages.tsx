import { useState } from 'react';
import { Send } from 'lucide-react';
import { useAuthStore } from '../stores/authStore';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';

interface Message { id:number; text:string; own:boolean; }
export default function Messages() {
  const isDoctor=useAuthStore(s=>s.user?.role==='doctor');
  const [draft,setDraft]=useState('');
  const [messages,setMessages]=useState<Message[]>([
    {id:1,text:isDoctor?'Could I confirm the time of my appointment?':'Your fictional appointment is scheduled. Let me know if you need to make any changes.',own:false},
    {id:2,text:isDoctor?'Of course. You can check the appointment details in your dashboard.':'Thank you, I will check my appointment details.',own:true},
  ]);
  const name=isDoctor?'Alex Demo':'Dr. Morgan Demo';
  const handleSend=(e:React.FormEvent)=>{
    e.preventDefault();
    if(!draft.trim()) return;
    setMessages(previous=>[...previous,{id:Date.now(),text:draft.trim(),own:true}]);setDraft('');
  };
  return <div className="app-page">
    <div className="page-heading"><div><h1>Messages</h1><p>Messaging interface preview. Messages stay in this page and are not delivered.</p></div></div>
    <section className="content-panel max-w-3xl">
      <div className="panel-heading"><div className="flex gap-3 items-center"><span className="app-avatar">{isDoctor?'AD':'MD'}</span><div><h2>{name}</h2><p className="text-xs text-gray-500">Sample conversation</p></div></div></div>
      <div className="p-5 space-y-4 min-h-[240px]" aria-live="polite">{messages.map(message=><div key={message.id} className={'flex '+(message.own?'justify-end':'justify-start')}><p className={'max-w-[85%] rounded-lg px-4 py-3 text-sm leading-relaxed break-words '+(message.own?'bg-blue-700 text-white':'bg-gray-100 text-gray-800')}>{message.text}</p></div>)}</div>
      <form className="flex gap-3 items-center p-4 border-t border-gray-200" onSubmit={handleSend}>
        <div className="flex-1 min-w-0"><Input aria-label="Fictional message" placeholder="Write a fictional message..." value={draft} onChange={e=>setDraft(e.target.value)}/></div><Button type="submit" disabled={!draft.trim()} aria-label="Add message"><Send size={17}/></Button>
      </form>
      <p className="px-4 pb-4 text-xs text-gray-500">Do not include personal or medical information.</p>
    </section>
  </div>;
}