import './global/globals.css';
import { Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import ApplyCertificate from './pages/ApplyCertificate';
import TrackApplications from './pages/TrackApplications';
import MyCertificates from './pages/MyCertificates';
import VerifyCertificate from './pages/VerifyCertificate';
import AdminDashboard from './pages/AdminDashboard';

// Protected Route Component
const ProtectedRoute = ({ element }) => {
  const token = localStorage.getItem('token');
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  return element;
};

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route 
        path="/dashboard" 
        element={<ProtectedRoute element={<Dashboard />} />} 
      />
      <Route 
        path="/apply" 
        element={<ProtectedRoute element={<ApplyCertificate />} />} 
      />
      <Route 
        path="/track" 
        element={<ProtectedRoute element={<TrackApplications />} />} 
      />
      <Route 
        path="/certificates" 
        element={<ProtectedRoute element={<MyCertificates />} />} 
      />
      <Route 
        path="/verify" 
        element={<VerifyCertificate />} 
      />
      <Route 
        path="/admin" 
        element={<ProtectedRoute element={<AdminDashboard />} />} 
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default App;