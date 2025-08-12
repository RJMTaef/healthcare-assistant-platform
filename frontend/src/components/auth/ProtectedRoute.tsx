import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../stores/authStore';
import { Spinner } from '../ui/Spinner';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const navigate = useNavigate();
  const { user, token, isLoading } = useAuthStore();

  console.log('ProtectedRoute render:', { user, token, isLoading });

  useEffect(() => {
    console.log('ProtectedRoute useEffect:', { user, token, isLoading });
    if (!isLoading && (!token || !user)) {
      console.log('Redirecting to login - no token or user');
      navigate('/login');
    }
  }, [token, user, isLoading, navigate]);

  if (isLoading) {
    console.log('ProtectedRoute: showing loading spinner');
    return (
      <div className="flex h-[calc(100vh-4rem)] items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!user || !token) {
    console.log('ProtectedRoute: showing redirect message');
    return (
      <div className="flex h-[calc(100vh-4rem)] items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">Redirecting to login...</p>
        </div>
      </div>
    );
  }

  console.log('ProtectedRoute: rendering children');
  return <>{children}</>;
} 