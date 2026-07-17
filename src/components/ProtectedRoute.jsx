import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children, allowRoles = ['customer', 'business'], redirectTo = '/customer/login' }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="mx-auto max-w-5xl px-5 py-12 animate-fade-in" style={{ marginTop: '40px' }}>
        <div className="card" style={{ border: 'none', boxShadow: 'none' }}>
          <div className="skeleton skeleton-title" style={{ width: '40%', marginBottom: '24px' }}></div>
          <div className="skeleton skeleton-text" style={{ width: '90%', height: '14px', marginBottom: '16px' }}></div>
          <div className="skeleton skeleton-text" style={{ width: '80%', height: '14px', marginBottom: '32px' }}></div>
          <div className="grid-2" style={{ marginTop: '20px' }}>
            <div className="card" style={{ minHeight: '200px' }}>
              <div className="skeleton skeleton-title" style={{ width: '50%' }}></div>
              <div className="skeleton skeleton-text" style={{ width: '100%', height: '12px' }}></div>
              <div className="skeleton skeleton-text" style={{ width: '90%', height: '12px' }}></div>
              <div className="skeleton skeleton-text" style={{ width: '80%', height: '12px' }}></div>
            </div>
            <div className="card" style={{ minHeight: '200px' }}>
              <div className="skeleton skeleton-title" style={{ width: '50%' }}></div>
              <div className="skeleton skeleton-text" style={{ width: '100%', height: '12px' }}></div>
              <div className="skeleton skeleton-text" style={{ width: '90%', height: '12px' }}></div>
              <div className="skeleton skeleton-text" style={{ width: '80%', height: '12px' }}></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!user) {
    const targetRedirect = location.pathname.startsWith('/business') ? '/business/login' : '/customer/login';
    return <Navigate to={targetRedirect} replace state={{ from: location.pathname }} />;
  }

  if (!allowRoles.includes(user.role)) {
    return <Navigate to={user.role === 'business' ? '/business/dashboard' : '/customer/dashboard'} replace />;
  }

  return children;
};

export default ProtectedRoute;
