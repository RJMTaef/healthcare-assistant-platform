import { useState } from 'react';
import { useNavigate, Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Stethoscope, UserRound } from 'lucide-react';
import { getApiError } from '../utils/api';
import { useAuthStore } from '../stores/authStore';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Brand } from '../components/Brand';

const demoPassword = 'DemoPortfolio2026!';

export default function Login() {
  const [params] = useSearchParams();
  const initialRole = params.get('role') === 'doctor' ? 'doctor' : params.get('role') === 'patient' ? 'patient' : '';
  const [email, setEmail] = useState(initialRole ? 'demo.' + initialRole + '@example.invalid' : '');
  const [password, setPassword] = useState(initialRole ? demoPassword : '');
  const [error, setError] = useState('');
  const { login, isLoading } = useAuthStore();
  const navigate = useNavigate();

  const selectDemo = (role: 'patient' | 'doctor') => {
    setEmail('demo.' + role + '@example.invalid');
    setPassword(demoPassword);
    setError('');
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      await login(email, password);
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setError(getApiError(err, 'Login failed'));
    }
  };

  return (
    <div className="auth-page">
      <header className="auth-nav"><Brand /><Link to="/" className="back-link"><ArrowLeft size={16} /> Back to project</Link></header>
      <main className="auth-main">
        <section className="auth-intro">
          <h1>Get to know the platform.</h1>
          <p>Choose a demo account to explore the patient or doctor experience. The accounts and appointment records are fictional.</p>
          <div className="auth-role-buttons">
            <button type="button" className={'role-option ' + (email === 'demo.patient@example.invalid' ? 'role-selected' : '')} onClick={() => selectDemo('patient')} aria-pressed={email === 'demo.patient@example.invalid'} disabled={isLoading}>
              <span className="role-icon"><UserRound size={21}/></span><span><strong>Demo patient</strong><small>Book and manage appointments</small></span><ArrowRight size={17}/>
            </button>
            <button type="button" className={'role-option ' + (email === 'demo.doctor@example.invalid' ? 'role-selected' : '')} onClick={() => selectDemo('doctor')} aria-pressed={email === 'demo.doctor@example.invalid'} disabled={isLoading}>
              <span className="role-icon"><Stethoscope size={21}/></span><span><strong>Demo doctor</strong><small>Review patient appointments</small></span><ArrowRight size={17}/>
            </button>
          </div>
          <p className="text-sm text-gray-600 mt-4">Select an account to fill in the form, then sign in.</p>
        </section>
        <section className="auth-form">
          <h2>Sign in</h2>
          <p className="text-gray-600 text-sm mb-7">Access your workspace.</p>
          <form onSubmit={handleSubmit} className="space-y-5">
            {error && <p role="alert" className="form-error">{error}</p>}
            <Input label="Email" type="email" autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} required />
            <Input label="Password" type="password" autoComplete="current-password" value={password} onChange={e => setPassword(e.target.value)} required />
            <Button type="submit" size="lg" className="w-full" disabled={isLoading} loading={isLoading}>{isLoading ? 'Signing in…' : 'Sign in'}</Button>
          </form>
          <p className="text-sm text-gray-600 mt-5">Want your own test account? <Link to="/register" className="inline-link">Register</Link></p>
          <p className="auth-privacy">Use fictional information only. Do not enter real medical or personal data.</p>
        </section>
      </main>
    </div>
  );
}