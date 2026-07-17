import React, { useState, useEffect } from 'react';
import { useParams, Link, useLocation, Navigate } from 'react-router-dom';
import { useDb, CATEGORIES, getBusinessImage } from '../context/DbContext';
import { useAuth } from '../context/AuthContext';
import AiChatWindow from '../components/AiChatWindow';
import { 
  ArrowLeft, MapPin, Phone, Mail, Clock, ShieldAlert, Sparkles, 
  Star, Heart, Award, ShieldCheck, CheckCircle2, Calendar, Wrench
} from 'lucide-react';

const BusinessDetail = () => {
  const { id } = useParams();
  const { getBusinessById } = useDb();
  const { user } = useAuth();
  const location = useLocation();

  if (user?.role === 'business') {
    return <Navigate to="/business/dashboard" replace />;
  }

  const business = getBusinessById(id);
  const [activeTab, setActiveTab] = useState('catalog'); // 'catalog' | 'reviews' | 'faqs'
  const [showShareToast, setShowShareToast] = useState(false);

  useEffect(() => {
    if (location.search.includes('chat=true')) {
      const chatEl = document.querySelector('.detail-chat-column');
      if (chatEl) {
        chatEl.scrollIntoView({ behavior: 'smooth' });
        const inputEl = chatEl.querySelector('input');
        if (inputEl) {
          setTimeout(() => inputEl.focus(), 800);
        }
      }
    }
  }, [location]);
  
  // Custom reviews state
  const [reviewsList, setReviewsList] = useState([
    { id: 1, name: 'Amit K.', rating: 5, text: 'Absolutely spectacular service. The AI recommended a slot and it was approved in minutes.', date: '2 days ago' },
    { id: 2, name: 'Rohan M.', rating: 4, text: 'Very convenient to check stock before driving down. Will definitely use again.', date: '1 week ago' },
    { id: 3, name: 'Sita L.', rating: 5, text: 'Customized recommendations were extremely precise. Domain intelligence is real!', date: '3 weeks ago' }
  ]);
  const [newReviewText, setNewReviewText] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [isWished, setIsWished] = useState(false);

  // Category specific interactive states
  const [bookingDate, setBookingDate] = useState('');
  const [bookingGuests, setBookingGuests] = useState('2 Guests');
  const [bookingSlot, setBookingSlot] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const [prescriptionFile, setPrescriptionFile] = useState(null);
  const [rxSuccess, setRxSuccess] = useState(false);

  const [checkedSymptoms, setCheckedSymptoms] = useState({});
  const [symptomEstimate, setSymptomEstimate] = useState(0);

  const [sommelierQuery, setSommelierQuery] = useState('');
  const [sommelierReply, setSommelierReply] = useState('');

  if (!business) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-24 text-center animate-fade-in">
        <ShieldAlert size={48} className="text-rose-500 mx-auto" style={{ color: 'var(--color-danger)' }} />
        <h1 className="section-title mt-4" style={{ marginTop: '16px' }}>Storefront Not Found</h1>
        <p className="section-subtitle">The business profile you are looking for does not exist or has been removed.</p>
        <Link to="/businesses" className="btn-secondary mt-4" style={{ display: 'inline-flex', marginTop: '16px' }}>
          <ArrowLeft size={16} />
          <span>Back to Explore</span>
        </Link>
      </div>
    );
  }

  const category = CATEGORIES.find(c => c.id === business.category);

  // Dynamic titles
  const catalogTitle = business.category === 'restaurant' ? 'Chef Specials Menu' : 
                       business.category === 'pharmacy' ? 'Pharmacy Inventory Stock' : 
                       business.category === 'salon' ? 'Styling & Spa Packages' :
                       business.category === 'garage' ? 'Repair & Diagnostics Catalog' :
                       business.category === 'clinic' ? 'Clinical Care Consultation Services' :
                       'Product & Service Catalog';

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!newReviewText.trim()) return;

    const newReview = {
      id: Date.now(),
      name: 'Jane Doe (You)',
      rating: newReviewRating,
      text: newReviewText,
      date: 'Just now'
    };

    setReviewsList(prev => [newReview, ...prev]);
    setNewReviewText('');
    setNewReviewRating(5);
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    if (!bookingDate) return;
    setBookingSuccess(true);
    setTimeout(() => {
      setBookingSuccess(false);
      setBookingDate('');
      setBookingSlot('');
    }, 3500);
  };

  const handleRxSubmit = (e) => {
    e.preventDefault();
    setRxSuccess(true);
    setTimeout(() => {
      setRxSuccess(false);
      setPrescriptionFile(null);
    }, 3500);
  };

  const handleSymptomChange = (name, price, isChecked) => {
    const updated = { ...checkedSymptoms, [name]: isChecked };
    setCheckedSymptoms(updated);
    
    let total = 0;
    Object.keys(updated).forEach(k => {
      if (updated[k]) {
        total += k.includes('warning') ? 1500 : k.includes('pad') ? 1200 : k.includes('leaks') ? 2500 : 1800;
      }
    });
    setSymptomEstimate(total);
  };

  const handleSommelierQuery = () => {
    if (!sommelierQuery.trim()) return;
    let reply = "";
    const q = sommelierQuery.toLowerCase();
    if (q.includes('chicken') || q.includes('butter')) {
      reply = "We recommend pairing our **Butter Chicken** with a chilled, medium-bodied **Chardonnay** or a light **Pinot Noir** to balance the buttery tomato cream.";
    } else if (q.includes('paneer') || q.includes('tikka')) {
      reply = "For **Paneer Tikka**, a crisp **Sauvignon Blanc** or a refreshing **Craft Pale Ale** perfectly complements the smoky tandoor spices.";
    } else {
      reply = "For this dish, we recommend a medium-bodied **Merlot** or a fresh **India Pale Ale (IPA)** to elevate the culinary balance.";
    }
    setSommelierReply(reply);
  };

  const renderInteractiveCategoryWidget = () => {
    const cat = business.category;

    if (cat === 'restaurant') {
      return (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', flexWrap: 'wrap' }} className="responsive-widget-grid">
          {/* Table Booking Form */}
          <div className="card" style={{ padding: '24px', backgroundColor: '#ffffff', border: '1px solid var(--border-primary)' }}>
            <h4 style={{ fontSize: '14px', fontWeight: 800, marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Clock size={16} style={{ color: 'var(--color-primary)' }} />
              <span>Book Table Slots</span>
            </h4>
            
            {bookingSuccess ? (
              <div className="alert alert-success animate-fade-in" style={{ backgroundColor: 'var(--color-success-subtle)', color: 'var(--color-success)', padding: '12px', borderRadius: '8px', fontSize: '12.5px', border: '1px solid rgba(16, 185, 129, 0.15)' }}>
                <strong>Table Reserved!</strong> A verification SMS has been dispatched.
              </div>
            ) : (
              <form onSubmit={handleBookingSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ display: 'flex', gap: '12px' }}>
                  <div className="form-group" style={{ flex: 1 }}>
                    <label className="input-label" style={{ fontSize: '11px' }}>Date</label>
                    <input type="date" required value={bookingDate} onChange={(e) => setBookingDate(e.target.value)} className="input-field" style={{ height: '36px', fontSize: '12px' }} />
                  </div>
                  <div className="form-group" style={{ flex: 1 }}>
                    <label className="input-label" style={{ fontSize: '11px' }}>Guests</label>
                    <select value={bookingGuests} onChange={(e) => setBookingGuests(e.target.value)} className="input-field" style={{ height: '36px', fontSize: '12px' }}>
                      <option>1 Guest</option>
                      <option>2 Guests</option>
                      <option>4 Guests</option>
                      <option>6 Guests</option>
                    </select>
                  </div>
                </div>
                
                <div className="form-group">
                  <label className="input-label" style={{ fontSize: '11px' }}>Preferred Area Slot</label>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px' }}>
                    {(business.slots && business.slots.length > 0 ? business.slots : ["Terrace View Table", "Cozy Fireside Booth", "Standard Main Room", "Private Dining Suite"]).map((slot) => (
                      <button 
                        key={slot}
                        type="button"
                        onClick={() => setBookingSlot(slot)}
                        style={{
                          height: '34px',
                          border: bookingSlot === slot ? '1px solid var(--color-primary)' : '1px solid var(--border-primary)',
                          backgroundColor: bookingSlot === slot ? 'var(--color-primary-subtle)' : '#ffffff',
                          color: bookingSlot === slot ? 'var(--color-primary)' : 'var(--text-secondary)',
                          fontSize: '11px',
                          fontWeight: 700,
                          borderRadius: '6px',
                          cursor: 'pointer'
                        }}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                <button type="submit" className="btn-primary w-full" style={{ height: '36px', fontSize: '12.5px', marginTop: '8px' }}>
                  Reserve Table
                </button>
              </form>
            )}
          </div>

          {/* Sommelier Beverage Pairing */}
          <div className="card" style={{ padding: '24px', backgroundColor: '#ffffff', border: '1px solid var(--border-primary)' }}>
            <h4 style={{ fontSize: '14px', fontWeight: 800, marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Sparkles size={16} style={{ color: 'var(--color-primary)' }} />
              <span>Gourmet Sommelier Pairing</span>
            </h4>
            <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '12px', lineHeight: 1.4 }}>Input any dish to compute the absolute best beverage pairing instantly.</p>
            <div style={{ display: 'flex', gap: '6px' }}>
              <input 
                type="text" 
                placeholder="e.g. Butter Chicken" 
                value={sommelierQuery}
                onChange={(e) => setSommelierQuery(e.target.value)}
                className="input-field"
                style={{ height: '36px', fontSize: '12.5px' }}
              />
              <button type="button" onClick={handleSommelierQuery} className="btn-secondary" style={{ height: '36px', padding: '0 14px', fontSize: '12.5px' }}>Match</button>
            </div>
            {sommelierReply && (
              <div className="animate-fade-in" style={{ marginTop: '12px', padding: '12px', backgroundColor: 'var(--bg-primary)', borderRadius: '8px', border: '1px solid var(--border-primary)', fontSize: '12px', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                {sommelierReply}
              </div>
            )}
          </div>
        </div>
      );
    }

    if (cat === 'pharmacy') {
      return (
        <div className="card" style={{ padding: '24px', backgroundColor: '#ffffff', border: '1px solid var(--border-primary)', maxWidth: '480px', margin: '0 auto' }}>
          <h4 style={{ fontSize: '14px', fontWeight: 800, marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Mail size={16} style={{ color: 'var(--color-primary)' }} />
            <span>Prescription Upload Roster</span>
          </h4>
          <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '16px', lineHeight: 1.4 }}>Upload prescription photos. Our pharmacist will verify stocks and prepare dispatch rates.</p>
          
          {rxSuccess ? (
            <div className="alert alert-success animate-fade-in" style={{ backgroundColor: 'var(--color-success-subtle)', color: 'var(--color-success)', padding: '12px', borderRadius: '8px', fontSize: '12.5px', border: '1px solid rgba(16, 185, 129, 0.15)' }}>
              <strong>Prescription Uploaded!</strong> Pharmacist will dispatch billing confirmation.
            </div>
          ) : (
            <form onSubmit={handleRxSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ border: '2px dashed var(--border-primary)', padding: '24px 16px', borderRadius: '8px', textAlign: 'center', backgroundColor: 'var(--bg-primary)' }}>
                <span style={{ fontSize: '12px', color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>Choose prescription document file</span>
                <input 
                  type="file" 
                  required
                  onChange={(e) => setPrescriptionFile(e.target.files[0])}
                  style={{ display: 'block', margin: '12px auto 0 auto', fontSize: '11.5px' }} 
                />
              </div>
              <button type="submit" className="btn-primary w-full" style={{ height: '36px', fontSize: '12.5px' }}>
                Submit Prescription
              </button>
            </form>
          )}
        </div>
      );
    }

    if (['salon', 'gym', 'clinic'].includes(cat)) {
      const slots = business.slots && business.slots.length > 0 ? business.slots : ["10:30 AM", "12:00 PM", "02:30 PM", "04:00 PM"];
      return (
        <div className="card" style={{ padding: '24px', backgroundColor: '#ffffff', border: '1px solid var(--border-primary)', maxWidth: '480px', margin: '0 auto' }}>
          <h4 style={{ fontSize: '14px', fontWeight: 800, marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Calendar size={16} style={{ color: 'var(--color-primary)' }} />
            <span>Reserve Session Slots</span>
          </h4>
          
          {bookingSuccess ? (
            <div className="alert alert-success animate-fade-in" style={{ backgroundColor: 'var(--color-success-subtle)', color: 'var(--color-success)', padding: '12px', borderRadius: '8px', fontSize: '12.5px', border: '1px solid rgba(16, 185, 129, 0.15)' }}>
              <strong>Appointment Confirmed!</strong> A verification SMS has been dispatched.
            </div>
          ) : (
            <form onSubmit={handleBookingSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div className="form-group">
                <label className="input-label" style={{ fontSize: '11px' }}>Preferred Date</label>
                <input type="date" required value={bookingDate} onChange={(e) => setBookingDate(e.target.value)} className="input-field" style={{ height: '36px', fontSize: '12px' }} />
              </div>

              <div className="form-group">
                <label className="input-label" style={{ fontSize: '11px', marginBottom: '8px' }}>Available Slots</label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '6px' }}>
                  {slots.map((slot) => (
                    <button 
                      key={slot}
                      type="button"
                      onClick={() => setBookingSlot(slot)}
                      style={{
                        height: '34px',
                        border: bookingSlot === slot ? '1px solid var(--color-primary)' : '1px solid var(--border-primary)',
                        backgroundColor: bookingSlot === slot ? 'var(--color-primary-subtle)' : '#ffffff',
                        color: bookingSlot === slot ? 'var(--color-primary)' : 'var(--text-secondary)',
                        fontSize: '11px',
                        fontWeight: 700,
                        borderRadius: '6px',
                        cursor: 'pointer',
                        transition: 'all var(--transition-fast)'
                      }}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <button type="submit" className="btn-primary w-full" style={{ height: '36px', fontSize: '12.5px', marginTop: '8px' }}>
                Confirm Session
              </button>
            </form>
          )}
        </div>
      );
    }

    if (cat === 'garage') {
      return (
        <div className="card animate-fade-in" style={{ padding: '24px', backgroundColor: '#ffffff', border: '1px solid var(--border-primary)', maxWidth: '520px', margin: '0 auto' }}>
          <h4 style={{ fontSize: '14px', fontWeight: 800, marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Wrench size={16} style={{ color: 'var(--color-primary)' }} />
            <span>Interactive Diagnostic Estimate Builder</span>
          </h4>
          <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '14px' }}>Check diagnostic symptoms to calculate standard mechanic charges instantly.</p>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '16px' }}>
            {[
              { name: 'Engine warning light diagnostic scan', price: 1500 },
              { name: 'Brake pad inspection & squeaking tune', price: 1200 },
              { name: 'Under-car oil leaks diagnostic scan', price: 2500 },
              { name: 'Laser-guided wheel alignment check', price: 1800 }
            ].map((s, idx) => (
              <label key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px', border: '1px solid var(--border-primary)', borderRadius: '6px', cursor: 'pointer', fontSize: '12.5px' }}>
                <span style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <input 
                    type="checkbox" 
                    checked={!!checkedSymptoms[s.name]} 
                    onChange={(e) => handleSymptomChange(s.name, s.price, e.target.checked)} 
                  />
                  <span>{s.name}</span>
                </span>
                <strong>₹{s.price}</strong>
              </label>
            ))}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--border-light)', paddingTop: '14px', fontSize: '13.5px' }}>
            <span>Estimated Service Total:</span>
            <strong style={{ fontSize: '15px', color: 'var(--color-primary)' }}>₹{symptomEstimate.toLocaleString()}</strong>
          </div>

          <button 
            type="button" 
            onClick={() => {
              setBookingSuccess(true);
              setTimeout(() => setBookingSuccess(false), 3500);
            }} 
            className="btn-primary w-full" 
            style={{ height: '36px', fontSize: '12.5px', marginTop: '16px' }}
          >
            {bookingSuccess ? "Diagnostic Slot Saved!" : "Book Diagnostic Bay"}
          </button>
        </div>
      );
    }

    return null;
  };

  return (
    <div className="detail-page-container mx-auto max-w-7xl px-5 py-10 animate-fade-in" style={{ backgroundColor: 'transparent' }}>
      
      {/* Back Link */}
      <Link to="/businesses" className="back-link flex items-center" style={{ display: 'inline-flex', gap: '6px', color: 'var(--text-secondary)', fontSize: '13px', fontWeight: 550, marginBottom: '20px' }}>
        <ArrowLeft size={14} />
        <span>Back to Explore Directory</span>
      </Link>

      {/* Banner */}
      <div style={{
        height: '240px',
        width: '100%',
        borderRadius: '16px',
        overflow: 'hidden',
        position: 'relative',
        marginBottom: '48px',
        boxShadow: 'var(--shadow-sm)'
      }}>
        <img 
          src={getBusinessImage(business)}
          alt="" 
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = category?.defaultImage || 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=1200&h=400';
          }}
          style={{ width: '100%', height: '100%', objectFit: 'cover', backgroundColor: 'var(--bg-secondary)' }}
        />
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to top, rgba(15, 23, 42, 0.45), transparent)'
        }}></div>
      </div>

      <div className="detail-split-layout">
        
        {/* Left Column */}
        <div className="detail-info-column flex-col" style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          
          {/* Header metadata */}
          <div className="card info-header-card" style={{ position: 'relative', marginTop: '-80px', backgroundColor: '#ffffff', zIndex: 10, padding: '28px', border: '1px solid var(--border-primary)' }}>
            <div className="biz-header-main" style={{ display: 'flex', gap: '20px', alignItems: 'flex-end', marginBottom: '20px' }}>
              <img 
                src={business.logo} 
                alt={business.name} 
                className="biz-details-logo" 
                style={{ 
                  width: '96px', 
                  height: '96px', 
                  borderRadius: '12px', 
                  border: '4px solid #ffffff', 
                  boxShadow: 'var(--shadow-md)', 
                  objectFit: 'cover',
                  backgroundColor: '#ffffff'
                }} 
              />
              <div className="min-w-0 flex-1">
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <span 
                    className="badge" 
                    style={{ 
                      backgroundColor: `${category?.color}0a`, 
                      color: category?.color, 
                      border: `1px solid ${category?.color}15`,
                      fontSize: '9.5px',
                      textTransform: 'uppercase',
                      padding: '2px 8px',
                      fontWeight: 700
                    }}
                  >
                    {category?.name}
                  </span>
                  <span style={{ fontSize: '12.5px', color: 'var(--text-tertiary)', display: 'flex', alignItems: 'center', gap: '2px', fontWeight: 550 }}>
                    <Star size={14} fill="#eab308" className="text-yellow-500" style={{ color: '#eab308' }} /> {business.rating} ({business.reviews} reviews)
                  </span>
                </div>
                <h1 className="biz-details-name truncate" style={{ fontSize: '24px', fontWeight: 800, marginTop: '6px', letterSpacing: '-0.03em' }}>{business.name}</h1>
                <p className="biz-details-tagline" style={{ fontSize: '13.5px', color: 'var(--text-secondary)', marginTop: '2px' }}>{business.tagline}</p>
              </div>
              
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
                <button 
                  onClick={() => setIsWished(!isWished)} 
                  style={{ border: '1px solid var(--border-primary)', backgroundColor: '#ffffff', width: '38px', height: '38px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: isWished ? 'var(--color-danger)' : 'var(--text-secondary)' }}
                  title="Add to Favorites"
                >
                  <Heart size={16} fill={isWished ? "currentColor" : "none"} />
                </button>

                <a href={`tel:${business.phone}`} style={{ textDecoration: 'none' }}>
                  <button style={{ border: '1px solid var(--border-primary)', backgroundColor: '#ffffff', height: '38px', padding: '0 14px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer', color: 'var(--text-secondary)', fontSize: '13px', fontWeight: 600 }}>
                    <Phone size={14} />
                    <span>Call Now</span>
                  </button>
                </a>

                <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(business.name + ' ' + business.address)}`} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
                  <button style={{ border: '1px solid var(--border-primary)', backgroundColor: '#ffffff', height: '38px', padding: '0 14px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer', color: 'var(--text-secondary)', fontSize: '13px', fontWeight: 600 }}>
                    <MapPin size={14} />
                    <span>Directions</span>
                  </button>
                </a>

                <button 
                  onClick={() => {
                    navigator.clipboard.writeText(window.location.href);
                    setShowShareToast(true);
                    setTimeout(() => setShowShareToast(false), 2500);
                  }}
                  style={{ border: '1px solid var(--border-primary)', backgroundColor: '#ffffff', height: '38px', padding: '0 14px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer', color: 'var(--text-secondary)', fontSize: '13px', fontWeight: 600, position: 'relative' }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line></svg>
                  <span>Share</span>
                  
                  {showShareToast && (
                    <div style={{
                      position: 'absolute',
                      bottom: '44px',
                      left: '50%',
                      transform: 'translateX(-50%)',
                      backgroundColor: 'var(--text-primary)',
                      color: '#ffffff',
                      padding: '4px 10px',
                      borderRadius: '6px',
                      fontSize: '11px',
                      whiteSpace: 'nowrap',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                      zIndex: 1000,
                      animation: 'fade-in 0.2s ease'
                    }}>
                      Link Copied!
                    </div>
                  )}
                </button>
              </div>
            </div>

            {/* Config markers */}
            <div className="biz-quick-badges flex" style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '20px' }}>
              {business.deliveryAvailable && (
                <span className="badge badge-success" style={{ fontSize: '10.5px', fontWeight: 600 }}><CheckCircle2 size={12} /> Home Delivery Active</span>
              )}
              {business.reservationsOpen && (
                <span className="badge badge-primary" style={{ fontSize: '10.5px', fontWeight: 600 }}><ShieldCheck size={12} /> Live Bookings Open</span>
              )}
              <span className="badge badge-secondary" style={{ fontSize: '10.5px', fontWeight: 600 }}><Award size={12} /> Adaptive AI Configured</span>
            </div>

            {/* Details contact */}
            <div className="biz-contact-details" style={{ display: 'flex', flexDirection: 'column', gap: '8px', borderTop: '1px solid var(--border-light)', paddingTop: '16px', fontSize: '13px', color: 'var(--text-secondary)' }}>
              <div className="contact-item" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <MapPin size={14} />
                <span>{business.address}</span>
              </div>
              <div className="contact-item" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Phone size={14} />
                <a href={`tel:${business.phone}`} style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{business.phone}</a>
              </div>
              <div className="contact-item" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Mail size={14} />
                <a href={`mailto:${business.email}`} style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{business.email}</a>
              </div>
            </div>
          </div>

          {/* Photos Image Gallery */}
          <div className="card photo-gallery-card" style={{ backgroundColor: '#ffffff', border: '1px solid var(--border-primary)', padding: '24px' }}>
            <h3 style={{ fontSize: '14.5px', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--color-primary)' }}><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>
              <span>Photos Gallery</span>
            </h3>
            
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(110px, 1fr))',
              gap: '12px'
            }}>
              {business.images && business.images.map((img, idx) => (
                <div 
                  key={idx} 
                  style={{ 
                    height: '80px', 
                    borderRadius: '10px', 
                    overflow: 'hidden', 
                    border: '1px solid var(--border-light)', 
                    cursor: 'zoom-in',
                    position: 'relative'
                  }}
                  onClick={() => window.open(img, '_blank')}
                >
                  <img 
                    src={img} 
                    alt="" 
                    style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s' }} 
                    onMouseEnter={(e) => e.target.style.transform = 'scale(1.1)'}
                    onMouseLeave={(e) => e.target.style.transform = 'none'}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Tabs */}
          <div style={{ display: 'flex', borderBottom: '1px solid var(--border-primary)', gap: '24px' }}>
            {['catalog', 'reviews', 'faqs'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={{
                  border: 'none',
                  background: 'transparent',
                  padding: '8px 4px 12px 4px',
                  fontSize: '13.5px',
                  fontWeight: 700,
                  cursor: 'pointer',
                  color: activeTab === tab ? 'var(--color-primary)' : 'var(--text-tertiary)',
                  borderBottom: activeTab === tab ? '2px solid var(--color-primary)' : '2px solid transparent',
                  transition: 'all var(--transition-fast)'
                }}
              >
                {tab === 'catalog' && "Catalog & Tools"}
                {tab === 'reviews' && `Feedback Reviews (${reviewsList.length})`}
                {tab === 'faqs' && "Hours & FAQs"}
              </button>
            ))}
          </div>

          <div style={{ minHeight: '280px' }}>
            
            {/* TAB A: CATALOG & TOOLS */}
            {activeTab === 'catalog' && (
              <div className="catalog-section-wrapper animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                
                <div>
                  <h3 style={{ fontSize: '15px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '16px' }}>{catalogTitle}</h3>
                  {business.catalog && business.catalog.length > 0 ? (
                    <div className="grid-2">
                      {business.catalog.map(item => (
                        <div key={item.id} className="card catalog-item-card" style={{ padding: '18px', display: 'flex', flexDirection: 'column', gap: '8px', border: '1px solid var(--border-primary)', backgroundColor: '#ffffff' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                            <h4 style={{ fontSize: '13.5px', fontWeight: 750, color: 'var(--text-primary)' }}>{item.name}</h4>
                            <span style={{ fontSize: '11px', color: 'var(--text-tertiary)', fontWeight: 600 }}>{item.unit}</span>
                          </div>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto', paddingTop: '8px', borderTop: '1px solid var(--border-light)' }}>
                            <span style={{ fontSize: '14.5px', fontWeight: 800 }}>₹{item.price.toLocaleString()}</span>
                            <span className={`badge ${item.available ? 'badge-success' : 'badge-danger'}`} style={{ fontSize: '9.5px', fontWeight: 700 }}>
                              {item.available ? 'In Stock' : 'Out of Stock'}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="card text-center" style={{ padding: '40px 20px', backgroundColor: '#ffffff' }}>
                      <p style={{ color: 'var(--text-tertiary)', fontSize: '13px' }}>Storefront catalog is empty.</p>
                    </div>
                  )}
                </div>

                {/* CATEGORY INTERACTIVE TOOLS */}
                <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '28px', marginTop: '12px' }}>
                  {renderInteractiveCategoryWidget()}
                </div>

              </div>
            )}

            {/* TAB B: REVIEWS */}
            {activeTab === 'reviews' && (
              <div className="reviews-section-wrapper animate-fade-in flex-col" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                
                <div className="card" style={{ display: 'grid', gridTemplateColumns: '120px 1fr', gap: '24px', alignItems: 'center', backgroundColor: '#ffffff', border: '1px solid var(--border-primary)' }}>
                  <div style={{ textAlign: 'center', borderRight: '1px solid var(--border-light)', paddingRight: '20px' }}>
                    <div style={{ fontSize: '36px', fontWeight: 800, color: 'var(--text-primary)' }}>{business.rating}</div>
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '2px', color: '#eab308', margin: '4px 0' }}>
                      {[1,2,3,4,5].map(s => <Star key={s} size={12} fill="currentColor" />)}
                    </div>
                    <span style={{ fontSize: '11px', color: 'var(--text-tertiary)' }}>Base Score</span>
                  </div>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    {[5,4,3,2,1].map((stars) => (
                      <div key={stars} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '11px', color: 'var(--text-secondary)' }}>
                        <span style={{ width: '40px', textAlign: 'right' }}>{stars} Star</span>
                        <div style={{ flex: 1, height: '6px', backgroundColor: 'var(--border-light)', borderRadius: '3px', overflow: 'hidden' }}>
                          <div style={{
                            height: '100%',
                            width: stars === 5 ? '80%' : stars === 4 ? '15%' : '5%',
                            backgroundColor: '#eab308'
                          }}></div>
                        </div>
                        <span style={{ width: '30px', color: 'var(--text-tertiary)' }}>{stars === 5 ? '80%' : stars === 4 ? '15%' : '5%'}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Post feedback */}
                <form onSubmit={handleReviewSubmit} className="card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '14px', backgroundColor: '#ffffff', border: '1px solid var(--border-primary)' }}>
                  <span style={{ fontSize: '14px', fontWeight: 700 }}>Post Storefront Feedback</span>
                  <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                    <span style={{ fontSize: '12.5px', color: 'var(--text-secondary)' }}>Rating:</span>
                    <div style={{ display: 'flex', gap: '4px' }}>
                      {[1,2,3,4,5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setNewReviewRating(star)}
                          style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: newReviewRating >= star ? '#eab308' : 'var(--text-tertiary)', padding: '2px' }}
                        >
                          <Star size={16} fill={newReviewRating >= star ? "currentColor" : "none"} />
                        </button>
                      ))}
                    </div>
                  </div>
                  <textarea 
                    value={newReviewText}
                    onChange={(e) => setNewReviewText(e.target.value)}
                    required
                    placeholder="Describe your service check or AI booking experience..."
                    className="input-field"
                    style={{ height: '80px', resize: 'none', fontSize: '13px', padding: '10px' }}
                  />
                  <button type="submit" className="btn-primary animate-hover" style={{ alignSelf: 'flex-end', padding: '8px 16px', fontSize: '12.5px' }}>Submit Review</button>
                </form>

                {/* Reviews List */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {reviewsList.map((r) => (
                    <div key={r.id} className="card" style={{ padding: '18px', backgroundColor: '#ffffff', border: '1px solid var(--border-primary)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                        <div>
                          <strong style={{ fontSize: '13.5px', display: 'block', color: 'var(--text-primary)' }}>{r.name}</strong>
                          <div style={{ display: 'flex', gap: '2px', color: '#eab308', marginTop: '2px' }}>
                            {[1,2,3,4,5].map(s => <Star key={s} size={10} fill={s <= r.rating ? "currentColor" : "none"} />)}
                          </div>
                        </div>
                        <span style={{ fontSize: '11px', color: 'var(--text-tertiary)' }}>{r.date}</span>
                      </div>
                      <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.4 }}>{r.text}</p>
                    </div>
                  ))}
                </div>

              </div>
            )}

            {/* TAB C: FAQS */}
            {activeTab === 'faqs' && (
              <div className="hours-faqs-layout animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                
                {/* Working hours */}
                <div className="card" style={{ backgroundColor: '#ffffff', border: '1px solid var(--border-primary)', padding: '24px' }}>
                  <h3 style={{ fontSize: '14.5px', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '14px' }}>
                    <Clock size={15} />
                    <span>Weekly Working Hours</span>
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {business.workingHours && business.workingHours.map((wh, idx) => (
                      <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', borderBottom: '1px solid var(--border-light)', paddingBottom: '6px' }}>
                        <span style={{ fontWeight: 600 }}>{wh.day}</span>
                        <span style={{ color: 'var(--text-secondary)' }}>{wh.hours}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* FAQs accordion */}
                <div className="card" style={{ backgroundColor: '#ffffff', border: '1px solid var(--border-primary)', padding: '24px' }}>
                  <h3 style={{ fontSize: '14.5px', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '14px' }}>
                    <Sparkles size={15} />
                    <span>Frequently Asked Questions</span>
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {business.faqs && business.faqs.map((faq, idx) => (
                      <div key={idx} style={{ borderBottom: '1px solid var(--border-light)', paddingBottom: '12px' }}>
                        <h4 style={{ fontSize: '13.5px', fontWeight: 700, color: 'var(--text-primary)' }}>{faq.q}</h4>
                        <p style={{ fontSize: '12.5px', color: 'var(--text-secondary)', marginTop: '4px', lineHeight: 1.4 }}>{faq.a}</p>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            )}

          </div>

        </div>

        {/* Right Column: AI Assistant Chat */}
        <div className="detail-chat-column">
          <div className="sticky-chat-container" style={{ position: 'sticky', top: '88px', height: '520px' }}>
            <AiChatWindow business={business} embedded={true} />
          </div>
        </div>

      </div>

      <style>{`
        .detail-page-container {
          padding-top: 32px;
        }
        .detail-split-layout {
          display: grid;
          grid-template-columns: 1.35fr 1fr;
          gap: 32px;
          align-items: start;
        }
        
        @media (max-width: 1024px) {
          .detail-split-layout {
            grid-template-columns: 1fr;
          }
          .sticky-chat-container {
            position: relative !important;
            top: 0 !important;
            height: 480px !important;
          }
        }
      `}</style>
    </div>
  );
};

export default BusinessDetail;
