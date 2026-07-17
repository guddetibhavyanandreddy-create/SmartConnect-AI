import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  Sparkles, ArrowRight, Utensils, Pill, HeartPulse, Wrench, 
  Scissors, Dumbbell, ShieldCheck, Check, MessageSquare, Send,
  Cpu, Users, Star, Cake, ChevronRight, Activity, Zap, CheckCircle2, Clock
} from 'lucide-react';

const LANDING_CATEGORIES = [
  { 
    id: 'pharmacy', 
    name: 'Pharmacy', 
    icon: <Pill size={32} />, 
    desc: 'RxBot handles stock validation, prescription uploads, and automated refills with zero human intervention.', 
    color: '#3b82f6',
    gradient: 'linear-gradient(135deg, #eff6ff 0%, #bfdbfe 100%)',
    image: 'https://images.unsplash.com/photo-1585435557343-3b092031a831?auto=format&fit=crop&q=80&w=600',
    stats: { businesses: '1.2k+', rating: '4.9/5' }
  },
  { 
    id: 'restaurant', 
    name: 'Restaurant', 
    icon: <Utensils size={32} />, 
    desc: 'Gourmet concierge manages dynamic reservations, menu pairing recommendations, and instant ordering.', 
    color: '#e11d48',
    gradient: 'linear-gradient(135deg, #fff1f2 0%, #fecdd3 100%)',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=600',
    stats: { businesses: '3.5k+', rating: '4.8/5' }
  },
  { 
    id: 'garage', 
    name: 'Garage & Auto', 
    icon: <Wrench size={32} />, 
    desc: 'GearBot calculates repair quotes, analyzes warning signs, and automates service bay scheduling.', 
    color: '#ea580c',
    gradient: 'linear-gradient(135deg, #fff7ed 0%, #fed7aa 100%)',
    image: 'https://images.unsplash.com/photo-1530046339160-ce3e530c7d2f?auto=format&fit=crop&q=80&w=600',
    stats: { businesses: '850+', rating: '4.7/5' }
  },
  { 
    id: 'salon', 
    name: 'Salon & Spa', 
    icon: <Scissors size={32} />, 
    desc: 'Stylist scheduler coordinates luxury services, calculates pricing, and manages personalized beauty slots.', 
    color: '#db2777',
    gradient: 'linear-gradient(135deg, #fdf2f8 0%, #fbcfe8 100%)',
    image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=600',
    stats: { businesses: '2.1k+', rating: '4.9/5' }
  },
  { 
    id: 'clinic', 
    name: 'Clinic / Medical', 
    icon: <HeartPulse size={32} />, 
    desc: 'Medical desk assistant manages doctor availability, patient intake, and securely routes OPD timings.', 
    color: '#0ea5e9',
    gradient: 'linear-gradient(135deg, #f0f9ff 0%, #bae6fd 100%)',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=600',
    stats: { businesses: '620+', rating: '4.9/5' }
  },
  { 
    id: 'gym', 
    name: 'Gym & Fitness', 
    icon: <Dumbbell size={32} />, 
    desc: 'FlexBot coordinates membership plans, tracks trainer rosters, and handles access pass queries.', 
    color: '#7c3aed',
    gradient: 'linear-gradient(135deg, #f5f3ff 0%, #ddd6fe 100%)',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=600',
    stats: { businesses: '1.4k+', rating: '4.8/5' }
  }
];

const PREVIEW_SCRIPTS = {
  restaurant: {
    title: 'Spice Route AI Helper',
    greeting: "Welcome! 🍽️ Ask me about our specials or reserve a table for tonight.",
    suggestions: ["What are tonight's specials?", "Book a table for 2"]
  },
  pharmacy: {
    title: 'MediCare Stock Assistant',
    greeting: "Hello! 💊 Check our active strip inventories or ask about delivery.",
    suggestions: ["Do you have Paracetamol?", "Do you deliver today?"]
  },
  garage: {
    title: 'Gear Diagnostic Assistant',
    greeting: "Hi! 🔧 Tell me what warning signs your vehicle has for a quote estimate.",
    suggestions: ["How much is an oil change?", "My check engine light is on"]
  }
};

const Home = () => {
  const navigate = useNavigate();
  const [activePreviewCat, setActivePreviewCat] = useState('restaurant');
  const [messages, setMessages] = useState([
    { id: 'welcome', role: 'ai', text: PREVIEW_SCRIPTS.restaurant.greeting }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatScrollRef = useRef(null);

  const script = PREVIEW_SCRIPTS[activePreviewCat];

  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handlePreviewSwitch = (catId) => {
    setActivePreviewCat(catId);
    setMessages([
      { id: 'welcome', role: 'ai', text: PREVIEW_SCRIPTS[catId].greeting }
    ]);
    setInputText('');
    setIsTyping(false);
  };

  const handleSendMessage = (textToSend) => {
    const text = textToSend || inputText;
    if (!text.trim() || isTyping) return;

    const userMsg = { id: Math.random().toString(36).slice(2), role: 'user', text };
    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    setTimeout(() => {
      let responseText = '';
      const q = text.toLowerCase();
      if (activePreviewCat === 'restaurant') {
        if (q.includes('special') || q.includes('menu')) {
          responseText = "Tonight's specials are:\n- **Butter Chicken** (₹420)\n- **Paneer Tikka** (₹320)\nWould you like me to book a table for tonight?";
        } else if (q.includes('book') || q.includes('table') || q.includes('reserv')) {
          responseText = "I can arrange that! We have dining tables open at 7:30 PM and 8:45 PM. Let me know which slot you'd like.";
        } else {
          responseText = "I can share today's menu, specials, or check dining reservation slots. Ask me anything!";
        }
      } else if (activePreviewCat === 'pharmacy') {
        if (q.includes('paracetamol') || q.includes('stock')) {
          responseText = "Yes! We have Paracetamol 500mg in stock (₹22 per strip of 10). Would you like to reserve a strip for pickup?";
        } else if (q.includes('deliver') || q.includes('home')) {
          responseText = "Yes, we offer home delivery. Orders placed before 8 PM are delivered within 45 minutes.";
        } else {
          responseText = "I can check medicine stocks, set dosage alerts, or verify prescriptions. How can I help you?";
        }
      } else if (activePreviewCat === 'garage') {
        if (q.includes('oil') || q.includes('change') || q.includes('price')) {
          responseText = "A synthetic engine oil change starts at ₹2,499. This includes a full filter replacement and safety fluid check.";
        } else if (q.includes('light') || q.includes('engine') || q.includes('diagnose')) {
          responseText = "An engine check light scan is recommended (estimated diagnostic check fee: ₹1,500). Shall I reserve a slot?";
        } else {
          responseText = "I can calculate repair quotes, analyze warning signs, and check service slots. Let me know what symptoms your car has!";
        }
      }

      setIsTyping(false);
      const aiMsgId = Math.random().toString(36).slice(2);
      const aiMsg = { id: aiMsgId, role: 'ai', text: '' };
      setMessages(prev => [...prev, aiMsg]);

      let currentLen = 0;
      const interval = setInterval(() => {
        currentLen += 15;
        setMessages(prev => prev.map(m => {
          if (m.id === aiMsgId) {
            return { ...m, text: responseText.slice(0, currentLen) };
          }
          return m;
        }));

        if (currentLen >= responseText.length) {
          clearInterval(interval);
        }
      }, 15);

    }, 850);
  };

  return (
    <div className="landing-container mx-auto w-full animate-fade-in" style={{ backgroundColor: 'transparent', overflow: 'hidden' }}>
      
      {/* 1. HERO SECTION: Premium Split Layout */}
      <section style={{
        minHeight: 'calc(100vh - 60px)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '60px 0 0 0',
        borderBottom: '1px solid var(--border-primary)',
        backgroundColor: 'transparent',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Animated Background SVG Logo Watermark */}
        <div style={{
          position: 'absolute', top: '50%', right: '-10%',
          transform: 'translateY(-50%)',
          opacity: 0.03, pointerEvents: 'none', zIndex: 0,
          width: '80vw', height: '80vw', maxWidth: '1000px', maxHeight: '1000px'
        }}>
          <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
            <circle cx="12" cy="20" r="8" fill="var(--color-primary)" />
            <circle cx="20" cy="12" r="8" fill="var(--color-primary)" />
            <path d="M12 20L20 12" stroke="var(--color-primary)" strokeWidth="2.5" />
          </svg>
        </div>

        {/* Dynamic Gradients */}
        <div style={{ position: 'absolute', top: '-10%', left: '-5%', width: '600px', height: '600px', background: 'radial-gradient(circle, rgba(255,107,0,0.06) 0%, rgba(255,107,0,0) 70%)', borderRadius: '50%', zIndex: 0, animation: 'float-slow 8s infinite alternate' }}></div>
        <div style={{ position: 'absolute', bottom: '-20%', right: '10%', width: '800px', height: '800px', background: 'radial-gradient(circle, rgba(37,99,235,0.04) 0%, rgba(37,99,235,0) 70%)', borderRadius: '50%', zIndex: 0, animation: 'float-medium 10s infinite alternate-reverse' }}></div>

        <div className="mx-auto w-full max-w-7xl px-5" style={{
          position: 'relative',
          zIndex: 2,
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(480px, 1fr))',
          gap: '64px',
          alignItems: 'center',
          flex: 1
        }}>
          
          {/* Left Column: Typography & CTAs */}
          <div className="animate-text-stagger" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', textAlign: 'left', paddingBottom: '40px' }}>
            
            <div style={{
              display: 'inline-flex', padding: '8px 16px', borderRadius: '9999px', gap: '8px',
              backgroundColor: 'var(--color-primary-subtle)', border: '1px solid rgba(255,107,0,0.12)',
              alignItems: 'center', marginBottom: '24px'
            }}>
              <Sparkles size={14} style={{ color: 'var(--color-primary)' }} />
              <span style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--color-primary)' }}>Introducing SmartConnect AI</span>
            </div>
            
            <h1 style={{
              fontSize: 'clamp(48px, 6vw, 76px)', fontWeight: 900, lineHeight: 1.05,
              color: 'var(--text-primary)', letterSpacing: '-0.04em', margin: 0
            }}>
              SmartConnect{' '}
              <span style={{ color: 'var(--color-primary)', position: 'relative', display: 'inline-block' }}>
                AI
                <svg viewBox="0 0 300 12" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ position: 'absolute', bottom: '-4px', left: '0', width: '100%', height: '12px', pointerEvents: 'none' }}>
                  <path d="M2 8 Q75 2, 150 6 Q225 10, 298 4" stroke="var(--color-primary)" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.3" />
                </svg>
              </span>
            </h1>

            <p style={{
              fontSize: 'clamp(18px, 2vw, 22px)', color: 'var(--text-secondary)',
              lineHeight: 1.6, maxWidth: '600px', margin: '24px 0 36px 0', fontWeight: 400
            }}>
              Deploy hyper-personalized storefronts equipped with dedicated, domain-trained AI assistants—built for your inventory and workflows in seconds.
            </p>

            <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
              <button onClick={() => navigate('/businesses')} className="btn-primary" style={{
                height: '56px', padding: '0 36px', borderRadius: '12px', fontSize: '16px', fontWeight: 700, gap: '10px',
                boxShadow: '0 8px 24px rgba(255, 107, 0, 0.25)'
              }}>
                Explore Businesses <ArrowRight size={18} />
              </button>
            </div>
          </div>

          {/* Right Column: 3 Floating Chat Windows */}
          <div style={{ position: 'relative', width: '100%', height: '540px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            
            {/* Window 1: Pharmacy (Top Left) */}
            <div className="animate-float-slow" style={{
              position: 'absolute', top: '0', left: '0', width: '320px', zIndex: 3,
              backgroundColor: '#ffffff', borderRadius: '16px', boxShadow: '0 20px 40px rgba(0,0,0,0.08)',
              border: '1px solid var(--border-light)', overflow: 'hidden'
            }}>
              <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--border-light)', backgroundColor: '#f8fafc', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ width: '28px', height: '28px', borderRadius: '6px', backgroundColor: '#eff6ff', color: '#3b82f6', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Pill size={14}/></div>
                <div style={{ fontWeight: 700, fontSize: '13px', color: 'var(--text-primary)' }}>Pharmacy AI</div>
              </div>
              <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '13px' }}>
                <div style={{ alignSelf: 'flex-end', backgroundColor: '#f1f5f9', padding: '10px 14px', borderRadius: '12px 12px 0 12px', color: 'var(--text-secondary)' }}>
                  Do you have Dolo 650?
                </div>
                <div style={{ alignSelf: 'flex-start', backgroundColor: 'var(--color-primary-subtle)', padding: '10px 14px', borderRadius: '12px 12px 12px 0', color: 'var(--color-primary)', fontWeight: 500 }}>
                  Yes, Dolo 650 is available. We have 24 strips in stock for ₹32 each.
                </div>
              </div>
            </div>

            {/* Window 2: Restaurant (Center Right) */}
            <div className="animate-float-medium animate-float-delay-1" style={{
              position: 'absolute', top: '160px', right: '0', width: '320px', zIndex: 2,
              backgroundColor: '#ffffff', borderRadius: '16px', boxShadow: '0 20px 40px rgba(0,0,0,0.08)',
              border: '1px solid var(--border-light)', overflow: 'hidden'
            }}>
              <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--border-light)', backgroundColor: '#f8fafc', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ width: '28px', height: '28px', borderRadius: '6px', backgroundColor: '#fff1f2', color: '#e11d48', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Utensils size={14}/></div>
                <div style={{ fontWeight: 700, fontSize: '13px', color: 'var(--text-primary)' }}>Restaurant AI</div>
              </div>
              <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '13px' }}>
                <div style={{ alignSelf: 'flex-end', backgroundColor: '#f1f5f9', padding: '10px 14px', borderRadius: '12px 12px 0 12px', color: 'var(--text-secondary)' }}>
                  Book a table for four tonight.
                </div>
                <div style={{ alignSelf: 'flex-start', backgroundColor: 'var(--color-primary-subtle)', padding: '10px 14px', borderRadius: '12px 12px 12px 0', color: 'var(--color-primary)', fontWeight: 500 }}>
                  Confirmed! I've reserved a table for 4 at 8:00 PM. See you tonight!
                </div>
              </div>
            </div>

            {/* Window 3: Garage (Bottom Left) */}
            <div className="animate-float-fast animate-float-delay-2" style={{
              position: 'absolute', bottom: '0', left: '20px', width: '320px', zIndex: 4,
              backgroundColor: '#ffffff', borderRadius: '16px', boxShadow: '0 20px 40px rgba(0,0,0,0.08)',
              border: '1px solid var(--border-light)', overflow: 'hidden'
            }}>
              <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--border-light)', backgroundColor: '#f8fafc', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ width: '28px', height: '28px', borderRadius: '6px', backgroundColor: '#fff7ed', color: '#ea580c', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Wrench size={14}/></div>
                <div style={{ fontWeight: 700, fontSize: '13px', color: 'var(--text-primary)' }}>Garage AI</div>
              </div>
              <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '13px' }}>
                <div style={{ alignSelf: 'flex-end', backgroundColor: '#f1f5f9', padding: '10px 14px', borderRadius: '12px 12px 0 12px', color: 'var(--text-secondary)' }}>
                  My car makes a clicking noise while starting.
                </div>
                <div style={{ alignSelf: 'flex-start', backgroundColor: 'var(--color-primary-subtle)', padding: '10px 14px', borderRadius: '12px 12px 12px 0', color: 'var(--color-primary)', fontWeight: 500 }}>
                  That usually indicates a weak battery or faulty starter motor. Shall I book a diagnostic check for tomorrow morning?
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Trusted By Marquee */}
        <div style={{ width: '100%', marginTop: 'auto', borderTop: '1px solid var(--border-light)', backgroundColor: '#ffffff', padding: '24px 0', zIndex: 2 }}>
          <div className="mx-auto w-full max-w-7xl px-5 flex items-center gap-8">
            <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.05em', flexShrink: 0 }}>Trusted by innovators</span>
            <div className="marquee-container" style={{ flex: 1 }}>
              <div className="marquee-content" style={{ display: 'flex', gap: '80px', alignItems: 'center', color: '#94a3b8' }}>
                {[1, 2].map(set => (
                  <React.Fragment key={set}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700, fontSize: '20px', transition: 'all 0.3s ease', cursor: 'default' }} onMouseOver={(e) => { e.currentTarget.style.color = '#0f172a'; }} onMouseOut={(e) => { e.currentTarget.style.color = '#94a3b8'; }}><Cpu size={26}/> TechCorp</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700, fontSize: '20px', transition: 'all 0.3s ease', cursor: 'default' }} onMouseOver={(e) => { e.currentTarget.style.color = '#0f172a'; }} onMouseOut={(e) => { e.currentTarget.style.color = '#94a3b8'; }}><HeartPulse size={26}/> ApexHealth</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700, fontSize: '20px', transition: 'all 0.3s ease', cursor: 'default' }} onMouseOver={(e) => { e.currentTarget.style.color = '#0f172a'; }} onMouseOut={(e) => { e.currentTarget.style.color = '#94a3b8'; }}><Utensils size={26}/> Gusto</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700, fontSize: '20px', transition: 'all 0.3s ease', cursor: 'default' }} onMouseOver={(e) => { e.currentTarget.style.color = '#0f172a'; }} onMouseOut={(e) => { e.currentTarget.style.color = '#94a3b8'; }}><Scissors size={26}/> Glamour</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700, fontSize: '20px', transition: 'all 0.3s ease', cursor: 'default' }} onMouseOver={(e) => { e.currentTarget.style.color = '#0f172a'; }} onMouseOut={(e) => { e.currentTarget.style.color = '#94a3b8'; }}><Wrench size={26}/> AutoFix</div>
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PREMIUM CATEGORY GRID */}
      <section style={{ padding: '120px 0', backgroundColor: '#fcfcfd', position: 'relative', overflow: 'hidden' }}>
        {/* Floating Background Elements */}
        <div style={{ position: 'absolute', top: '-10%', left: '-5%', width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(255,107,0,0.03) 0%, rgba(255,107,0,0) 70%)', borderRadius: '50%', zIndex: 0 }}></div>
        <div style={{ position: 'absolute', bottom: '10%', right: '-10%', width: '600px', height: '600px', background: 'radial-gradient(circle, rgba(37,99,235,0.03) 0%, rgba(37,99,235,0) 70%)', borderRadius: '50%', zIndex: 0 }}></div>

        <div className="mx-auto w-full max-w-7xl px-5" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ textAlign: 'center', marginBottom: '72px' }}>
            <span style={{ 
              display: 'inline-flex', alignItems: 'center', gap: '6px',
              padding: '6px 14px', borderRadius: '20px', 
              backgroundColor: 'rgba(255,107,0,0.08)', color: 'var(--color-primary)', 
              fontSize: '12px', fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase' 
            }}>
              <Sparkles size={14} /> Domain Intelligence
            </span>
            <h2 style={{ fontSize: 'clamp(32px, 4vw, 48px)', fontWeight: 800, color: 'var(--text-primary)', marginTop: '20px', letterSpacing: '-0.03em', lineHeight: 1.1 }}>
              Purpose-built AI for your industry.
            </h2>
            <p style={{ fontSize: '18px', color: 'var(--text-secondary)', maxWidth: '640px', margin: '16px auto 0 auto', lineHeight: 1.6 }}>
              Whether you're running a busy kitchen or a high-end salon, SmartConnect adapts instantly. Pre-trained models, specialized UI widgets, and custom workflows ready in seconds.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '32px' }}>
            {LANDING_CATEGORIES.map((cat, i) => (
              <Link 
                to={`/businesses?category=${cat.id}`} 
                key={cat.id} 
                className="premium-category-card animate-fade-in" 
                style={{ 
                  animationDelay: `${i * 100}ms`,
                  display: 'flex', flexDirection: 'column',
                  backgroundColor: '#ffffff',
                  borderRadius: '24px',
                  overflow: 'hidden',
                  textDecoration: 'none',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.04), 0 1px 3px rgba(0,0,0,0.02)',
                  border: '1px solid rgba(0,0,0,0.05)',
                  transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                  position: 'relative'
                }}
              >
                {/* Image Section */}
                <div style={{ position: 'relative', height: '220px', width: '100%', overflow: 'hidden', background: cat.gradient }}>
                  <img 
                    src={cat.image} 
                    alt={cat.name} 
                    style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.95, mixBlendMode: 'multiply' }} 
                  />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 100%)' }}></div>
                  
                  {/* Floating Icon */}
                  <div style={{
                    position: 'absolute', bottom: '20px', left: '24px',
                    width: '64px', height: '64px', borderRadius: '16px',
                    backgroundColor: 'rgba(255,255,255,0.95)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: cat.color,
                    boxShadow: '0 8px 30px rgba(0,0,0,0.12)',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255,255,255,0.5)'
                  }}>
                    {cat.icon}
                  </div>
                  
                  {/* Stats Badge */}
                  <div style={{
                    position: 'absolute', top: '20px', right: '20px',
                    padding: '6px 12px', borderRadius: '20px',
                    backgroundColor: 'rgba(0,0,0,0.4)',
                    backdropFilter: 'blur(8px)',
                    color: '#ffffff', fontSize: '12px', fontWeight: 600,
                    display: 'flex', alignItems: 'center', gap: '6px',
                    border: '1px solid rgba(255,255,255,0.15)'
                  }}>
                    <Star size={12} fill="#eab308" color="#eab308" /> {cat.stats.rating} 
                  </div>
                </div>

                {/* Content Section */}
                <div style={{ padding: '32px 24px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                    <h3 style={{ fontSize: '22px', fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.02em', margin: 0 }}>{cat.name}</h3>
                    <span style={{ fontSize: '13px', color: cat.color, fontWeight: 700, backgroundColor: `${cat.color}15`, padding: '4px 10px', borderRadius: '12px' }}>
                      {cat.stats.businesses} Stores
                    </span>
                  </div>
                  
                  <p style={{ fontSize: '14.5px', color: 'var(--text-secondary)', lineHeight: 1.6, flex: 1, margin: 0 }}>
                    {cat.desc}
                  </p>
                  
                  {/* Action Link */}
                  <div className="category-action-link" style={{ 
                    marginTop: '28px', display: 'flex', alignItems: 'center', gap: '8px', 
                    fontSize: '14px', fontWeight: 700, color: 'var(--text-primary)',
                    borderTop: '1px solid rgba(0,0,0,0.06)', paddingTop: '20px',
                    transition: 'color 0.2s ease'
                  }}>
                    Explore AI {cat.name} <ArrowRight size={16} className="action-arrow" style={{ transition: 'transform 0.3s ease' }} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. BUSINESS VS CUSTOMER ADVANTAGES: Premium SaaS visual checkmarks */}
      <section style={{ padding: '90px 0', borderBottom: '1px solid var(--border-primary)', backgroundColor: 'transparent' }}>
        <div className="mx-auto w-full max-w-7xl px-5 grid-2 gap-4">
          
          {/* For Business Owners */}
          <div className="card glass-card" style={{ padding: '36px' }}>
            <h3 style={{ fontSize: '18px', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Cpu size={20} style={{ color: 'var(--color-primary)' }} />
              <span>For Business Owners</span>
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {[
                "Instant AI website generation with pre-populated services & catalogs",
                "Domain-trained assistant handles booking reservations, orders, and inquiries",
                "Clean performance insights detailing lead conversions and traffic trends",
                "Adaptive settings matching your category: menu filters, timeslot logs, and catalogs"
              ].map((b, i) => (
                <div key={i} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', fontSize: '14px' }}>
                  <Check size={16} className="text-emerald-500" style={{ marginTop: '3px', color: 'var(--color-success)', flexShrink: 0 }} />
                  <span style={{ color: 'var(--text-secondary)', lineHeight: 1.4 }}>{b}</span>
                </div>
              ))}
            </div>
          </div>

          {/* For Customers */}
          <div className="card glass-card" style={{ padding: '36px' }}>
            <h3 style={{ fontSize: '18px', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Users size={20} style={{ color: 'var(--color-primary)' }} />
              <span>For Your Customers</span>
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {[
                "Get instant answers 24/7 on inventory stocks, pricing, and operating times",
                "Book slots, schedule consultations, or calculate estimates right inside the chat",
                "Secure, intuitive interfaces matching standard ChatGPT layouts",
                "Interactive diagnostic toolkits, dosage builders, or mortgage calculators"
              ].map((b, i) => (
                <div key={i} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', fontSize: '14px' }}>
                  <Check size={16} className="text-emerald-500" style={{ marginTop: '3px', color: 'var(--color-success)', flexShrink: 0 }} />
                  <span style={{ color: 'var(--text-secondary)', lineHeight: 1.4 }}>{b}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* 4. HOW IT WORKS */}
      <section style={{ padding: '90px 0', borderBottom: '1px solid var(--border-primary)', backgroundColor: 'transparent' }}>
        <div className="mx-auto w-full max-w-7xl px-5">
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <span className="badge badge-primary" style={{ padding: '6px 12px', borderRadius: '20px' }}>Simple Protocol</span>
            <h2 className="section-title" style={{ marginTop: '16px' }}>Three Steps to Deploy</h2>
            <p className="section-subtitle">Set up your storefront AI assistant in under 60 seconds.</p>
          </div>

          <div className="grid-3">
            {[
              { step: '01', title: 'Register Account', desc: 'Provide your basic store details and select your industry category (e.g. Pharmacy, Restaurant).' },
              { step: '02', title: 'AI Adaptation', desc: 'Our platform automatically models your custom database, populating catalog templates, layouts, and FAQs.' },
              { step: '03', title: 'Go Live', desc: 'Share your personalized profile URL. The built-in AI assistant begins capturing leads and reservations immediately.' }
            ].map((s) => (
              <div key={s.step} className="card glass-card flex-col" style={{ gap: '12px', padding: '32px' }}>
                <span style={{ fontSize: '36px', fontWeight: 800, color: 'var(--color-primary)', opacity: 0.15 }}>{s.step}</span>
                <h3 style={{ fontSize: '16px', fontWeight: 700, color: 'var(--text-primary)' }}>{s.title}</h3>
                <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ padding: '40px 0', backgroundColor: 'transparent', borderTop: '1px solid var(--border-primary)' }}>
        <div className="mx-auto w-full max-w-7xl px-5 flex justify-between items-center" style={{ flexWrap: 'wrap', gap: '20px' }}>
          <span style={{ fontSize: '13px', color: 'var(--text-tertiary)' }}>© 2026 SmartConnect AI. Built for premium local storefront scaling.</span>
          <div style={{ display: 'flex', gap: '24px', fontSize: '13px', color: 'var(--text-secondary)', fontWeight: 500 }}>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">API Integrations</a>
          </div>
        </div>
      </footer>

    </div>
  );
};

export default Home;
