import type { ReactNode } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, CalendarDays, Users, MessageSquare, LogOut, Brain, UserRound } from 'lucide-react';
import { useAuthStore } from '../stores/authStore';
import { Brand } from '../components/Brand';

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const location = useLocation();
  const navigate = useNavigate();
  const user = useAuthStore(s => s.user);
  const logout = useAuthStore(s => s.logout);
  const nav = [
    { to: '/dashboard', label: 'Overview', icon: LayoutDashboard },
    { to: '/appointments', label: 'Appointments', icon: CalendarDays },
    { to: '/patients', label: user?.role === 'doctor' ? 'Patients' : 'Doctors', icon: Users },
    { to: '/messages', label: 'Messages', icon: MessageSquare },
    { to: '/ai', label: 'Assistant', icon: Brain },
    { to: '/profile', label: 'My profile', icon: UserRound },
  ];
  const activePage = nav.find(n => location.pathname.startsWith(n.to));
  const initials = ((user?.firstName?.[0] || '') + (user?.lastName?.[0] || '')).toUpperCase();
  return (
    <div className="app-shell">
      <aside className="app-sidebar">
        <Brand to="/dashboard" />
        <nav aria-label="Workspace navigation" className="app-nav">
          {nav.map(({ to, label, icon: Icon }) => <NavLink key={to} to={to} end={to !== '/appointments'}><Icon size={19} strokeWidth={1.8}/>{label}</NavLink>)}
        </nav>
        <div className="app-user">
          <Link to="/profile" className="app-user-info">
            <span className="app-avatar">{initials || 'U'}</span>
            <span><strong>{user?.firstName} {user?.lastName}</strong><small>{user?.role} account</small></span>
          </Link>
          <button type="button" onClick={() => { logout(); navigate('/login', { replace: true }); }} className="flex items-center gap-2 px-2 py-2 mt-2 text-sm text-gray-600 hover:text-gray-900" aria-label="Sign out"><LogOut size={17}/> Sign out</button>
        </div>
      </aside>
      <div className="app-main">
        <header className="app-header"><span className="app-header-title">{activePage?.label || 'Workspace'}</span><span className="app-demo-note">Demo workspace · Fictional data only</span></header>
        <main>{children}</main>
      </div>
    </div>
  );
}