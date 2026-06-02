import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { useApp } from './context/useApp';
import './App.css';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import RoleDashboard from './pages/RoleDashboard';
import RoleSubPage from './pages/RoleSubPage';
import Profile from './pages/Profile';
import Create from './pages/Create';
import History from './pages/History';
import Grades from './pages/Grades';
import Homework from './pages/Homework';
import Messages from './pages/Messages';
import Schedule from './pages/Schedule';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { role } = useApp();
  if (!role) return <Navigate to="/" replace />;
  return <>{children}</>;
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
      <Route path="/space/:role" element={<ProtectedRoute><RoleDashboard /></ProtectedRoute>} />
      <Route path="/space/:role/:tab" element={<ProtectedRoute><RoleSubPage /></ProtectedRoute>} />
      <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
      <Route path="/create" element={<ProtectedRoute><Create /></ProtectedRoute>} />
      <Route path="/history" element={<ProtectedRoute><History /></ProtectedRoute>} />
      <Route path="/grades" element={<ProtectedRoute><Grades /></ProtectedRoute>} />
      <Route path="/homework" element={<ProtectedRoute><Homework /></ProtectedRoute>} />
      <Route path="/messages" element={<ProtectedRoute><Messages /></ProtectedRoute>} />
      <Route path="/schedule" element={<ProtectedRoute><Schedule /></ProtectedRoute>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <AppRoutes />
      </AppProvider>
    </BrowserRouter>
  );
}
