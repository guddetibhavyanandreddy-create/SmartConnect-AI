import React from 'react';
import { ShieldCheck, Heart, Users, Target } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: <Target size={20} className="text-indigo-600" />,
      title: "Our Mission",
      desc: "To ensure that local businesses never lose a single customer or valuable lead just because they missed a phone call or a chat message."
    },
    {
      icon: <Users size={20} className="text-emerald-600" />,
      title: "Who We Serve",
      desc: "Pharmacies, restaurants, salons, clinics, garages, bakeries, gyms — and every small to mid-sized business in between."
    },
    {
      icon: <ShieldCheck size={20} className="text-indigo-600" />,
      title: "How We Do It",
      desc: "We deploy an automated, template-driven AI assistant powered by the business's own catalog, hours, and custom FAQs — with zero coding required."
    }
  ];

  return (
    <div className="about-container mx-auto max-w-5xl px-5 py-16 animate-fade-in">
      <div className="text-center mb-6" style={{ marginBottom: '48px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <span className="badge badge-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
          About SmartConnect
          <span style={{
            fontSize: '8px',
            fontWeight: 800,
            backgroundColor: 'rgba(255, 255, 255, 0.3)',
            color: '#ffffff',
            padding: '1.5px 4px',
            borderRadius: '3.5px',
            textTransform: 'uppercase'
          }}>AI</span>
        </span>
        <h1 className="section-title mt-4" style={{ marginTop: '16px' }}>
          Instant answers. For every local storefront.
        </h1>
        <p className="section-subtitle mt-2" style={{ maxWidth: '600px', margin: '12px auto 0 auto', fontSize: '15px', lineHeight: '1.6' }}>
          SmartConnect AI connects customers with local businesses through a responsive AI assistant that never sleeps. Business owners focus on operations — our AI ensures queries get resolved.
        </p>
      </div>

      {/* Grid */}
      <div className="grid-3 mt-4" style={{ marginTop: '40px' }}>
        {values.map(val => (
          <div key={val.title} className="card card-hover value-card flex-col" style={{ padding: '28px', gap: '12px' }}>
            <div className="value-icon-wrapper" style={{ width: '40px', height: '40px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {val.icon}
            </div>
            <h3 style={{ fontSize: '16px', fontWeight: '600', marginTop: '4px' }}>{val.title}</h3>
            <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', lineHeight: '1.6' }}>{val.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default About;
