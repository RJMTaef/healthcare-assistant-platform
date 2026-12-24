import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useEffect } from 'react';
import MainLayout from './components/layout/MainLayout';
import DashboardLayout from './layouts/DashboardLayout';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import { Appointments } from './pages/Appointments';
import { NewAppointment } from './pages/NewAppointment';
import Patients from './pages/Patients';
import Messages from './pages/Messages';
import { ProtectedRoute } from './components/auth/ProtectedRoute';
import { useAuthStore } from './stores/authStore';
import { AI } from './pages/AI';

function App() {
  const initializeAuth = useAuthStore(s => s.initializeAuth);
  const logout = useAuthStore(s => s.logout);

  useEffect(() => {
    window.addEventListener('healthcare:session-expired', logout);
    initializeAuth();
    return () => window.removeEventListener('healthcare:session-expired', logout);
  }, [initializeAuth, logout]);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        {/* Dashboard Routes */}
        <Route path="/dashboard" element={
          <ProtectedRoute>
            <DashboardLayout>
              <Dashboard />
            </DashboardLayout>
          </ProtectedRoute>
        } />
        <Route path="/appointments" element={
          <ProtectedRoute>
            <DashboardLayout>
              <Appointments />
            </DashboardLayout>
          </ProtectedRoute>
        } />
        <Route path="/appointments/new" element={
          <ProtectedRoute>
            <DashboardLayout>
              <NewAppointment />
            </DashboardLayout>
          </ProtectedRoute>
        } />
        <Route path="/patients" element={
          <ProtectedRoute>
            <DashboardLayout>
              <Patients />
            </DashboardLayout>
          </ProtectedRoute>
        } />
        <Route path="/messages" element={
          <ProtectedRoute>
            <DashboardLayout>
              <Messages />
            </DashboardLayout>
          </ProtectedRoute>
        } />
        <Route path="/ai" element={
          <ProtectedRoute>
            <DashboardLayout>
              <AI />
            </DashboardLayout>
          </ProtectedRoute>
        } />

        {/* Other Routes */}
        <Route element={<MainLayout />}>
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
