import React, { useState } from 'react';
import AiAssistantPopup from '../pages/AiAssistantPage';
import { X } from 'lucide-react';

const GlobalChatDrawer = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Floating Toggle Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="global-chat-trigger animate-fade-in"
        aria-label="Open AI Assistant"
      >
        {isOpen ? (
          <X size={22} />
        ) : (
          <svg width="24" height="24" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="animate-pulse">
            <circle cx="12" cy="20" r="8" fill="#ffffff" fillOpacity="0.25" />
            <circle cx="20" cy="12" r="8" fill="#ffffff" fillOpacity="0.9" />
            <path d="M12 20L20 12" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="12" cy="20" r="3" fill="var(--color-primary)" />
            <circle cx="20" cy="12" r="3" fill="var(--color-primary)" />
          </svg>
        )}
      </button>

      {/* Popup Modal */}
      <AiAssistantPopup isOpen={isOpen} onClose={() => setIsOpen(false)} />

      <style>{`
        .global-chat-trigger {
          position: fixed;
          bottom: 30px;
          right: 30px;
          z-index: 10000;
          width: 56px;
          height: 56px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--color-primary), #ea580c);
          color: #ffffff;
          border: none;
          box-shadow: 0 8px 32px rgba(255, 107, 0, 0.3), 0 0 0 3px rgba(255, 107, 0, 0.15);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: transform var(--transition-fast), background var(--transition-fast), box-shadow var(--transition-fast);
        }
        .global-chat-trigger:hover {
          transform: scale(1.08) rotate(15deg);
          box-shadow: 0 12px 40px rgba(255, 107, 0, 0.45), 0 0 0 4px rgba(255, 107, 0, 0.25);
        }
        .global-chat-trigger:active {
          transform: scale(0.92);
        }
      `}</style>
    </>
  );
};

export default GlobalChatDrawer;
