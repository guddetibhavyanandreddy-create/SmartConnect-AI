import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Search, Sparkles, CalendarCheck, ShoppingBag, MapPin, Star, ArrowRight } from 'lucide-react';
import { useDb, CATEGORIES } from '../context/DbContext';

const CustomerHome = () => {
  const { businesses } = useDb();
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [wishlist, setWishlist] = useState([]);

  const categories = useMemo(() => [
    { id: 'all', name: 'All Categories' },
    ...CATEGORIES.map((cat) => ({ id: cat.id, name: cat.name }))
  ], []);

  const filteredBusinesses = useMemo(() => {
    return businesses.filter((business) => {
      const text = `${business.name} ${business.tagline} ${business.category}`.toLowerCase();
      const matchesText = text.includes(query.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || business.category === selectedCategory;
      return matchesText && matchesCategory;
    });
  }, [businesses, query, selectedCategory]);

  const toggleWishlist = (id) => {
    setWishlist((prev) => prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]);
  };

  return (
    <div className="mx-auto w-full animate-fade-in" style={{ maxWidth: '1280px', padding: '32px 20px 56px' }}>
      <div className="grid-2" style={{ gap: '24px', alignItems: 'stretch' }}>
        <div className="card" style={{ padding: '28px', background: 'linear-gradient(135deg, rgba(37,99,235,0.07), rgba(255,255,255,0.95))' }}>
          <span className="badge badge-primary" style={{ fontSize: '11px', padding: '4px 8px' }}>SmartConnect Customer</span>
          <h1 style={{ fontSize: '34px', fontWeight: 900, marginTop: '12px', lineHeight: 1.05 }}>Discover local businesses and AI-powered help in one place.</h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '12px', maxWidth: '680px' }}>
            Explore nearby restaurants, pharmacies, garages, salons, gyms, clinics, and more. Compare categories, place orders, book appointments, and ask your AI assistant for help.
          </p>

          <div style={{ marginTop: '20px', display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
            <div style={{ position: 'relative', flex: '1 1 320px' }}>
              <Search size={14} style={{ position: 'absolute', left: '12px', top: '11px', color: 'var(--text-tertiary)' }} />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search businesses, offers or categories"
                className="input-field"
                style={{ paddingLeft: '36px' }}
              />
            </div>
            <button className="btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              <Sparkles size={14} /> AI Assistant
            </button>
          </div>

          <div style={{ marginTop: '18px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={selectedCategory === category.id ? 'btn-primary' : 'btn-secondary'}
                style={{ fontSize: '12px', padding: '6px 10px', borderRadius: '999px' }}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        <div className="card" style={{ padding: '24px' }}>
          <h3 style={{ fontSize: '16px', fontWeight: 800, marginBottom: '16px' }}>Customer quick access</h3>
          <div className="grid-2" style={{ gap: '12px' }}>
            <div className="card" style={{ padding: '16px', backgroundColor: 'var(--bg-primary)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><ShoppingBag size={14} /> Orders</div>
              <strong style={{ display: 'block', marginTop: '8px' }}>Track recent purchases</strong>
            </div>
            <div className="card" style={{ padding: '16px', backgroundColor: 'var(--bg-primary)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><CalendarCheck size={14} /> Bookings</div>
              <strong style={{ display: 'block', marginTop: '8px' }}>Manage appointments</strong>
            </div>
            <div className="card" style={{ padding: '16px', backgroundColor: 'var(--bg-primary)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Sparkles size={14} /> AI Assistant</div>
              <strong style={{ display: 'block', marginTop: '8px' }}>Recommend, compare, reserve</strong>
            </div>
            <div className="card" style={{ padding: '16px', backgroundColor: 'var(--bg-primary)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Heart size={14} /> Wishlist</div>
              <strong style={{ display: 'block', marginTop: '8px' }}>{wishlist.length} saved businesses</strong>
            </div>
          </div>
        </div>
      </div>

      <div style={{ marginTop: '28px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
          <div>
            <h2 className="section-title">Nearby businesses</h2>
            <p className="section-subtitle">Discover trending businesses based on your category and recent activity.</p>
          </div>
        </div>

        <div className="grid-3" style={{ gap: '18px' }}>
          {filteredBusinesses.slice(0, 9).map((business) => (
            <div key={business.id} className="card" style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', alignItems: 'flex-start' }}>
                <div>
                  <h3 style={{ fontSize: '16px', fontWeight: 800 }}>{business.name}</h3>
                  <span style={{ fontSize: '12px', color: 'var(--text-tertiary)' }}>{business.category}</span>
                </div>
                <button onClick={() => toggleWishlist(business.id)} style={{ border: 'none', background: 'transparent', cursor: 'pointer' }}>
                  <Heart size={16} color={wishlist.includes(business.id) ? '#ef4444' : '#94a3b8'} fill={wishlist.includes(business.id) ? '#ef4444' : 'none'} />
                </button>
              </div>

              <p style={{ fontSize: '13px', color: 'var(--text-secondary)', minHeight: '38px' }}>{business.tagline}</p>

              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: 'var(--text-secondary)' }}>
                <MapPin size={12} /> {business.address}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: 'var(--text-secondary)' }}>
                <Star size={12} /> {business.rating || 4.8} • {business.reviews || 0} reviews
              </div>

              <Link to={`/businesses/${business.id}`} className="btn-primary" style={{ marginTop: '4px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                Visit Store <ArrowRight size={14} />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CustomerHome;
