import React, { useEffect, useState, useRef } from 'react';
import { 
  Wifi, Battery, Send, Paperclip, Mic, User, Sparkles, Star, 
  MapPin, Clock, Calendar, Check, AlertCircle, ShoppingBag 
} from 'lucide-react';

const SIMULATION_SCRIPTS = {
  restaurant: [
    { role: 'ai', text: "Welcome to Spice Route! 🍽️ I am your Gourmet Concierge. How can I delight your palate today?" },
    { role: 'user', text: "What are your chef specials today?" },
    { role: 'ai', text: "Our top picks today are:\n- **Butter Chicken** (₹420)\n- **Paneer Tikka** (6 pcs - ₹320)\nWould you like to reserve a table?", widget: 'menu' },
    { role: 'user', text: "Yes, book a table for tonight" },
    { role: 'ai', text: "Select your preferred slot from our dining scheduler below:", widget: 'booking' }
  ],
  pharmacy: [
    { role: 'ai', text: "Hello! I'm RxBot at MediCare. 💊 Send me your prescription or ask about stock availability." },
    { role: 'user', text: "Do you have Paracetamol 500mg?" },
    { role: 'ai', text: "Yes, Paracetamol 500mg is in stock (₹22 per strip). Would you like me to set a dosage schedule?", widget: 'stock' },
    { role: 'user', text: "Yes, set a dosage reminder" },
    { role: 'ai', text: "Configure your dosage notifications below:", widget: 'dosage' }
  ],
  hospital: [
    { role: 'ai', text: "Welcome to Apex Care Clinical Support. 🩺 Search doctors, check OPD schedules, or book consultations." },
    { role: 'user', text: "Find a pediatrician doctor" },
    { role: 'ai', text: "We have pediatric slots available today. Browse doctor credentials below:", widget: 'doctor' }
  ],
  garage: [
    { role: 'ai', text: "GearBot here! 🔧 Select issues in our diagnostic checklist to compute repair quotes." },
    { role: 'user', text: "Run vehicle diagnosis check" },
    { role: 'ai', text: "Select your vehicle's symptoms to generate an instant estimate:", widget: 'diagnose' }
  ],
  salon: [
    { role: 'ai', text: "Glow Salon Style Assistant online. 💅 View hairstyles or select custom grooming listings." },
    { role: 'user', text: "Show style recommendations" },
    { role: 'ai', text: "Check out our visual hairstyle options:", widget: 'style' }
  ],
  gym: [
    { role: 'ai', text: "FlexBot active! 🏋️ I can outline memberships, personal training, or routines." },
    { role: 'user', text: "Show daily workout routine" },
    { role: 'ai', text: "Select your primary training focus below:", widget: 'workout' }
  ]
};

const SimulatorDevice = ({ activeCat }) => {
  const [chatMsgs, setChatMsgs] = useState([]);
  const [scriptIndex, setScriptIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    // Reset simulation when active category changes
    setChatMsgs([]);
    setScriptIndex(0);
    setIsTyping(false);
  }, [activeCat]);

  // Run automatic typing simulation step-by-step
  useEffect(() => {
    const script = SIMULATION_SCRIPTS[activeCat] || SIMULATION_SCRIPTS.restaurant;
    if (scriptIndex >= script.length) return;

    const nextMsg = script[scriptIndex];
    
    // Auto-typing timeouts
    const delay = nextMsg.role === 'ai' ? 1200 : 1800;
    
    const timer = setTimeout(() => {
      if (nextMsg.role === 'ai') {
        setIsTyping(true);
        setTimeout(() => {
          setChatMsgs(prev => [...prev, nextMsg]);
          setIsTyping(false);
          setScriptIndex(prev => prev + 1);
        }, 800);
      } else {
        setChatMsgs(prev => [...prev, nextMsg]);
        setScriptIndex(prev => prev + 1);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [activeCat, scriptIndex]);

  // Auto-scroll chat
  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMsgs, isTyping]);

  const renderWidget = (widgetName) => {
    if (widgetName === 'menu') {
      return (
        <div style={{ marginTop: '8px', border: '1px solid var(--border-light)', borderRadius: '8px', padding: '10px', backgroundColor: 'rgba(255,255,255,0.02)' }} className="animate-fade-up">
          <span style={{ fontSize: '10px', fontWeight: 700, color: 'var(--color-primary)' }}>🍽️ CHEF SELECTIONS</span>
          <div style={{ marginTop: '4px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px' }}>
              <span>Butter Chicken</span>
              <strong>₹420</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px' }}>
              <span>Paneer Tikka</span>
              <strong>₹320</strong>
            </div>
          </div>
        </div>
      );
    }
    if (widgetName === 'booking') {
      return (
        <div style={{ marginTop: '8px', border: '1px solid var(--border-light)', borderRadius: '8px', padding: '10px', backgroundColor: 'rgba(255,255,255,0.02)' }} className="animate-fade-up">
          <span style={{ fontSize: '10px', fontWeight: 700, color: 'var(--color-primary)' }}>📅 SELECT DINING SLOT</span>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px', marginTop: '6px' }}>
            <button className="booking-slot-btn booking-slot-btn-active">07:30 PM</button>
            <button className="booking-slot-btn">08:45 PM</button>
          </div>
        </div>
      );
    }
    if (widgetName === 'stock') {
      return (
        <div style={{ marginTop: '8px', border: '1px solid #34d39933', borderRadius: '8px', padding: '8px', backgroundColor: 'rgba(52,211,153,0.02)', color: '#34d399', fontSize: '10.5px' }} className="animate-fade-up">
          ✓ **In Stock:** Paracetamol 500mg — ₹22 (120 units available)
        </div>
      );
    }
    if (widgetName === 'dosage') {
      return (
        <div style={{ marginTop: '8px', border: '1px solid var(--border-light)', borderRadius: '8px', padding: '10px', backgroundColor: 'rgba(255,255,255,0.02)' }} className="animate-fade-up">
          <span style={{ fontSize: '10px', fontWeight: 700, color: 'var(--color-primary)' }}>⏰ DOSAGE SCHEDULER</span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginTop: '6px' }}>
            <div style={{ fontSize: '11px' }}>Dolo 650 — Twice Daily</div>
            <button className="btn-primary" style={{ padding: '4px', fontSize: '10px' }}>Save Alert</button>
          </div>
        </div>
      );
    }
    if (widgetName === 'doctor') {
      return (
        <div style={{ marginTop: '8px', border: '1px solid var(--border-light)', borderRadius: '8px', padding: '10px', backgroundColor: 'rgba(255,255,255,0.02)' }} className="animate-fade-up">
          <span style={{ fontSize: '10px', fontWeight: 700, color: 'var(--color-primary)', display: 'block', marginBottom: '6px' }}>🩺 PEDIATRICIANS</span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <div style={{ padding: '6px', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '4px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <strong style={{ fontSize: '11px' }}>Dr. Priya Nair</strong>
                <span style={{ display: 'block', fontSize: '9px', color: 'var(--text-secondary)' }}>OPD • 10 Yrs Exp</span>
              </div>
              <Check size={12} className="text-emerald-400" />
            </div>
          </div>
        </div>
      );
    }
    if (widgetName === 'diagnose') {
      return (
        <div style={{ marginTop: '8px', border: '1px solid var(--border-light)', borderRadius: '8px', padding: '10px', backgroundColor: 'rgba(255,255,255,0.02)' }} className="animate-fade-up">
          <span style={{ fontSize: '10px', fontWeight: 700, color: 'var(--color-primary)' }}>🔧 AUTO DIAGNOSTICS</span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', marginTop: '6px', fontSize: '10px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><input type="checkbox" defaultChecked /> Engine warning check (~₹2,000)</label>
            <label style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><input type="checkbox" /> Brakes squeaking noise (~₹1,500)</label>
          </div>
        </div>
      );
    }
    if (widgetName === 'style') {
      return (
        <div style={{ marginTop: '8px', border: '1px solid var(--border-light)', borderRadius: '8px', padding: '10px', backgroundColor: 'rgba(255,255,255,0.02)' }} className="animate-fade-up">
          <span style={{ fontSize: '10px', fontWeight: 700, color: 'var(--color-primary)' }}>💇 HAIRSTYLE GUIDES</span>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px', marginTop: '6px', fontSize: '10px' }}>
            <div style={{ border: '1px solid rgba(255,255,255,0.05)', padding: '4px', borderRadius: '4px', textAlign: 'center' }}>Classic Pixie</div>
            <div style={{ border: '1px solid rgba(255,255,255,0.05)', padding: '4px', borderRadius: '4px', textAlign: 'center' }}>French Bob</div>
          </div>
        </div>
      );
    }
    if (widgetName === 'workout') {
      return (
        <div style={{ marginTop: '8px', border: '1px solid var(--border-light)', borderRadius: '8px', padding: '10px', backgroundColor: 'rgba(255,255,255,0.02)' }} className="animate-fade-up">
          <span style={{ fontSize: '10px', fontWeight: 700, color: 'var(--color-primary)' }}>🏋️ WORKOUT ROUTINE</span>
          <div style={{ padding: '6px', backgroundColor: 'rgba(255,255,255,0.04)', borderRadius: '4px', fontSize: '9.5px', marginTop: '6px' }}>
            - Squats: 3 sets x 8 reps<br />
            - Bench Press: 3 sets x 8 reps
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="phone-shell">
      {/* Phone notches status bar */}
      <div style={{
        height: '24px',
        backgroundColor: '#000000',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '0 20px',
        fontSize: '9px',
        color: '#888899',
        fontWeight: 600
      }}>
        <span>11:42 AM</span>
        <div style={{ width: '56px', height: '14px', backgroundColor: '#1a1a24', borderRadius: '7px' }}></div>
        <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
          <Wifi size={9} />
          <Battery size={10} />
        </div>
      </div>

      {/* Screen */}
      <div className="phone-screen">
        {/* Header */}
        <div className="phone-header">
          <div style={{
            width: '24px',
            height: '24px',
            borderRadius: '5px',
            backgroundColor: 'var(--color-primary)',
            color: '#ffffff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '11px',
            fontWeight: 700
          }}>
            {activeCat.slice(0, 2).toUpperCase()}
          </div>
          <div style={{ marginLeft: '10px', flex: 1 }}>
            <span style={{ fontWeight: 700, fontSize: '11px', display: 'block' }}>
              {activeCat === 'restaurant' && "Spice Route AI"}
              {activeCat === 'pharmacy' && "MediCare AI"}
              {activeCat === 'hospital' && "Apex Clinical AI"}
              {activeCat === 'garage' && "Precision Gear AI"}
              {activeCat === 'salon' && "Glow Style AI"}
              {activeCat === 'gym' && "Titan Flex AI"}
            </span>
            <span style={{ fontSize: '9px', color: 'var(--color-success)', display: 'flex', alignItems: 'center', gap: '3px' }}>
              <span className="online-dot" style={{ width: '4px', height: '4px' }}></span>
              Online Agent
            </span>
          </div>
        </div>

        {/* Chat feeds */}
        <div className="phone-chat-area thin-scroll">
          {chatMsgs.map((m, idx) => (
            <div key={idx} style={{ display: 'flex', flexDirection: 'column' }}>
              <div className={`phone-bubble ${m.role === 'user' ? 'phone-bubble-user' : 'phone-bubble-ai'}`}>
                {m.text}
              </div>
              {m.widget && renderWidget(m.widget)}
            </div>
          ))}

          {isTyping && (
            <div className="phone-bubble phone-bubble-ai typing-indicator">
              <span></span>
              <span></span>
              <span></span>
            </div>
          )}
          <div ref={scrollRef}></div>
        </div>

        {/* Input area */}
        <div className="phone-footer">
          <Paperclip size={14} style={{ color: 'var(--text-secondary)' }} />
          <input 
            type="text" 
            placeholder="Type message..." 
            disabled 
            style={{
              flex: 1,
              backgroundColor: 'rgba(255,255,255,0.04)',
              border: '1px solid var(--border-light)',
              borderRadius: '9999px',
              padding: '6px 12px',
              fontSize: '10.5px',
              color: '#ffffff',
              outline: 'none'
            }}
          />
          <Mic size={14} style={{ color: 'var(--text-secondary)' }} />
          <div style={{
            width: '24px',
            height: '24px',
            borderRadius: '50%',
            backgroundColor: 'var(--color-primary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Send size={10} style={{ color: '#ffffff' }} />
          </div>
        </div>
      </div>

    </div>
  );
};

export default SimulatorDevice;
