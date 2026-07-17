import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Send, X, Trash2, MessageSquare } from 'lucide-react';
import { useDb, CATEGORIES } from '../context/DbContext';

/* ── AI response scripts keyed by category ── */
const CATEGORY_SCRIPTS = {
  restaurant: {
    suggestions: ["What are tonight's specials?", "Book a table for 2", "Show me the menu"],
    responses: {
      specials: "Tonight's specials are:\n• Butter Chicken (₹420)\n• Paneer Tikka (₹320)\n• Chef's Signature Biryani (₹380)\nWould you like me to book a table?",
      booking: "Sure! We have tables available at 7:30 PM and 8:45 PM tonight. Which slot works for you?",
      menu: "Here's what's popular right now:\n• Caramel Macchiato — ₹345\n• Java Chip Frappuccino — ₹390\n• Chocolate Croissant — ₹220\nWant to place an order?"
    }
  },
  pharmacy: {
    suggestions: ["Is Paracetamol in stock?", "Do you deliver?", "Upload prescription"],
    responses: {
      stock: "Yes! Paracetamol 500mg is in stock (₹22 per strip of 10). Would you like to reserve some for pickup?",
      delivery: "We offer home delivery! Orders placed before 8 PM arrive within 45 minutes.",
      prescription: "You can upload a photo of your prescription right here. Our pharmacist will verify it within minutes."
    }
  },
  clinic: {
    suggestions: ["Available doctors today?", "Book an appointment", "Emergency services?"],
    responses: {
      doctors: "Today's available specialists:\n• Dr. Verma (Cardiologist) — 2:00 PM\n• Dr. Roy (Pediatrician) — 3:30 PM\n• Dr. Sen (General Medicine) — 4:00 PM",
      appointment: "I can book an appointment for you. Which department and preferred time slot?",
      emergency: "Our emergency department is open 24/7. For immediate assistance, call our helpline directly."
    }
  },
  garage: {
    suggestions: ["Oil change price?", "Engine diagnostic cost?", "Book a service slot"],
    responses: {
      oil: "A synthetic oil change starts at ₹2,499 — includes filter replacement and safety fluid check.",
      diagnostic: "Engine diagnostic scan fee: ₹1,500. Includes OBD-II analysis and detailed report. Shall I reserve a slot?",
      service: "Available service slots:\n• Tomorrow 10:00 AM — Diagnostics Bay 1\n• Tomorrow 2:00 PM — Engine Tuning Bay 2\nWhich works for you?"
    }
  },
  salon: {
    suggestions: ["Haircut prices?", "Book a facial", "Available stylists?"],
    responses: {
      haircut: "Our haircut services:\n• Classic Cut — ₹500\n• Creative Styling — ₹800\n• Premium Cut with Senior Stylist — ₹1,200",
      facial: "We offer premium facials starting at ₹1,500. Our next available slot is tomorrow at 11:00 AM.",
      stylists: "Available today:\n• Amit (Senior Stylist) — 3:00 PM\n• Priya (Color Specialist) — 4:30 PM"
    }
  },
  bakery: {
    suggestions: ["Fresh items today?", "Custom cake order", "Delivery options?"],
    responses: {
      fresh: "Fresh out of the oven:\n• Chocolate Croissants (₹180)\n• Sourdough Loaf (₹250)\n• Blueberry Muffins (₹120)\nWant to reserve any?",
      custom: "We do custom cakes! Share your theme, size, and date — we'll send you a quote within the hour.",
      delivery: "We deliver within 5km. Orders before 4 PM get same-day delivery!"
    }
  },
  gym: {
    suggestions: ["Membership plans?", "Personal trainer?", "Class schedule?"],
    responses: {
      membership: "Our membership plans:\n• Monthly — ₹2,500\n• Quarterly — ₹6,500 (save 13%)\n• Annual — ₹22,000 (save 27%)\nAll include access to all equipment and group classes.",
      trainer: "Personal training sessions start at ₹800/session. We have certified trainers for strength, cardio, and yoga.",
      classes: "Today's classes:\n• Yoga — 7:00 AM\n• HIIT — 9:00 AM\n• Zumba — 5:30 PM\n• Strength Training — 7:00 PM"
    }
  }
};

const matchResponse = (category, text) => {
  const q = text.toLowerCase();
  const script = CATEGORY_SCRIPTS[category];
  if (!script) return null;

  const keywords = {
    restaurant: { specials: ['special', 'menu', 'dish', 'food'], booking: ['book', 'table', 'reserv', 'seat'], menu: ['menu', 'popular', 'order'] },
    pharmacy: { stock: ['paracetamol', 'stock', 'medicine', 'available'], delivery: ['deliver', 'home', 'ship'], prescription: ['prescription', 'upload', 'rx'] },
    clinic: { doctors: ['doctor', 'specialist', 'available', 'today'], appointment: ['book', 'appointment', 'schedule'], emergency: ['emergency', 'urgent', '24/7'] },
    garage: { oil: ['oil', 'change', 'price'], diagnostic: ['diagnos', 'engine', 'scan', 'cost'], service: ['book', 'slot', 'service'] },
    salon: { haircut: ['haircut', 'cut', 'price'], facial: ['facial', 'skin', 'spa'], stylists: ['stylist', 'available', 'who'] },
    bakery: { fresh: ['fresh', 'today', 'item'], custom: ['custom', 'cake', 'order'], delivery: ['deliver', 'ship'] },
    gym: { membership: ['member', 'plan', 'price', 'join'], trainer: ['trainer', 'personal', 'coach'], classes: ['class', 'schedule', 'yoga', 'zumba'] }
  };

  const catKeywords = keywords[category] || {};
  for (const [key, kws] of Object.entries(catKeywords)) {
    if (kws.some(kw => q.includes(kw)) && script.responses[key]) {
      return script.responses[key];
    }
  }
  return null;
};

const AiAssistantPopup = ({ isOpen, onClose }) => {
  const { businesses } = useDb();
  const [activeCategory, setActiveCategory] = useState(CATEGORIES[0]?.id || 'restaurant');
  const [chatHistories, setChatHistories] = useState({});
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatScrollRef = useRef(null);
  const inputRef = useRef(null);
  const modalRef = useRef(null);

  // Get unique categories that have businesses
  const availableCategories = CATEGORIES.filter(cat =>
    businesses.some(b => b.category === cat.id)
  );

  // Get the first business in the active category (last visited simulation)
  const activeBusiness = businesses.find(b => b.category === activeCategory);

  // Current chat messages
  const currentMessages = chatHistories[activeCategory] || [];

  // Initialize greeting when switching to a category with no history
  useEffect(() => {
    if (isOpen && activeCategory && !chatHistories[activeCategory]) {
      const biz = businesses.find(b => b.category === activeCategory);
      if (biz) {
        const catConfig = CATEGORY_SCRIPTS[activeCategory];
        const greeting = catConfig
          ? `Welcome! I'm the ${biz.name} AI assistant. ${catConfig.suggestions.length > 0 ? 'Ask me about ' + catConfig.suggestions[0].toLowerCase() + ' or anything else!' : 'How can I help you today?'}`
          : `Welcome to ${biz.name}! How can I help you today?`;
        setChatHistories(prev => ({
          ...prev,
          [activeCategory]: [{ id: 'welcome', role: 'ai', text: greeting }]
        }));
      }
    }
  }, [isOpen, activeCategory, businesses, chatHistories]);

  // Auto-scroll on new messages
  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  }, [currentMessages, isTyping]);

  // Focus input on open
  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [isOpen, activeCategory]);

  // Escape key handler
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  const handleTabSwitch = (catId) => {
    setActiveCategory(catId);
    setInputText('');
    setIsTyping(false);
  };

  const handleClearHistory = () => {
    const biz = businesses.find(b => b.category === activeCategory);
    const catConfig = CATEGORY_SCRIPTS[activeCategory];
    const greeting = biz && catConfig
      ? `Welcome! I'm the ${biz.name} AI assistant. ${catConfig.suggestions.length > 0 ? 'Ask me about ' + catConfig.suggestions[0].toLowerCase() + ' or anything else!' : 'How can I help you today?'}`
      : `Welcome! How can I help you today?`;
    setChatHistories(prev => ({
      ...prev,
      [activeCategory]: [{ id: 'welcome', role: 'ai', text: greeting }]
    }));
  };

  const handleSendMessage = useCallback(async (textToSend) => {
    const text = textToSend || inputText;
    if (!text.trim() || isTyping || !activeBusiness) return;

    const userMsg = { id: Date.now().toString(36) + Math.random().toString(36).slice(2), role: 'user', text };
    setChatHistories(prev => ({
      ...prev,
      [activeCategory]: [...(prev[activeCategory] || []), userMsg]
    }));
    setInputText('');
    setIsTyping(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          businessId: activeBusiness?.id,
          message: text,
        }),
      });

      const payload = await response.json();
      const responseText = payload.reply || 'I can help with services, pricing, availability, and bookings.';

      setIsTyping(false);
      const aiMsgId = Date.now().toString(36) + Math.random().toString(36).slice(2);
      const aiMsg = { id: aiMsgId, role: 'ai', text: '' };
      setChatHistories(prev => ({
        ...prev,
        [activeCategory]: [...(prev[activeCategory] || []), aiMsg]
      }));

      let currentLen = 0;
      const interval = setInterval(() => {
        currentLen += 12;
        setChatHistories(prev => ({
          ...prev,
          [activeCategory]: (prev[activeCategory] || []).map(m =>
            m.id === aiMsgId ? { ...m, text: responseText.slice(0, currentLen) } : m
          )
        }));
        if (currentLen >= responseText.length) clearInterval(interval);
      }, 12);
    } catch (error) {
      let responseText = matchResponse(activeCategory, text);
      if (!responseText) {
        responseText = activeBusiness
          ? `I can help with ${activeBusiness.name}'s services, pricing, availability, and bookings. Could you be more specific?`
          : `I'm here to help! Try asking about our services, pricing, or availability.`;
      }

      setIsTyping(false);
      const aiMsgId = Date.now().toString(36) + Math.random().toString(36).slice(2);
      const aiMsg = { id: aiMsgId, role: 'ai', text: '' };
      setChatHistories(prev => ({
        ...prev,
        [activeCategory]: [...(prev[activeCategory] || []), aiMsg]
      }));

      let currentLen = 0;
      const interval = setInterval(() => {
        currentLen += 12;
        setChatHistories(prev => ({
          ...prev,
          [activeCategory]: (prev[activeCategory] || []).map(m =>
            m.id === aiMsgId ? { ...m, text: responseText.slice(0, currentLen) } : m
          )
        }));
        if (currentLen >= responseText.length) clearInterval(interval);
      }, 12);
    }
  }, [inputText, isTyping, activeCategory, activeBusiness]);

  const script = CATEGORY_SCRIPTS[activeCategory];
  const suggestions = script?.suggestions || [];

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div className="ai-popup-backdrop" onClick={onClose} />

      {/* Modal */}
      <div className="ai-popup-modal" ref={modalRef}>
        {/* Header */}
        <div className="ai-popup-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <svg width="22" height="22" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="12" cy="20" r="8" fill="var(--color-primary)" fillOpacity="0.15" />
              <circle cx="20" cy="12" r="8" fill="var(--color-primary)" fillOpacity="0.85" />
              <path d="M12 20L20 12" stroke="var(--color-primary)" strokeWidth="2.5" strokeLinecap="round" />
              <circle cx="12" cy="20" r="3" fill="#ffffff" />
              <circle cx="20" cy="12" r="3" fill="#ffffff" />
            </svg>
            <div>
              <h3 style={{ fontSize: '15px', fontWeight: 700, color: 'var(--text-primary)', margin: 0, letterSpacing: '-0.02em' }}>
                SmartConnect AI
              </h3>
              <span style={{ fontSize: '11px', color: 'var(--text-tertiary)' }}>
                {activeBusiness ? `Chatting with ${activeBusiness.name}` : 'Select a category'}
              </span>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            {currentMessages.length > 1 && (
              <button onClick={handleClearHistory} className="ai-popup-icon-btn" title="Clear conversation">
                <Trash2 size={14} />
              </button>
            )}
            <button onClick={onClose} className="ai-popup-close-btn" aria-label="Close">
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="ai-popup-tabs thin-scroll">
          {availableCategories.map((cat) => {
            const catBiz = businesses.find(b => b.category === cat.id);
            const hasHistory = (chatHistories[cat.id]?.length || 0) > 1;
            return (
              <button
                key={cat.id}
                onClick={() => handleTabSwitch(cat.id)}
                className={`ai-popup-tab ${activeCategory === cat.id ? 'ai-popup-tab-active' : ''}`}
              >
                <span className="ai-popup-tab-name">{cat.name}</span>
                {hasHistory && <span className="ai-popup-tab-dot" />}
                {catBiz && (
                  <span className="ai-popup-tab-biz">{catBiz.name}</span>
                )}
              </button>
            );
          })}
        </div>

        {/* Chat Area */}
        <div className="ai-popup-chat-area" ref={chatScrollRef}>
          {currentMessages.length === 0 ? (
            <div className="ai-popup-empty">
              <MessageSquare size={32} style={{ color: 'var(--color-primary)', opacity: 0.3 }} />
              <span>No conversation yet. Start chatting!</span>
            </div>
          ) : (
            currentMessages.map((msg, i) => (
              <div
                key={msg.id || i}
                className={`ai-popup-msg ${msg.role === 'user' ? 'ai-popup-msg-user' : 'ai-popup-msg-ai'}`}
              >
                {msg.text}
              </div>
            ))
          )}

          {isTyping && (
            <div className="ai-popup-typing">
              <div className="ai-popup-typing-dot" style={{ animationDelay: '0s' }} />
              <div className="ai-popup-typing-dot" style={{ animationDelay: '0.15s' }} />
              <div className="ai-popup-typing-dot" style={{ animationDelay: '0.3s' }} />
            </div>
          )}
        </div>

        {/* Suggestion Pills */}
        {suggestions.length > 0 && currentMessages.length <= 2 && (
          <div className="ai-popup-suggestions">
            {suggestions.map((sug, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(sug)}
                className="ai-popup-suggestion-pill"
              >
                {sug}
              </button>
            ))}
          </div>
        )}

        {/* Input */}
        <div className="ai-popup-input-row">
          <input
            ref={inputRef}
            type="text"
            placeholder="Ask a question..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
            className="ai-popup-input"
          />
          <button
            onClick={() => handleSendMessage()}
            className="ai-popup-send-btn"
            disabled={!inputText.trim() || isTyping}
          >
            <Send size={15} />
          </button>
        </div>
      </div>

      <style>{`
        .ai-popup-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(15, 23, 42, 0.25);
          backdrop-filter: blur(6px);
          z-index: 9998;
          animation: aiPopupFadeIn 200ms ease forwards;
        }

        .ai-popup-modal {
          position: fixed;
          bottom: 100px;
          right: 30px;
          width: 420px;
          max-width: calc(100vw - 32px);
          max-height: calc(100vh - 140px);
          background: rgba(255, 255, 255, 0.97);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(226, 232, 240, 0.8);
          border-radius: 20px;
          box-shadow:
            0 24px 80px rgba(15, 23, 42, 0.12),
            0 8px 32px rgba(255, 107, 0, 0.08),
            0 0 0 1px rgba(255, 107, 0, 0.06);
          z-index: 9999;
          display: flex;
          flex-direction: column;
          overflow: hidden;
          animation: aiPopupScaleIn 280ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
          transform-origin: bottom right;
        }

        @keyframes aiPopupFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes aiPopupScaleIn {
          from { opacity: 0; transform: scale(0.88) translateY(12px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }

        .ai-popup-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 16px 20px;
          border-bottom: 1px solid var(--border-light);
          flex-shrink: 0;
        }

        .ai-popup-icon-btn {
          width: 30px;
          height: 30px;
          border-radius: 8px;
          border: 1px solid var(--border-light);
          background: transparent;
          color: var(--text-tertiary);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 150ms ease;
        }
        .ai-popup-icon-btn:hover {
          background: var(--bg-secondary);
          color: var(--color-danger);
          border-color: var(--color-danger);
        }

        .ai-popup-close-btn {
          width: 30px;
          height: 30px;
          border-radius: 8px;
          border: 1px solid var(--border-light);
          background: transparent;
          color: var(--text-tertiary);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 150ms ease;
        }
        .ai-popup-close-btn:hover {
          background: var(--bg-secondary);
          color: var(--text-primary);
        }

        .ai-popup-tabs {
          display: flex;
          gap: 4px;
          padding: 10px 16px;
          border-bottom: 1px solid var(--border-light);
          overflow-x: auto;
          flex-shrink: 0;
        }

        .ai-popup-tab {
          border: none;
          background: transparent;
          color: var(--text-tertiary);
          font-size: 11.5px;
          font-weight: 600;
          padding: 7px 14px;
          border-radius: 8px;
          cursor: pointer;
          white-space: nowrap;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2px;
          position: relative;
          transition: all 150ms ease;
        }
        .ai-popup-tab:hover {
          background: var(--bg-secondary);
          color: var(--text-secondary);
        }
        .ai-popup-tab-active {
          background: var(--color-primary-subtle) !important;
          color: var(--color-primary) !important;
        }
        .ai-popup-tab-name {
          font-size: 11.5px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.03em;
        }
        .ai-popup-tab-biz {
          font-size: 9.5px;
          font-weight: 500;
          color: var(--text-tertiary);
          max-width: 80px;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .ai-popup-tab-active .ai-popup-tab-biz {
          color: var(--color-primary);
          opacity: 0.7;
        }
        .ai-popup-tab-dot {
          position: absolute;
          top: 5px;
          right: 5px;
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: var(--color-primary);
        }

        .ai-popup-chat-area {
          flex: 1;
          min-height: 200px;
          max-height: 340px;
          overflow-y: auto;
          padding: 16px 20px;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .ai-popup-empty {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 10px;
          color: var(--text-tertiary);
          font-size: 12px;
        }

        .ai-popup-msg {
          max-width: 82%;
          padding: 10px 14px;
          font-size: 13px;
          line-height: 1.5;
          white-space: pre-line;
          animation: aiPopupFadeIn 200ms ease;
        }
        .ai-popup-msg-ai {
          align-self: flex-start;
          background: #ffffff;
          color: var(--text-primary);
          border: 1px solid var(--border-primary);
          border-radius: 14px 14px 14px 3px;
          box-shadow: 0 1px 3px rgba(0,0,0,0.04);
        }
        .ai-popup-msg-user {
          align-self: flex-end;
          background: var(--color-primary);
          color: #ffffff;
          border: none;
          border-radius: 14px 14px 3px 14px;
          box-shadow: 0 2px 8px rgba(255, 107, 0, 0.2);
        }

        .ai-popup-typing {
          align-self: flex-start;
          display: flex;
          align-items: center;
          gap: 4px;
          padding: 10px 14px;
          background: #ffffff;
          border: 1px solid var(--border-primary);
          border-radius: 14px;
        }
        .ai-popup-typing-dot {
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: var(--color-primary);
          animation: aiTypingBounce 1s infinite;
        }
        @keyframes aiTypingBounce {
          0%, 80%, 100% { transform: translateY(0); opacity: 0.4; }
          40% { transform: translateY(-6px); opacity: 1; }
        }

        .ai-popup-suggestions {
          display: flex;
          gap: 6px;
          padding: 0 20px 12px;
          flex-wrap: wrap;
          flex-shrink: 0;
        }
        .ai-popup-suggestion-pill {
          border: 1px solid var(--border-primary);
          background: #ffffff;
          color: var(--text-secondary);
          font-size: 11px;
          font-weight: 600;
          padding: 6px 14px;
          border-radius: 9999px;
          cursor: pointer;
          transition: all 150ms ease;
          white-space: nowrap;
        }
        .ai-popup-suggestion-pill:hover {
          border-color: var(--color-primary);
          color: var(--color-primary);
          background: var(--color-primary-subtle);
        }

        .ai-popup-input-row {
          display: flex;
          gap: 8px;
          padding: 12px 16px 16px;
          border-top: 1px solid var(--border-light);
          flex-shrink: 0;
        }
        .ai-popup-input {
          flex: 1;
          height: 40px;
          border: 1px solid var(--border-primary);
          border-radius: 10px;
          padding: 0 14px;
          font-size: 13px;
          color: var(--text-primary);
          background: #ffffff;
          outline: none;
          transition: border-color 150ms ease, box-shadow 150ms ease;
        }
        .ai-popup-input:focus {
          border-color: var(--color-primary);
          box-shadow: 0 0 0 3px rgba(255, 107, 0, 0.1);
        }
        .ai-popup-input::placeholder {
          color: var(--text-tertiary);
        }
        .ai-popup-send-btn {
          width: 40px;
          height: 40px;
          border-radius: 10px;
          border: none;
          background: var(--color-primary);
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          flex-shrink: 0;
          transition: all 150ms ease;
          box-shadow: 0 2px 8px rgba(255, 107, 0, 0.25);
        }
        .ai-popup-send-btn:hover:not(:disabled) {
          background: var(--color-primary-hover);
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(255, 107, 0, 0.35);
        }
        .ai-popup-send-btn:disabled {
          opacity: 0.45;
          cursor: not-allowed;
        }

        @media (max-width: 480px) {
          .ai-popup-modal {
            bottom: 16px;
            right: 16px;
            left: 16px;
            width: auto;
            max-height: calc(100vh - 100px);
          }
        }
      `}</style>
    </>
  );
};

export default AiAssistantPopup;
