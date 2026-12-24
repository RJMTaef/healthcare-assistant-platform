import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Brand } from '../components/Brand';
import { getApiError } from '../utils/api';
import { useAuthStore } from '../stores/authStore';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';

export default function Register() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [role, setRole] = useState('patient');
  const [specialization, setSpecialization] = useState('');
  const [error, setError] = useState('');
  const { register, isLoading } = useAuthStore();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    try {
      await register({ 
        email, 
        password, 
        firstName, 
        lastName, 
        role, 
        specialization: role === 'doctor' ? specialization : undefined 
      });
      navigate('/dashboard', { replace: true });
    } catch (err: unknown) {
      setError(getApiError(err, 'Registration failed'));
    }
  };

  return (
    <div className="auth-page">
      <header className="auth-nav"><Brand/><Link to="/" className="back-link"><ArrowLeft size={16}/> Back to project</Link></header>
      <main className="auth-single auth-form">
        <h2>Create a test account</h2>
        <p className="text-sm text-gray-600 mb-5">For exploring the demo with your own fictional records.</p>
          <p className="mb-4 rounded-lg border border-blue-200 bg-blue-50 p-3 text-sm text-slate-700">
            Use a fictional name, an email ending in @example.invalid, and a password you don't use elsewhere.
          </p>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {error && (
              <div role="alert" className="form-error">
                <p className="text-red-800 text-sm">{error}</p>
              </div>
            )}
            <div className="grid grid-cols-2 gap-4">
              <Input
                label="First Name"
                type="text"
                autoComplete="given-name"
                value={firstName}
                onChange={e => setFirstName(e.target.value)}
                required
              />
              <Input
                label="Last Name"
                type="text"
                autoComplete="family-name"
                value={lastName}
                onChange={e => setLastName(e.target.value)}
                required
              />
            </div>
            <Input
              label="Email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
            <Input
              label="Password"
              type="password"
              autoComplete="new-password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
            />
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Role</label>
              <select
                className="w-full px-3 py-2.5 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 outline-none transition-colors"
                value={role}
                onChange={e => setRole(e.target.value)}
              >
                <option value="patient">Patient</option>
                <option value="doctor">Doctor</option>
              </select>
            </div>
            {role === 'doctor' && (
              <Input
                label="Specialization"
                type="text"
                value={specialization}
                onChange={e => setSpecialization(e.target.value)}
                required
              />
            )}
            <Button 
              type="submit" 
              className="w-full" 
              disabled={isLoading}
              loading={isLoading}
            >
              {isLoading ? 'Registering...' : 'Register'}
            </Button>
            <div className="text-sm text-gray-600 text-center mt-4">
              Already have an account?{' '}
              <Link to="/login" className="text-blue-600 hover:underline font-medium">
                Sign in
              </Link>
            </div>
          </form>
      </main>
    </div>
  );
} 