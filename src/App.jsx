import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, AuthContext } from './context/AuthContext';
import Login from './pages/auth/Login';
import Signup from './pages/auth/Signup';
import EmployeeDashboard from './pages/employee/Dashboard';
import HRDashboard from './pages/hr/Dashboard';
import './styles/global.css';

const ProtectedRoute = ({ children, allowedRole }) => {
  const { user, loading } = React.useContext(AuthContext);

  if (loading) return <div>Loading...</div>;
  if (!user) return <Navigate to="/login" replace />;
  if (allowedRole && user.role !== allowedRole) {
    return <Navigate to={user.role === 'HR' ? '/hr' : '/employee'} replace />;
  }

  return children;
};

const AppRoutes = () => {
  const { user } = React.useContext(AuthContext);

  return (
    <Routes>
      <Route path="/" element={
        user ? <Navigate to={user.role === 'HR' ? '/hr' : '/employee'} /> : <Navigate to="/login" />
      } />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      
      <Route path="/employee/*" element={
        <ProtectedRoute allowedRole="Employee">
          <EmployeeDashboard />
        </ProtectedRoute>
      } />
      
      <Route path="/hr/*" element={
        <ProtectedRoute allowedRole="HR">
          <HRDashboard />
        </ProtectedRoute>
      } />
    </Routes>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AuthProvider>
  );
}

export default App;
