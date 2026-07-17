import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Sparkles, CheckCircle2, ShieldAlert, Store, Rocket, Eye, EyeOff } from 'lucide-react';

const Register = ({ initialRole = 'business' }) => {
  const navigate = useNavigate();
  const { register, user } = useAuth();
  const [error, setError] = useState('');

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [businessName, setBusinessName] = useState('');
  const [category, setCategory] = useState('restaurant');
  const [customerName, setCustomerName] = useState('');

  // Password strength states
  const [strengthScore, setStrengthScore] = useState(0); // 0 to 3
  const [strengthLabel, setStrengthLabel] = useState('Weak');

  // Onboarding simulation steps
  const [isOnboarding, setIsOnboarding] = useState(false);
  const [onboardingStep, setOnboardingStep] = useState(0);
  const onboardingLabels = [
    "Personalizing storefront website structure...",
    "Instantiating category-adapted components...",
    "Seeding sample catalog and price indexes...",
    "Pre-training dedicated domain AI assistant...",
    "Securing operational dashboard credentials..."
  ];

  // Auto redirect if already logged in
  useEffect(() => {
    if (user && !isOnboarding) {
      navigate(user.role === 'business' ? '/business/dashboard' : '/customer/dashboard');
    }
  }, [user, navigate, isOnboarding]);

  // Compute password strength
  const handlePasswordChange = (e) => {
    const val = e.target.value;
    setPassword(val);

    if (!val) {
      setStrengthScore(0);
      setStrengthLabel('Weak');
      return;
    }

    let score = 0;
    if (val.length >= 8) score++;
    if (/[A-Z]/.test(val) && /[0-9]/.test(val)) score++;
    if (/[^A-Za-z0-9]/.test(val)) score++;

    setStrengthScore(score);
    if (score === 0) setStrengthLabel('Weak');
    else if (score === 1) setStrengthLabel('Weak');
    else if (score === 2) setStrengthLabel('Fair');
    else if (score === 3) setStrengthLabel('Strong');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    // For registration: Trigger onboarding simulation animation
    setIsOnboarding(true);
  };

  const handleQuickDemoSignup = (e) => {
    e.preventDefault();
    const demoNames = ["Aroma Espresso", "Apollo Diagnostic", "Sweet Crust Bakery", "Forge Strength Gym", "Toni styling Spa", "Bosch Repairs"];
    const demoCats = ["restaurant", "clinic", "bakery", "gym", "salon", "garage"];
    const randIdx = Math.floor(Math.random() * demoNames.length);
    
    const randomName = demoNames[randIdx];
    const randomCat = demoCats[randIdx];
    const randomEmail = `demo.${randomCat}.${Math.floor(Math.random() * 900 + 100)}@smartconnect.ai`;
    
    setBusinessName(randomName);
    setCategory(randomCat);
    setEmail(randomEmail);
    setPassword("demo1234");
    setStrengthScore(3);
    setStrengthLabel("Strong");
    
    // Trigger submission directly
    setIsOnboarding(true);
  };

  // Onboarding sequence execution
  useEffect(() => {
    if (!isOnboarding) return;

    if (onboardingStep < onboardingLabels.length) {
      const timer = setTimeout(() => {
        setOnboardingStep(prev => prev + 1);
      }, 350); // slightly slower for better premium feel
      return () => clearTimeout(timer);
    } else {
      // Completed onboarding: actually register
      const runRegister = async () => {
        const res = await register({
          name: initialRole === 'customer' ? customerName || 'New Customer' : businessName,
          email,
          password,
          category,
          role: initialRole
        });
        setIsOnboarding(false);
        setOnboardingStep(0);
        if (res.ok) {
          navigate(res.user?.role === 'business' ? '/business/dashboard' : '/customer/dashboard');
        } else {
          setError(res.error);
        }
      };
      runRegister();
    }
  }, [isOnboarding, onboardingStep]);

  return (
    <div className="flex items-center justify-center animate-fade-in" style={{ minHeight: 'calc(100vh - 60px)', backgroundColor: 'transparent', padding: '40px 20px' }}>
      
      {/* Onboarding Wizard Simulation Overlay */}
      {isOnboarding && (
        <div style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: 'rgba(255, 255, 255, 0.9)',
          backdropFilter: 'blur(10px)',
          zIndex: 9999,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <div className="card" style={{ width: '100%', maxWidth: '480px', padding: '48px', textAlign: 'center', backgroundColor: '#ffffff', border: '1px solid var(--border-light)', boxShadow: '0 20px 60px rgba(0,0,0,0.06)' }}>
            <Sparkles size={40} className="animate-pulse" style={{ color: 'var(--color-primary)', margin: '0 auto 24px auto' }} />
            <h3 style={{ fontSize: '22px', fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.02em', marginBottom: '8px' }}>Configuring AI Platform...</h3>
            <p style={{ fontSize: '14px', color: 'var(--text-tertiary)', marginBottom: '40px', lineHeight: 1.5 }}>Please wait while we automatically generate your personalized storefront and dashboard.</p>
            
            {/* Step list indicator */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', textAlign: 'left', padding: '0 20px' }}>
              {onboardingLabels.map((lbl, idx) => {
                const isDone = onboardingStep > idx;
                const isActive = onboardingStep === idx;
                
                return (
                  <div key={idx} style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '14px',
                    fontSize: '14px',
                    color: isDone ? 'var(--text-primary)' : isActive ? 'var(--color-primary)' : 'var(--text-tertiary)',
                    fontWeight: isActive || isDone ? 600 : 400,
                    transition: 'all 0.3s ease'
                  }}>
                    {isDone ? (
                      <CheckCircle2 size={18} className="text-emerald-500" style={{ color: 'var(--color-success)', flexShrink: 0 }} />
                    ) : isActive ? (
                      <div className="loading-spinner" style={{ width: '16px', height: '16px', borderRadius: '50%', border: '2.5px solid var(--color-primary)', borderTopColor: 'transparent', animation: 'spin 0.8s linear infinite', flexShrink: 0 }} />
                    ) : (
                      <div style={{ width: '16px', height: '16px', borderRadius: '50%', border: '2px solid var(--border-primary)', flexShrink: 0, opacity: 0.3 }} />
                    )}
                    <span>{lbl}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Container wrapper for Auth glass card */}
      <div style={{ position: 'relative', width: '100%', maxWidth: '480px', margin: '0 auto', zIndex: 1 }}>
        {/* Premium ambient glows */}
        <div style={{
          position: 'absolute',
          top: '-30px',
          right: '-30px',
          width: '240px',
          height: '240px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255, 107, 0, 0.1) 0%, rgba(255, 255, 255, 0) 70%)',
          filter: 'blur(30px)',
          pointerEvents: 'none',
          zIndex: 0
        }}></div>

        {/* Main Authentication Card */}
        <div className="card glass-card" style={{ width: '100%', padding: '48px', position: 'relative', zIndex: 2, border: '1px solid var(--border-light)', boxShadow: '0 20px 40px rgba(0,0,0,0.04)' }}>
        
        {/* Header section */}
        <div style={{ textAlign: 'center', marginBottom: '36px' }}>
          <div style={{ width: '56px', height: '56px', backgroundColor: 'var(--color-primary-subtle)', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px auto', color: 'var(--color-primary)' }}>
            <Store size={28} />
          </div>
          <h2 style={{ fontSize: '26px', fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.03em', margin: 0 }}>{initialRole === 'customer' ? 'Create Customer Account' : 'Register Storefront'}</h2>
          <p style={{ fontSize: '14.5px', color: 'var(--text-secondary)', marginTop: '10px', lineHeight: 1.5 }}>{initialRole === 'customer' ? 'Join SmartConnect as a customer and unlock local discovery, AI assistance, and favorites.' : 'Join thousands of businesses scaling with AI. Setup takes less than 60 seconds.'}</p>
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

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {initialRole === 'customer' ? (
            <div className="form-group">
              <label className="input-label">Full Name</label>
              <input 
                type="text" 
                required 
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="e.g. Jane Doe" 
                className="input-field" 
                style={{ padding: '12px 16px' }}
              />
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div className="form-group">
                <label className="input-label">Business Name</label>
                <input 
                  type="text" 
                  required 
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="e.g. Spice Route" 
                  className="input-field" 
                  style={{ padding: '12px 16px' }}
                />
              </div>
              
              <div className="form-group">
                <label className="input-label">Business Category</label>
                <select 
                  value={category} 
                  onChange={(e) => setCategory(e.target.value)}
                  className="input-field"
                  style={{ cursor: 'pointer', padding: '12px 16px' }}
                >
                  <option value="restaurant">Restaurant & Fine Dining</option>
                  <option value="pharmacy">Pharmacy & Wellness</option>
                  <option value="grocery">Grocery Store</option>
                  <option value="electronics">Electronics Store</option>
                  <option value="clinic">Clinical Care Clinic</option>
                  <option value="garage">Automotive Garage</option>
                  <option value="salon">Salon & Wellness Spa</option>
                  <option value="bakery">Bakery & Sweets</option>
                  <option value="gym">Gym & Fitness</option>
                </select>
              </div>
            </div>
          )}

          <div className="form-group">
            <label className="input-label">Email Address</label>
            <input 
              type="text" 
              required 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@business.com" 
              className="input-field" 
              style={{ padding: '12px 16px' }}
            />
          </div>

          <div className="form-group">
            <label className="input-label">Password</label>
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
              <input 
                type={showPassword ? "text" : "password"} 
                required 
                value={password}
                onChange={handlePasswordChange}
                placeholder="Create a strong password" 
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

            {/* Password strength visual breakdown */}
            {password && (
              <div style={{ marginTop: '10px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: 'var(--text-secondary)' }}>
                  <span>Password Strength:</span>
                  <span style={{
                    fontWeight: 700,
                    color: strengthScore === 3 ? 'var(--color-success)' : strengthScore === 2 ? 'var(--color-warning)' : 'var(--color-danger)'
                  }}>{strengthLabel}</span>
                </div>
                
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '6px', height: '4px', borderRadius: '2px', overflow: 'hidden', marginTop: '6px', backgroundColor: 'var(--bg-active)' }}>
                  <div style={{ backgroundColor: strengthScore >= 1 ? (strengthScore === 3 ? 'var(--color-success)' : strengthScore === 2 ? 'var(--color-warning)' : 'var(--color-danger)') : 'transparent', transition: 'background-color 0.3s ease' }}></div>
                  <div style={{ backgroundColor: strengthScore >= 2 ? (strengthScore === 3 ? 'var(--color-success)' : 'var(--color-warning)') : 'transparent', transition: 'background-color 0.3s ease' }}></div>
                  <div style={{ backgroundColor: strengthScore >= 3 ? 'var(--color-success)' : 'transparent', transition: 'background-color 0.3s ease' }}></div>
                </div>
              </div>
            )}
          </div>

          <button type="submit" className="btn-primary w-full" style={{ marginTop: '16px', padding: '12px 20px', height: '48px', borderRadius: '12px', fontSize: '15px', gap: '8px', boxShadow: '0 4px 14px rgba(255,107,0,0.2)' }}>
            Deploy Storefront
            <Rocket size={16} />
          </button>

          <button 
            type="button"
            onClick={handleQuickDemoSignup}
            className="btn-secondary w-full"
            style={{ 
              marginTop: '4px', 
              height: '48px', 
              borderRadius: '12px', 
              borderColor: 'rgba(255, 107, 0, 0.2)', 
              color: 'var(--color-primary)',
              backgroundColor: 'var(--color-primary-subtle)',
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px'
            }}
          >
            <Sparkles size={16} />
            <span>One-Click Demo Deploy</span>
          </button>

          <div style={{ textAlign: 'center', marginTop: '16px', fontSize: '13px', color: 'var(--text-secondary)' }}>
            Already have an account?{' '}
            <Link to="/login" style={{ color: 'var(--color-primary)', fontWeight: 600, textDecoration: 'none' }}>
              Sign In
            </Link>
          </div>

        </form>

        </div>
      </div>

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>

    </div>
  );
};

export default Register;
