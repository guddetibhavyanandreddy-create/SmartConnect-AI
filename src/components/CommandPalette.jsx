import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDb } from '../context/DbContext';
import { useAuth } from '../context/AuthContext';
import { Search, Building, ArrowRight, Compass, Shield, User, LogOut, FileText, Sparkles, X } from 'lucide-react';

const CommandPalette = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const { businesses } = useDb();
  const { user, login, logout } = useAuth();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);
  const listRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Handle outside click
  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  // Compile search items
  const getSearchItems = () => {
    const items = [];

    // 1. Navigation items
    items.push(
      { type: 'nav', label: 'Explore Businesses', icon: <Compass size={16} />, action: () => navigate('/businesses') },
      { type: 'nav', label: 'Go to Homepage', icon: <Compass size={16} />, action: () => navigate('/') },
      { type: 'nav', label: 'Contact Support', icon: <Compass size={16} />, action: () => navigate('/contact') }
    );

    // 2. Auth shortcuts
    if (!user) {
      items.push(
        { type: 'auth', label: 'Simulate Login: Customer', icon: <User size={16} />, action: () => { login('customer@smartconnect.ai', 'demo1234'); onClose(); } },
        { type: 'auth', label: 'Simulate Login: Platform Admin', icon: <Shield size={16} />, action: () => { login('admin@smartconnect.ai', 'admin1234'); onClose(); } },
        { type: 'auth', label: 'Register a New Business', icon: <Building size={16} />, action: () => navigate('/business-login?tab=register') }
      );
    } else {
      items.push(
        { type: 'auth', label: 'Go to Dashboard', icon: <Building size={16} />, action: () => navigate('/dashboard') },
        { type: 'auth', label: 'Log Out Session', icon: <LogOut size={16} />, action: () => { logout(); onClose(); } }
      );
    }

    // 3. Businesses listings matches
    const filteredBusinesses = businesses.filter(b => 
      b.name.toLowerCase().includes(query.toLowerCase()) || 
      b.category.toLowerCase().includes(query.toLowerCase()) ||
      b.tagline.toLowerCase().includes(query.toLowerCase())
    );

    filteredBusinesses.forEach(b => {
      items.push({
        type: 'business',
        label: `${b.name} (${b.category.toUpperCase()})`,
        sublabel: b.tagline,
        icon: <Building size={16} className="text-indigo-600" />,
        action: () => navigate(`/business/${b.id}`)
      });
    });

    // Filter list based on queries (labels or categories)
    return items.filter(item => 
      item.label.toLowerCase().includes(query.toLowerCase()) ||
      (item.sublabel && item.sublabel.toLowerCase().includes(query.toLowerCase()))
    );
  };

  const filteredItems = getSearchItems();

  // Keyboard navigation handler
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % filteredItems.length);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filteredItems[selectedIndex]) {
          filteredItems[selectedIndex].action();
          onClose();
        }
      } else if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, selectedIndex, filteredItems, onClose]);

  // Adjust scroll when moving indices
  useEffect(() => {
    if (listRef.current) {
      const activeEl = listRef.current.childNodes[selectedIndex];
      if (activeEl) {
        activeEl.scrollIntoView({ block: 'nearest' });
      }
    }
  }, [selectedIndex]);

  if (!isOpen) return null;

  return (
    <div 
      className="command-palette-overlay" 
      onClick={handleOverlayClick}
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(15, 23, 42, 0.4)',
        backdropFilter: 'blur(4px)',
        zIndex: 99999,
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'center',
        paddingTop: '10vh'
      }}
    >
      <div 
        className="command-palette-modal animate-fade-in"
        style={{
          backgroundColor: '#ffffff',
          border: '1px solid var(--border-primary)',
          borderRadius: '16px',
          width: '100%',
          maxWidth: '600px',
          boxShadow: '0 24px 48px -12px rgba(15, 23, 42, 0.16)',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column'
        }}
      >
        {/* Search Input Box */}
        <div style={{ display: 'flex', alignItems: 'center', borderBottom: '1px solid var(--border-primary)', padding: '16px 20px', gap: '12px' }}>
          <Search size={20} className="text-slate-400" style={{ color: 'var(--text-tertiary)' }} />
          <input 
            ref={inputRef}
            type="text" 
            placeholder="Search stores, routes, or quick login shortcuts..." 
            value={query}
            onChange={(e) => { setQuery(e.target.value); setSelectedIndex(0); }}
            style={{
              flex: 1,
              border: 'none',
              fontSize: '16px',
              color: 'var(--text-primary)',
              background: 'transparent',
              outline: 'none'
            }}
          />
          <kbd style={{
            fontSize: '11px',
            backgroundColor: 'var(--bg-tertiary)',
            border: '1px solid var(--border-primary)',
            padding: '2px 6px',
            borderRadius: '4px',
            color: 'var(--text-secondary)'
          }}>ESC</kbd>
        </div>

        {/* Results List */}
        <div 
          ref={listRef}
          className="thin-scroll"
          style={{
            maxHeight: '360px',
            overflowY: 'auto',
            padding: '8px'
          }}
        >
          {filteredItems.length === 0 ? (
            <div style={{ padding: '32px 20px', textAlign: 'center', color: 'var(--text-secondary)' }}>
              <div style={{ fontSize: '14px', fontWeight: 500 }}>No results found for "{query}"</div>
              <div style={{ fontSize: '12px', marginTop: '4px', color: 'var(--text-tertiary)' }}>Try searching for 'MediCare', 'Spice Route', or 'Simulate'</div>
            </div>
          ) : (
            filteredItems.map((item, idx) => (
              <div 
                key={idx}
                onClick={() => { item.action(); onClose(); }}
                onMouseEnter={() => setSelectedIndex(idx)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  padding: '12px 16px',
                  borderRadius: '10px',
                  cursor: 'pointer',
                  backgroundColor: selectedIndex === idx ? 'var(--color-primary-subtle)' : 'transparent',
                  color: selectedIndex === idx ? 'var(--color-primary)' : 'var(--text-secondary)',
                  gap: '14px',
                  transition: 'background-color var(--transition-fast)'
                }}
              >
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  width: '32px', 
                  height: '32px', 
                  borderRadius: '8px', 
                  backgroundColor: selectedIndex === idx ? '#ffffff' : 'var(--bg-tertiary)', 
                  border: '1px solid var(--border-light)',
                  color: selectedIndex === idx ? 'var(--color-primary)' : 'var(--text-secondary)'
                }}>
                  {item.icon}
                </div>
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <span style={{ fontSize: '14px', fontWeight: 500, color: selectedIndex === idx ? 'var(--color-primary)' : 'var(--text-primary)' }}>{item.label}</span>
                  {item.sublabel && (
                    <span style={{ fontSize: '11px', color: selectedIndex === idx ? 'var(--color-primary)' : 'var(--text-tertiary)', opacity: 0.85, marginTop: '2px' }}>{item.sublabel}</span>
                  )}
                </div>
                <ArrowRight size={14} style={{ opacity: selectedIndex === idx ? 1 : 0, transition: 'opacity var(--transition-fast)' }} />
              </div>
            ))
          )}
        </div>

        {/* Footer Help */}
        <div style={{
          borderTop: '1px solid var(--border-primary)',
          padding: '10px 16px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          backgroundColor: 'var(--bg-secondary)',
          fontSize: '11px',
          color: 'var(--text-tertiary)'
        }}>
          <div style={{ display: 'flex', gap: '12px' }}>
            <span><kbd>↑↓</kbd> Navigate</span>
            <span><kbd>Enter</kbd> Select</span>
          </div>
          <span>SmartConnect Command Engine</span>
        </div>
      </div>
    </div>
  );
};

export default CommandPalette;
