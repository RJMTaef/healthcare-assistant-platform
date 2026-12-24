import { HeartPulse } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Brand({ to = '/' }: { to?: string }) {
  return (
    <Link className="brand" to={to} aria-label="HealthCare Pro home">
      <span className="brand-mark"><HeartPulse size={22} strokeWidth={2} /></span>
      <span>HealthCare<span className="brand-pro"> Pro</span></span>
    </Link>
  );
}