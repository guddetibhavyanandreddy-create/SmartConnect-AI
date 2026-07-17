import React from 'react';
import { Link } from 'react-router-dom';
import { CATEGORIES } from '../context/DbContext';
import { Mail, Phone, ExternalLink } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="footer-wrapper">
      <div className="footer-container mx-auto max-w-7xl px-5 py-12">
        <div className="footer-grid">
          {/* Brand Info */}
          <div className="footer-brand-col">
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none', marginBottom: '16px' }}>
              <svg width="24" height="24" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="20" r="8" fill="var(--color-primary)" fillOpacity="0.15" />
                <circle cx="20" cy="12" r="8" fill="var(--color-primary)" fillOpacity="0.85" />
                <path d="M12 20L20 12" stroke="var(--color-primary)" strokeWidth="2.5" strokeLinecap="round" />
                <circle cx="12" cy="20" r="3" fill="#ffffff" />
                <circle cx="20" cy="12" r="3" fill="#ffffff" />
              </svg>
              <span style={{ fontSize: '16px', fontWeight: 500, color: 'var(--text-primary)', letterSpacing: '-0.02em', display: 'flex', alignItems: 'center' }}>
                Smart<span style={{ fontWeight: 800, color: 'var(--color-primary)' }}>Connect</span>
                <span style={{
                  marginLeft: '4px',
                  fontSize: '8px',
                  fontWeight: 800,
                  backgroundColor: 'var(--color-primary-subtle)',
                  color: 'var(--color-primary)',
                  padding: '1px 4px',
                  borderRadius: '3px',
                  textTransform: 'uppercase'
                }}>AI</span>
              </span>
            </Link>
            <p className="footer-tagline">
              Enterprise-grade AI communication platform. Connecting local businesses with their customers instantly, 24/7.
            </p>
          </div>

          {/* Links Col 1: Explore */}
          <div className="footer-links-col">
            <h4 className="footer-header">Platform</h4>
            <ul className="footer-list">
              <li><Link to="/businesses">Browse Stores</Link></li>
              <li><Link to="/business/register">Business Registration</Link></li>
              <li><Link to="/about">Our Mission</Link></li>
            </ul>
          </div>

          {/* Links Col 2: Categories */}
          <div className="footer-links-col">
            <h4 className="footer-header">Categories</h4>
            <ul className="footer-list">
              {CATEGORIES.slice(0, 4).map(c => (
                <li key={c.id}>
                  <Link to={`/businesses?category=${c.id}`}>{c.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Links Col 3: Contact */}
          <div className="footer-links-col">
            <h4 className="footer-header">Contact</h4>
            <ul className="footer-list footer-contact-list">
              <li>
                <Mail size={14} />
                <a href="mailto:hello@smartconnect.ai">hello@smartconnect.ai</a>
              </li>
              <li>
                <Phone size={14} />
                <a href="tel:+919000012345">+91 90000 12345</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="copyright-text">
            &copy; {new Date().getFullYear()} SmartConnect. All rights reserved.
          </p>
          <div className="footer-bottom-links">
            <a href="#" className="footer-bottom-link flex items-center">
              <span>Security</span>
              <ExternalLink size={12} />
            </a>
            <a href="#" className="footer-bottom-link">Privacy Policy</a>
            <a href="#" className="footer-bottom-link">Terms of Service</a>
          </div>
        </div>
      </div>

      <style>{`
        .footer-wrapper {
          background-color: transparent;
          border-top: 1px solid var(--border-light);
          color: var(--text-secondary);
        }
        .footer-grid {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1.5fr;
          gap: 40px;
          margin-bottom: 48px;
        }
        .footer-brand-col {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .footer-brand-link {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .logo-icon-sm {
          width: 24px;
          height: 24px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, var(--color-primary), #6366f1);
          color: #ffffff;
          font-weight: 700;
          font-size: 11px;
          border-radius: var(--radius-sm);
          font-family: var(--font-display);
        }
        .footer-brand-title {
          font-family: var(--font-display);
          font-size: 16px;
          font-weight: 700;
          color: var(--text-primary);
        }
        .footer-tagline {
          font-size: 13px;
          line-height: 1.6;
          color: var(--text-secondary);
          max-width: 280px;
        }
        .footer-header {
          font-size: 12px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--text-primary);
          margin-bottom: 16px;
        }
        .footer-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .footer-list a {
          font-size: 13px;
          color: var(--text-secondary);
          transition: color var(--transition-fast);
        }
        .footer-list a:hover {
          color: var(--color-primary);
        }
        .footer-contact-list li {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
        }
        .footer-contact-list a {
          color: var(--text-secondary);
        }
        .footer-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-top: 1px solid var(--border-light);
          padding-top: 24px;
          flex-wrap: wrap;
          gap: 16px;
        }
        .copyright-text {
          font-size: 12px;
          color: var(--text-tertiary);
        }
        .footer-bottom-links {
          display: flex;
          align-items: center;
          gap: 20px;
        }
        .footer-bottom-link {
          font-size: 12px;
          color: var(--text-tertiary);
          transition: color var(--transition-fast);
          display: flex;
          align-items: center;
          gap: 4px;
        }
        .footer-bottom-link:hover {
          color: var(--text-secondary);
        }

        @media (max-width: 768px) {
          .footer-grid {
            grid-template-columns: 1fr;
            gap: 32px;
          }
          .footer-bottom {
            flex-direction: column;
            align-items: flex-start;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
