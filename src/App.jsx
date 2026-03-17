import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Login from "./components/Auth/Login";
import EmployeeDashboard from "./components/Dashboard/EmployeeDasboard";
import AdminDashboard from "./components/Dashboard/AdminDashboard";
import EmployeesPage from "./components/Admin/EmployeesPage";
import TasksPage from "./components/Admin/TasksPage";
import { useAuth } from "./context/AuthProvider";

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, userData, loading } = useAuth();
  
  if (loading) return <div className="flex items-center justify-center h-screen bg-dark-900 text-primary-500">Loading...</div>;
  
  if (!user) return <Navigate to="/login" replace />;
  
  if (allowedRoles && !allowedRoles.includes(userData?.role)) {
    return <Navigate to={userData?.role === 'admin' ? '/admin' : '/employee'} replace />;
  }
  
  return children;
};

const App = () => {
  const { userData, user, loading } = useAuth();

  const RootRedirect = () => {
    if (loading) return <div className="flex items-center justify-center h-screen bg-dark-900 text-primary-500">Loading...</div>;
    if (!user) return <Navigate to="/login" replace />;
    if (!userData) return <div className="flex items-center justify-center h-screen bg-dark-900 text-primary-500">Loading...</div>;
    return <Navigate to={userData.role === 'admin' ? '/admin' : '/employee'} replace />;
  };

  return (
    <Router>
      <Toaster position="top-right" />
      <Routes>
        <Route path="/login" element={<Login />} />
        
        {/* Admin Routes */}
        <Route 
          path="/admin" 
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminDashboard />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/admin/employees" 
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <EmployeesPage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/admin/tasks" 
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <TasksPage />
            </ProtectedRoute>
          } 
        />
        
        {/* Employee Route */}
        <Route 
          path="/employee" 
          element={
            <ProtectedRoute allowedRoles={['employee', 'admin']}>
              <EmployeeDashboard />
            </ProtectedRoute>
          } 
        />
        
        <Route path="/" element={<RootRedirect />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
};

export default App;
