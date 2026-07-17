import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <div className="contact-container mx-auto max-w-5xl px-5 py-16 animate-fade-in">
      <div className="text-center mb-6" style={{ marginBottom: '40px' }}>
        <h1 className="section-title">Get in touch</h1>
        <p className="section-subtitle">Have questions about SmartConnect AI? We'd love to hear from you.</p>
      </div>

      <div className="grid-2 mt-4" style={{ marginTop: '32px' }}>
        {/* Contact Form */}
        <div className="card contact-form-card">
          {submitted && (
            <div className="success-banner" style={{ display: 'flex', gap: '10px', alignItems: 'center', backgroundColor: 'var(--color-success-subtle)', border: '1px solid var(--color-success-light)', color: 'var(--color-success)', padding: '12px 16px', borderRadius: 'var(--radius-md)', marginBottom: '16px', fontSize: '13.5px', fontWeight: '500' }}>
              <CheckCircle size={16} />
              <span>Thank you! Your message has been sent successfully.</span>
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div className="form-group">
              <label className="input-label">Your Name</label>
              <input 
                type="text" 
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Name" 
                className="input-field" 
              />
            </div>
            <div className="form-group">
              <label className="input-label">Email Address</label>
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email@example.com" 
                className="input-field" 
              />
            </div>
            <div className="form-group">
              <label className="input-label">Message</label>
              <textarea 
                rows={4} 
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="How can we help your business?" 
                className="input-field" 
                style={{ resize: 'vertical' }}
              />
            </div>
            <button type="submit" className="btn-primary flex items-center justify-center gap-2">
              <Send size={15} />
              <span>Send Message</span>
            </button>
          </form>
        </div>

        {/* Contact Details Card */}
        <div className="contact-details-panel flex-col" style={{ gap: '16px' }}>
          <div className="card detail-panel-item" style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '20px' }}>
            <div className="contact-detail-icon" style={{ width: '40px', height: '40px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--color-primary-subtle)', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Mail size={18} />
            </div>
            <div>
              <h4 style={{ fontSize: '13.5px', fontWeight: '600', color: 'var(--text-primary)' }}>Email Support</h4>
              <a href="mailto:hello@smartconnect.ai" style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>hello@smartconnect.ai</a>
            </div>
          </div>

          <div className="card detail-panel-item" style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '20px' }}>
            <div className="contact-detail-icon" style={{ width: '40px', height: '40px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--color-primary-subtle)', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Phone size={18} />
            </div>
            <div>
              <h4 style={{ fontSize: '13.5px', fontWeight: '600', color: 'var(--text-primary)' }}>Phone</h4>
              <a href="tel:+919000012345" style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>+91 90000 12345</a>
            </div>
          </div>

          <div className="card detail-panel-item" style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '20px' }}>
            <div className="contact-detail-icon" style={{ width: '40px', height: '40px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--color-primary-subtle)', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <MapPin size={18} />
            </div>
            <div>
              <h4 style={{ fontSize: '13.5px', fontWeight: '600', color: 'var(--text-primary)' }}>Headquarters</h4>
              <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Bengaluru, Karnataka, India</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
