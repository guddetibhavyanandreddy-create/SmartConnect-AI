import React, { useEffect, useState } from 'react';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Businesses from './pages/Businesses';
import BusinessDetail from './pages/BusinessDetail';
import Dashboard from './pages/Dashboard';
import CustomerDashboard from './pages/CustomerDashboard';
import Login from './pages/Login';
import Register from './pages/Register';
import About from './pages/About';
import Contact from './pages/Contact';
import AiChatWindow from './components/AiChatWindow';
import AiAssistantPage from './pages/AiAssistantPage';
import GlobalChatDrawer from './components/GlobalChatDrawer';
import ProtectedRoute from './components/ProtectedRoute';
import { useAuth } from './context/AuthContext';

// Helper Root Route to redirect logged-in users to their respective dashboards
const RootRoute = () => {
  const { user, loading } = useAuth();
  if (loading) {
    return (
      <div className="mx-auto max-w-5xl px-5 py-12 animate-fade-in" style={{ marginTop: '40px' }}>
        <div className="card" style={{ border: 'none', boxShadow: 'none' }}>
          <div className="skeleton skeleton-title" style={{ width: '40%', marginBottom: '24px' }}></div>
          <div className="skeleton skeleton-text" style={{ width: '90%', height: '14px', marginBottom: '16px' }}></div>
        </div>
      </div>
    );
  }
  if (user) {
    return <Navigate to={user.role === 'business' ? '/business/dashboard' : '/customer/dashboard'} replace />;
  }
  return <Home />;
};

const App = () => {
  const location = useLocation();
  const [scrollY, setScrollY] = useState(0);
  const { user } = useAuth();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      flexDirection: 'column', 
      backgroundColor: '#ffffff',
      position: 'relative',
      overflowX: 'hidden'
    }}>
      {/* Global SmartConnect Logo Watermark with Parallax */}
      <div style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden'
      }}>
        <svg
          style={{
            width: '120vw',
            height: '120vw',
            maxWidth: '1200px',
            maxHeight: '1200px',
            opacity: 0.05,
            transform: `translateY(${scrollY * 0.15}px) scale(${1 + scrollY * 0.0002})`,
            transition: 'transform 0.1s ease-out'
          }}
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="12" cy="20" r="8" fill="var(--color-primary)" />
          <circle cx="20" cy="12" r="8" fill="var(--color-primary)" />
          <path d="M12 20L20 12" stroke="var(--color-primary)" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="12" cy="20" r="3" fill="#ffffff" />
          <circle cx="20" cy="12" r="3" fill="#ffffff" />
        </svg>
      </div>

      {/* Persistent Navigation Header */}
      <Navbar style={{ position: 'relative', zIndex: 10 }} />

      {/* Main Pages routes */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', position: 'relative', zIndex: 1 }}>
        <Routes>
          <Route path="/" element={<RootRoute />} />
          <Route path="/customer/dashboard" element={
            <ProtectedRoute allowRoles={['customer']}>
              <CustomerDashboard />
            </ProtectedRoute>
          } />
          <Route path="/customer/login" element={<Login initialRole="customer" />} />
          <Route path="/customer/signup" element={<Register initialRole="customer" />} />
          <Route path="/business/login" element={<Login initialRole="business" />} />
          <Route path="/business/register" element={<Register initialRole="business" />} />
          <Route path="/business/dashboard" element={
            <ProtectedRoute allowRoles={['business']}>
              <Dashboard />
            </ProtectedRoute>
          } />
          <Route path="/businesses" element={<Businesses />} />
          <Route path="/businesses/:id" element={<BusinessDetail />} />
          <Route path="/ai-assistant" element={
            <ProtectedRoute allowRoles={['customer']}>
              <div style={{ height: 'calc(100vh - 60px)', width: '100%' }}>
                <AiChatWindow embedded={false} />
              </div>
            </ProtectedRoute>
          } />
          <Route path="/portal" element={<Navigate to="/business/dashboard" replace />} />
          <Route path="/login" element={<Navigate to="/customer/login" replace />} />
          <Route path="/register" element={<Navigate to="/business/register" replace />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>

      {/* Floating Chat Drawer for customer pages only */}
      {(!user || user.role !== 'business') && <GlobalChatDrawer />}
      
      {/* Persistent Footer */}
      <Footer />
    </div>
  );
};

export default App;

