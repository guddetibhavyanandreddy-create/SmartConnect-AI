import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  Sparkles, Search, Bell, Menu, X, LogOut, Shield, 
  User, CheckCircle, ArrowRight, UserCheck, ShieldAlert,
  LogIn, Store
} from 'lucide-react';

const Navbar = () => {
  const { user, logout, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const isBusiness = user?.role === 'business';
  const isCustomer = user?.role === 'customer';

  // Pre-seeded mock notifications
  const [notifications] = useState([
    { id: 1, text: "Gourmet Concierge booked Table #4 at 7:30 PM", type: "success" },
    { id: 2, text: "RxBot completed stock check for Paracetamol 500mg", type: "info" },
    { id: 3, text: "Apex Care: Doctor priority slot confirmed", type: "success" }
  ]);

  const handleRoleSimulation = (role) => {
    if (role === 'customer') {
      login('customer@smartconnect.ai', 'demo1234', 'customer');
      navigate('/customer/dashboard');
    } else if (role === 'business') {
      login('orders@starbucks.com', 'demo1234', 'business');
      navigate('/business/dashboard');
    } else if (role === 'admin') {
      login('customer@smartconnect.ai', 'demo1234', 'customer');
      navigate('/customer/dashboard');
    }
    setShowProfileMenu(false);
  };

  return (
    <header style={{
      backgroundColor: 'rgba(255, 255, 255, 0.75)',
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
      borderBottom: '1px solid rgba(226, 232, 240, 0.8)',
      position: 'sticky',
      top: 0,
      zIndex: 999,
      height: '60px',
      display: 'flex',
      alignItems: 'center'
    }}>
      <div className="mx-auto w-full max-w-7xl px-5 flex items-center justify-between">
        
        {/* Left Side: Brand Logo strictly in upper left corner */}
        <Link to={isBusiness ? "/business/dashboard" : isCustomer ? "/customer/dashboard" : "/"} style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', flexShrink: 0 }}>
          <svg width="28" height="28" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0 }}>
            <circle cx="12" cy="20" r="8" fill="var(--color-primary)" fillOpacity="0.15" />
            <circle cx="20" cy="12" r="8" fill="var(--color-primary)" fillOpacity="0.85" />
            <path d="M12 20L20 12" stroke="var(--color-primary)" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="12" cy="20" r="3" fill="#ffffff" />
            <circle cx="20" cy="12" r="3" fill="#ffffff" />
          </svg>
          <span style={{ fontSize: '18px', fontWeight: 500, color: 'var(--text-primary)', letterSpacing: '-0.03em', display: 'flex', alignItems: 'center' }}>
            Smart<span style={{ fontWeight: 800, color: 'var(--color-primary)' }}>Connect</span>
            <span style={{
              marginLeft: '6px',
              fontSize: '9px',
              fontWeight: 800,
              backgroundColor: 'var(--color-primary-subtle)',
              color: 'var(--color-primary)',
              padding: '2px 6px',
              borderRadius: '4px',
              textTransform: 'uppercase',
              letterSpacing: '0.05em'
            }}>AI</span>
          </span>
        </Link>

        {/* Center: Main Nav links - role-specific chrome */}
        <nav className="flex" style={{ gap: '32px', alignItems: 'center', flexShrink: 0 }}>
          {isBusiness ? (
            <>
              <Link to="/business/dashboard?tab=dashboard" style={{ fontSize: '13.5px', fontWeight: 500, color: location.search.includes('tab=dashboard') || !location.search ? 'var(--color-primary)' : 'var(--text-secondary)' }}>Dashboard</Link>
              <Link to="/business/dashboard?tab=products" style={{ fontSize: '13.5px', fontWeight: 500, color: location.search.includes('tab=products') ? 'var(--color-primary)' : 'var(--text-secondary)' }}>Products</Link>
              <Link to="/business/dashboard?tab=orders" style={{ fontSize: '13.5px', fontWeight: 500, color: location.search.includes('tab=orders') ? 'var(--color-primary)' : 'var(--text-secondary)' }}>Orders</Link>
              <Link to="/business/dashboard?tab=analytics" style={{ fontSize: '13.5px', fontWeight: 500, color: location.search.includes('tab=analytics') ? 'var(--color-primary)' : 'var(--text-secondary)' }}>Analytics</Link>
              <Link to="/business/dashboard?tab=customers" style={{ fontSize: '13.5px', fontWeight: 500, color: location.search.includes('tab=customers') ? 'var(--color-primary)' : 'var(--text-secondary)' }}>Customers</Link>
              <Link to="/business/dashboard?tab=store" style={{ fontSize: '13.5px', fontWeight: 500, color: location.search.includes('tab=store') ? 'var(--color-primary)' : 'var(--text-secondary)' }}>Store</Link>
              <Link to="/business/dashboard?tab=settings" style={{ fontSize: '13.5px', fontWeight: 500, color: location.search.includes('tab=settings') ? 'var(--color-primary)' : 'var(--text-secondary)' }}>Settings</Link>
            </>
          ) : isCustomer ? (
            <>
              <Link to="/customer/dashboard?tab=home" style={{ fontSize: '13.5px', fontWeight: 500, color: location.search.includes('tab=home') || (!location.search && location.pathname.startsWith('/customer')) ? 'var(--color-primary)' : 'var(--text-secondary)' }}>Home</Link>
              <Link to="/customer/dashboard?tab=categories" style={{ fontSize: '13.5px', fontWeight: 500, color: location.search.includes('tab=categories') ? 'var(--color-primary)' : 'var(--text-secondary)' }}>Categories</Link>
              <Link to="/customer/dashboard?tab=search-businesses" style={{ fontSize: '13.5px', fontWeight: 500, color: location.search.includes('tab=search-businesses') || location.search.includes('tab=search-products') ? 'var(--color-primary)' : 'var(--text-secondary)' }}>Search</Link>
              <Link to="/customer/dashboard?tab=ai-assistant" style={{ fontSize: '13.5px', fontWeight: 500, color: location.search.includes('tab=ai-assistant') ? 'var(--color-primary)' : 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <svg width="15" height="15" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0 }}>
                  <circle cx="12" cy="20" r="8" fill="var(--color-primary)" fillOpacity={location.search.includes('tab=ai-assistant') ? 0.25 : 0.1} />
                  <circle cx="20" cy="12" r="8" fill="var(--color-primary)" fillOpacity={location.search.includes('tab=ai-assistant') ? 0.95 : 0.65} />
                  <path d="M12 20L20 12" stroke="var(--color-primary)" strokeWidth="2.5" strokeLinecap="round" opacity={location.search.includes('tab=ai-assistant') ? 1 : 0.7} />
                  <circle cx="12" cy="20" r="3" fill="#ffffff" />
                  <circle cx="20" cy="12" r="3" fill="#ffffff" />
                </svg>
                <span>AI Assistant</span>
              </Link>
              <Link to="/customer/dashboard?tab=favorites" style={{ fontSize: '13.5px', fontWeight: 500, color: location.search.includes('tab=favorites') ? 'var(--color-primary)' : 'var(--text-secondary)' }}>Favorites</Link>
              <Link to="/customer/dashboard?tab=profile" style={{ fontSize: '13.5px', fontWeight: 500, color: location.search.includes('tab=profile') ? 'var(--color-primary)' : 'var(--text-secondary)' }}>Profile</Link>
            </>
          ) : (
            <>
              <Link to="/" style={{ fontSize: '13.5px', fontWeight: 500, color: location.pathname === '/' ? 'var(--color-primary)' : 'var(--text-secondary)' }}>Home</Link>
              <Link to="/businesses" style={{ fontSize: '13.5px', fontWeight: 500, color: location.pathname === '/businesses' ? 'var(--color-primary)' : 'var(--text-secondary)' }}>Businesses</Link>
              <Link to="/about" style={{ fontSize: '13.5px', fontWeight: 500, color: location.pathname === '/about' ? 'var(--color-primary)' : 'var(--text-secondary)' }}>About</Link>
              <Link to="/contact" style={{ fontSize: '13.5px', fontWeight: 500, color: location.pathname === '/contact' ? 'var(--color-primary)' : 'var(--text-secondary)' }}>Contact</Link>
            </>
          )}
        </nav>

        {/* Center-Right: Search Bar (Hidden for Business Owner) */}
        {!isBusiness && (
          <div className="flex-1" style={{ maxWidth: '240px', display: 'flex', position: 'relative' }}>
            <Search size={14} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-tertiary)' }} />
            <input 
              type="text" 
              placeholder="Search storefronts..." 
              className="input-field" 
              style={{ paddingLeft: '32px', height: '34px', fontSize: '12.5px' }}
            />
          </div>
        )}

        {/* Right Side: Notifications, Profiles */}
        <div className="flex items-center" style={{ gap: '16px' }}>

          {/* Notifications bell */}
          <div style={{ position: 'relative' }}>
            <button 
              onClick={() => { setShowNotifications(!showNotifications); setShowProfileMenu(false); }}
              style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: 'var(--text-secondary)', position: 'relative', padding: '6px' }}
            >
              <Bell size={16} />
              <span style={{ position: 'absolute', top: '2px', right: '2px', width: '6px', height: '6px', backgroundColor: 'var(--color-danger)', borderRadius: '50%' }}></span>
            </button>

            {showNotifications && (
              <div className="card" style={{
                position: 'absolute',
                top: '40px',
                right: 0,
                width: '320px',
                padding: '16px',
                boxShadow: 'var(--shadow-lg)',
                backgroundColor: '#ffffff',
                zIndex: 1000
              }}>
                <h4 style={{ fontSize: '13px', fontWeight: 700, marginBottom: '12px' }}>Operational Alerts</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {notifications.map((n) => (
                    <div key={n.id} style={{ fontSize: '11.5px', display: 'flex', gap: '8px', borderBottom: '1px solid var(--border-light)', paddingBottom: '8px' }}>
                      <CheckCircle size={14} className="text-emerald-500" style={{ flexShrink: 0, color: 'var(--color-success)' }} />
                      <span style={{ color: 'var(--text-secondary)' }}>{n.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Profile controls */}
          {user ? (
            <div style={{ position: 'relative' }}>
              <button 
                onClick={() => { setShowProfileMenu(!showProfileMenu); setShowNotifications(false); }}
                style={{ border: 'none', background: 'transparent', cursor: 'pointer', display: 'flex', gap: '6px', alignItems: 'center' }}
              >
                <div style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--color-primary-subtle)',
                  color: 'var(--color-primary)',
                  fontWeight: 700,
                  fontSize: '11px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  {user.email.slice(0, 2).toUpperCase()}
                </div>
              </button>

              {showProfileMenu && (
                <div className="card" style={{
                  position: 'absolute',
                  top: '40px',
                  right: 0,
                  width: '180px',
                  padding: '12px',
                  boxShadow: 'var(--shadow-lg)',
                  backgroundColor: '#ffffff',
                  zIndex: 1000
                }}>
                  <div style={{ paddingBottom: '8px', borderBottom: '1px solid var(--border-light)', marginBottom: '8px' }}>
                    <strong style={{ fontSize: '12px', display: 'block', textTransform: 'capitalize' }}>Role: {user.role}</strong>
                    <span style={{ fontSize: '10px', color: 'var(--text-secondary)' }}>{user.email}</span>
                  </div>
                  <button 
                    onClick={() => { logout(); setShowProfileMenu(false); navigate('/'); }}
                    className="btn-secondary w-full"
                    style={{ padding: '6px', fontSize: '11.5px', justifyContent: 'center' }}
                  >
                    <LogOut size={13} />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Link 
                to="/customer/login" 
                className="btn-secondary" 
                style={{ 
                  padding: '8px 16px', 
                  fontSize: '13px',
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  border: '1px solid var(--border-primary)',
                  backgroundColor: 'transparent',
                  color: 'var(--text-primary)',
                  borderRadius: '8px',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'var(--bg-hover)'; e.currentTarget.style.borderColor = 'var(--text-tertiary)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.borderColor = 'var(--border-primary)'; }}
              >
                <LogIn size={15} style={{ color: 'var(--text-secondary)' }} />
                Customer Login
              </Link>
              <Link 
                to="/business/login" 
                className="btn-primary" 
                style={{ 
                  padding: '8px 18px', 
                  fontSize: '13px',
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  borderRadius: '8px',
                  boxShadow: '0 2px 10px rgba(255,107,0,0.15)',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.boxShadow = '0 4px 14px rgba(255,107,0,0.2)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 2px 10px rgba(255,107,0,0.15)'; }}
              >
                Business Login
                <Store size={15} />
              </Link>
            </div>
          )}

        </div>

      </div>
    </header>
  );
};

export default Navbar;
