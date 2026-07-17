import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogIn, ShieldAlert, CheckCircle2, Eye, EyeOff, ArrowRight } from 'lucide-react';

const Login = ({ initialRole = 'customer' }) => {
  const navigate = useNavigate();
  const { login, user } = useAuth();
  const [error, setError] = useState('');

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Forgot password OTP simulation
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [otpStep, setOtpStep] = useState(0); // 0: input email, 1: input otp, 2: success
  const [otpCode, setOtpCode] = useState('');

  // Auto redirect if already logged in
  useEffect(() => {
    if (user) {
      if (user.role === 'business') {
        navigate('/business/dashboard');
      } else {
        navigate('/customer/dashboard');
      }
    }
  }, [user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const res = await login(email, password, initialRole);
    if (res.ok) {
      if (res.user?.role === 'business') {
        navigate('/business/dashboard');
      } else {
        navigate('/customer/dashboard');
      }
    } else {
      setError(res.error);
    }
  };

  const handleForgotSubmit = (e) => {
    e.preventDefault();
    if (otpStep === 0) {
      setOtpStep(1); // Send OTP
    } else if (otpStep === 1) {
      setOtpStep(2); // Verify success
    }
  };

  return (
    <div className="flex items-center justify-center animate-fade-in" style={{ minHeight: 'calc(100vh - 60px)', backgroundColor: 'transparent', padding: '40px 20px' }}>
      
      {/* Container wrapper for Auth glass card */}
      <div style={{ position: 'relative', width: '100%', maxWidth: '440px', margin: '0 auto', zIndex: 1 }}>
        {/* Premium ambient glows */}
        <div style={{
          position: 'absolute',
          top: '-45px',
          left: '-45px',
          width: '220px',
          height: '220px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255, 107, 0, 0.12) 0%, rgba(255, 255, 255, 0) 70%)',
          filter: 'blur(35px)',
          pointerEvents: 'none',
          zIndex: 0
        }}></div>

        {/* Main Authentication Card */}
        <div className="card glass-card" style={{ width: '100%', padding: '48px', position: 'relative', zIndex: 2, border: '1px solid var(--border-light)', boxShadow: '0 20px 40px rgba(0,0,0,0.04)' }}>
        
        {/* Header section */}
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{ width: '48px', height: '48px', backgroundColor: 'var(--color-primary-subtle)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px auto', color: 'var(--color-primary)' }}>
            <LogIn size={24} />
          </div>
          <h2 style={{ fontSize: '24px', fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.02em', margin: 0 }}>Welcome Back</h2>
          <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginTop: '8px', lineHeight: 1.5 }}>Sign in to manage your AI storefront and monitor operations.</p>
        </div>

        {/* Errors display */}
        {error && (
          <div style={{
            display: 'flex',
            gap: '10px',
            alignItems: 'center',
            backgroundColor: 'var(--color-danger-subtle)',
            border: '1px solid rgba(239, 68, 68, 0.15)',
            color: 'var(--color-danger)',
            padding: '12px 16px',
            borderRadius: 'var(--radius-md)',
            marginBottom: '24px',
            fontSize: '13px',
            fontWeight: 500
          }}>
            <ShieldAlert size={16} />
            <span>{error}</span>
          </div>
        )}

        {/* FORGOT PASSWORD WORKFLOW */}
        {showForgotPassword ? (
          <div className="animate-fade-in">
            <h3 style={{ fontSize: '18px', fontWeight: 800, marginBottom: '8px', letterSpacing: '-0.02em' }}>Reset Password</h3>
            <p style={{ fontSize: '13px', color: 'var(--text-tertiary)', marginBottom: '24px' }}>Simulated security token recovery.</p>
            
            <form onSubmit={handleForgotSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {otpStep === 0 && (
                <div className="form-group">
                  <label className="input-label">Email Address</label>
                  <input 
                    type="text" 
                    required 
                    value={forgotEmail}
                    onChange={(e) => setForgotEmail(e.target.value)}
                    placeholder="Email address or username" 
                    className="input-field" 
                  />
                  <button type="submit" className="btn-primary w-full mt-4" style={{ marginTop: '20px', height: '44px' }}>Send Verification Code</button>
                </div>
              )}

              {otpStep === 1 && (
                <div className="form-group">
                  <div className="alert alert-info" style={{ fontSize: '12.5px', backgroundColor: 'var(--color-primary-subtle)', color: 'var(--color-primary)', padding: '12px', borderRadius: '8px', marginBottom: '16px', border: '1px solid rgba(255, 107, 0, 0.1)' }}>
                    An OTP verification code was sent to: <strong>{forgotEmail}</strong>
                  </div>
                  <label className="input-label">Enter 6-Digit OTP</label>
                  <input 
                    type="text" 
                    required 
                    maxLength={6}
                    value={otpCode}
                    onChange={(e) => setOtpCode(e.target.value)}
                    placeholder="123456" 
                    className="input-field" 
                    style={{ textAlign: 'center', letterSpacing: '0.25em', fontSize: '16px', fontWeight: 700 }}
                  />
                  <button type="submit" className="btn-primary w-full mt-4" style={{ marginTop: '20px', height: '44px' }}>Verify Code</button>
                </div>
              )}

              {otpStep === 2 && (
                <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <CheckCircle2 size={36} className="text-emerald-500" style={{ color: 'var(--color-success)', margin: '0 auto' }} />
                  <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)' }}>Verification complete! Password recovery is allowed.</p>
                  <button 
                    type="button" 
                    onClick={() => { setShowForgotPassword(false); setOtpStep(0); }} 
                    className="btn-secondary w-full"
                    style={{ height: '44px' }}
                  >
                    Back to Login
                  </button>
                </div>
              )}
            </form>
            
            {otpStep === 0 && (
              <div style={{ textAlign: 'center', marginTop: '16px' }}>
                <button 
                  type="button" 
                  onClick={() => setShowForgotPassword(false)}
                  style={{ border: 'none', background: 'transparent', fontSize: '13px', color: 'var(--text-secondary)', cursor: 'pointer', fontWeight: 500 }}
                >
                  Return to Sign In
                </button>
              </div>
            )}
          </div>
        ) : (
          /* STANDARD LOGIN FORM */
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            
            <div className="form-group">
              <label className="input-label">Email Address</label>
              <input 
                type="text" 
                required 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address or username" 
                className="input-field" 
                style={{ padding: '12px 16px' }}
              />
            </div>

            <div className="form-group">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <label className="input-label" style={{ marginBottom: 0 }}>Password</label>
                <button 
                  type="button" 
                  onClick={() => { setShowForgotPassword(true); setOtpStep(0); }}
                  style={{ border: 'none', background: 'transparent', fontSize: '12px', color: 'var(--color-primary)', fontWeight: 600, cursor: 'pointer' }}
                >
                  Forgot Password?
                </button>
              </div>
              
              <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                <input 
                  type={showPassword ? "text" : "password"} 
                  required 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••" 
                  className="input-field" 
                  style={{ padding: '12px 16px', paddingRight: '40px' }}
                />
                <button 
                  type="button" 
                  onClick={() => setShowPassword(!showPassword)}
                  style={{ border: 'none', background: 'transparent', cursor: 'pointer', position: 'absolute', right: '12px', color: 'var(--text-tertiary)', padding: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button type="submit" className="btn-primary w-full" style={{ marginTop: '12px', padding: '12px 20px', height: '48px', borderRadius: '12px', fontSize: '15px', gap: '8px', boxShadow: '0 4px 14px rgba(255,107,0,0.2)' }}>
              Sign In to Console
              <ArrowRight size={16} />
            </button>
            
            <div style={{ textAlign: 'center', marginTop: '16px', fontSize: '13px', color: 'var(--text-secondary)' }}>
              Don't have an account?{' '}
              <Link to={initialRole === 'customer' ? '/customer/signup' : '/business/register'} style={{ color: 'var(--color-primary)', fontWeight: 600, textDecoration: 'none' }}>
                {initialRole === 'customer' ? 'Create Customer Account' : 'Register Storefront'}
              </Link>
            </div>

          </form>
        )}

        </div>
      </div>

    </div>
  );
};

export default Login;
