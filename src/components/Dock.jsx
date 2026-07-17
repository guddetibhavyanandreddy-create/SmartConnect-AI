import React from 'react';
import { Sparkles, Utensils, Pill, HeartPulse, Wrench, Scissors, Dumbbell, Shield, User, RefreshCw } from 'lucide-react';

const DOCK_CATEGORIES = [
  { id: 'restaurant', name: 'Restaurant', icon: <Utensils size={15} />, color: '#e11d48' },
  { id: 'pharmacy', name: 'Pharmacy', icon: <Pill size={15} />, color: '#4f46e5' },
  { id: 'hospital', name: 'Hospital', icon: <HeartPulse size={15} />, color: '#0ea5e9' },
  { id: 'garage', name: 'Garage', icon: <Wrench size={15} />, color: '#ea580c' },
  { id: 'salon', name: 'Salon & Spa', icon: <Scissors size={15} />, color: '#db2777' },
  { id: 'gym', name: 'Gym', icon: <Dumbbell size={15} />, color: '#7c3aed' }
];

const Dock = ({ activeCat, onSelectCat, activeRole, onSelectRole, onCycle }) => {
  return (
    <div className="floating-dock">
      
      {/* Category selector group */}
      <div style={{ display: 'flex', gap: '6px', borderRight: '1px solid rgba(255,255,255,0.08)', paddingRight: '12px' }}>
        {DOCK_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => onSelectCat(cat.id)}
            className={`dock-item ${activeCat === cat.id ? 'dock-item-active' : ''}`}
            title={`View ${cat.name} Assistant`}
            style={{
              color: activeCat === cat.id ? '#ffffff' : 'var(--text-secondary)'
            }}
          >
            {cat.icon}
            <span style={{ fontSize: '11px', fontWeight: 600 }}>{cat.name}</span>
          </button>
        ))}
      </div>

      {/* Role switcher group */}
      <div style={{ display: 'flex', gap: '6px', borderRight: '1px solid rgba(255,255,255,0.08)', paddingRight: '12px', paddingLeft: '6px' }}>
        {['customer', 'owner', 'admin'].map((role) => (
          <button
            key={role}
            onClick={() => onSelectRole(role)}
            className={`dock-item ${activeRole === role ? 'dock-item-active' : ''}`}
            style={{
              textTransform: 'capitalize'
            }}
          >
            {role === 'admin' ? <Shield size={13} /> : <User size={13} />}
            <span style={{ fontSize: '11px', fontWeight: 600 }}>{role}</span>
          </button>
        ))}
      </div>

      {/* Cycle simulation button */}
      <button 
        onClick={onCycle}
        className="dock-item"
        style={{ color: 'var(--color-primary)' }}
        title="Trigger Auto-Cycle Simulation"
      >
        <RefreshCw size={13} />
        <span style={{ fontSize: '11px', fontWeight: 600 }}>Auto-Cycle</span>
      </button>

    </div>
  );
};

export default Dock;
