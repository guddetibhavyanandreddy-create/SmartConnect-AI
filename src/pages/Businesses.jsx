import React, { useState, useMemo } from 'react';
import { useSearchParams, useNavigate, Navigate } from 'react-router-dom';
import { useDb, CATEGORIES, getBusinessImage } from '../context/DbContext';
import { useAuth } from '../context/AuthContext';
import { 
  Search, ChevronRight, Inbox, Sparkles, MapPin, Star, Heart, 
  SlidersHorizontal, LayoutGrid, List, Check, ArrowUpDown, Clock, Phone
} from 'lucide-react';

const Businesses = () => {
  const { businesses } = useDb();
  const { user } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  if (user?.role === 'business') {
    return <Navigate to="/business/dashboard" replace />;
  }

  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'list'
  
  // Advanced filter states
  const [sortBy, setSortBy] = useState('rating'); // 'distance' | 'rating' | 'reviews'
  const [filterDelivery, setFilterDelivery] = useState(false);
  const [filterBookings, setFilterBookings] = useState(false);
  const [filterHighlyRated, setFilterHighlyRated] = useState(false);
  
  const [wishlist, setWishlist] = useState(() => {
    const stored = localStorage.getItem('smartconnect_wishlist');
    return stored ? JSON.parse(stored) : [];
  });

  // Get active category filter from URL params
  const activeCategory = searchParams.get('category') || 'all';

  const handleCategoryFilter = (catId) => {
    if (catId === 'all') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', catId);
    }
    setSearchParams(searchParams);
  };

  const toggleWishlist = (e, bizId) => {
    e.stopPropagation();
    let updated;
    if (wishlist.includes(bizId)) {
      updated = wishlist.filter(id => id !== bizId);
    } else {
      updated = [...wishlist, bizId];
    }
    setWishlist(updated);
    localStorage.setItem('smartconnect_wishlist', JSON.stringify(updated));
  };

  // Compile and filter businesses lists dynamically
  const filteredAndSortedBusinesses = useMemo(() => {
    let result = businesses.map(biz => {
      // Generate a mock distance based on ID length to make it deterministic
      const distance = parseFloat(((biz.id.length % 5) * 0.6 + 0.4).toFixed(1));
      return { ...biz, distance };
    });

    // 1. Filter by category
    if (activeCategory !== 'all') {
      result = result.filter(biz => biz.category === activeCategory);
    }

    // 2. Filter by search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(biz => 
        biz.name.toLowerCase().includes(q) ||
        (biz.tagline && biz.tagline.toLowerCase().includes(q)) ||
        (biz.address && biz.address.toLowerCase().includes(q))
      );
    }

    // 3. Filter flags
    if (filterDelivery) {
      result = result.filter(biz => biz.deliveryAvailable);
    }
    if (filterBookings) {
      result = result.filter(biz => biz.reservationsOpen || biz.slots);
    }
    if (filterHighlyRated) {
      result = result.filter(biz => biz.rating >= 4.7);
    }

    // 4. Sort results
    result.sort((a, b) => {
      if (sortBy === 'distance') return a.distance - b.distance;
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'reviews') return b.reviews - a.reviews;
      return 0;
    });

    return result;
  }, [businesses, activeCategory, searchQuery, sortBy, filterDelivery, filterBookings, filterHighlyRated]);

  // Premium Grid Card Layout Renderer
  const renderBusinessCard = (biz, cat) => {
    const isWished = wishlist.includes(biz.id);
    return (
      <div 
        key={biz.id} 
        onClick={() => navigate(`/businesses/${biz.id}`)}
        className="premium-biz-card animate-fade-in"
        style={{
          cursor: 'pointer',
          borderRadius: '16px',
          background: 'rgba(255, 255, 255, 0.75)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: '1px solid rgba(226, 232, 240, 0.8)',
          boxShadow: '0 4px 18px rgba(0, 0, 0, 0.02)',
          display: 'flex',
          flexDirection: viewMode === 'grid' ? 'column' : 'row',
          overflow: 'hidden',
          transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
          position: 'relative'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-4px)';
          e.currentTarget.style.boxShadow = '0 12px 30px rgba(0, 0, 0, 0.08)';
          e.currentTarget.style.borderColor = cat?.color ? cat.color + '33' : 'var(--color-primary-subtle)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'none';
          e.currentTarget.style.boxShadow = '0 4px 18px rgba(0, 0, 0, 0.02)';
          e.currentTarget.style.borderColor = 'rgba(226, 232, 240, 0.8)';
        }}
      >
        {/* Wishlist toggle */}
        <button 
          onClick={(e) => toggleWishlist(e, biz.id)}
          style={{
            position: 'absolute',
            top: '12px',
            right: '12px',
            border: 'none',
            background: 'rgba(255, 255, 255, 0.85)',
            backdropFilter: 'blur(4px)',
            cursor: 'pointer',
            color: isWished ? 'var(--color-danger)' : 'var(--text-tertiary)',
            padding: '8px',
            borderRadius: '50%',
            zIndex: 10,
            boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <Heart size={14} fill={isWished ? "currentColor" : "none"} />
        </button>

        {/* Cover Image Banner */}
        <div style={{
          width: viewMode === 'grid' ? '100%' : '200px',
          height: viewMode === 'grid' ? '145px' : 'auto',
          minHeight: viewMode === 'list' ? '160px' : 'auto',
          flexShrink: 0,
          position: 'relative',
          overflow: 'hidden',
          backgroundColor: 'var(--bg-active)'
        }}>
          <img 
            src={getBusinessImage(biz)}
            alt={biz.name}
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = cat?.defaultImage || 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=800';
            }}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover'
            }}
          />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.35), transparent)' }} />
          
          <span style={{
            position: 'absolute',
            top: '12px',
            left: '12px',
            backgroundColor: cat?.color || 'var(--color-primary)',
            color: '#ffffff',
            fontSize: '9px',
            fontWeight: 700,
            textTransform: 'uppercase',
            padding: '3px 8px',
            borderRadius: '12px',
            letterSpacing: '0.04em',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
          }}>
            {cat?.name}
          </span>
        </div>

        {/* Description & metadata body */}
        <div style={{ padding: '20px', flex: 1, display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '12px' }}>
            <img 
              src={biz.logo} 
              alt="" 
              style={{ width: '40px', height: '40px', borderRadius: '10px', border: '1px solid var(--border-light)', objectFit: 'cover', flexShrink: 0 }} 
            />
            <div style={{ minWidth: 0 }}>
              <h3 style={{ fontSize: '14.5px', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }} className="truncate">{biz.name}</h3>
              <p style={{ fontSize: '11px', color: 'var(--text-tertiary)', margin: '1px 0 0 0' }} className="truncate">{biz.tagline}</p>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '11.5px', color: 'var(--text-secondary)', marginBottom: '16px', flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <MapPin size={12} style={{ color: 'var(--text-tertiary)', flexShrink: 0 }} />
              <span className="truncate">{biz.address}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Clock size={12} style={{ color: 'var(--text-tertiary)', flexShrink: 0 }} />
              <span className="truncate">9:00 AM - 9:30 PM</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Phone size={12} style={{ color: 'var(--text-tertiary)', flexShrink: 0 }} />
              <span className="truncate">{biz.phone}</span>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-light)', paddingTop: '12px', fontSize: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontWeight: 700, color: 'var(--text-primary)' }}>
              <Star size={12} fill="#eab308" stroke="#eab308" />
              <span>{biz.rating}</span>
              <span style={{ fontWeight: 400, color: 'var(--text-tertiary)', fontSize: '11px' }}>({biz.reviews})</span>
            </div>
            
            <div style={{ display: 'flex', gap: '6px' }}>
              <button 
                onClick={(e) => { e.stopPropagation(); navigate(`/businesses/${biz.id}`); }}
                className="btn-secondary"
                style={{ height: '30px', padding: '0 10px', fontSize: '11px', borderRadius: '8px' }}
              >
                Profile
              </button>
              <button 
                onClick={(e) => { e.stopPropagation(); navigate(`/businesses/${biz.id}?chat=true`); }}
                className="btn-primary"
                style={{ 
                  height: '30px', 
                  padding: '0 12px', 
                  fontSize: '11px', 
                  borderRadius: '8px',
                  backgroundColor: cat?.color || 'var(--color-primary)',
                  borderColor: cat?.color || 'var(--color-primary)',
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}
              >
                <Sparkles size={11} />
                <span>AI Chat</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="businesses-page-container mx-auto max-w-7xl px-5 py-12 animate-fade-in" style={{ position: 'relative', minHeight: 'calc(100vh - 140px)', overflow: 'hidden' }}>
      {/* Background glow blobs for glassmorphism highlights */}
      <div style={{
        position: 'absolute',
        top: '10%',
        right: '-5%',
        width: '350px',
        height: '350px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(255, 107, 0, 0.06) 0%, rgba(255, 255, 255, 0) 70%)',
        filter: 'blur(60px)',
        zIndex: 0,
        pointerEvents: 'none'
      }}></div>
      <div style={{
        position: 'absolute',
        bottom: '20%',
        left: '-5%',
        width: '400px',
        height: '400px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(234, 88, 12, 0.04) 0%, rgba(255, 255, 255, 0) 70%)',
        filter: 'blur(70px)',
        zIndex: 0,
        pointerEvents: 'none'
      }}></div>
      
      {/* Header Info */}
      <div className="businesses-header" style={{ marginBottom: '24px', position: 'relative', zIndex: 1 }}>
        <h1 className="section-title" style={{ fontSize: '32px', fontWeight: 900, color: 'var(--text-primary)', letterSpacing: '-0.04em' }}>Explore Storefronts</h1>
        <p className="section-subtitle" style={{ fontSize: '15px', color: 'var(--text-secondary)' }}>Browse premium local listings and consult domain-trained AI coordinators for reservations or catalog items.</p>
      </div>

      {/* Controls Container */}
      <div className="search-filter-controls" style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '32px', position: 'relative', zIndex: 1 }}>
        
        {/* Main Search and Layout Buttons */}
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <div className="search-input-wrapper" style={{ flex: 1, position: 'relative' }}>
            <Search size={18} className="search-icon" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-tertiary)' }} />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by business name, tagline, or keyword..."
              className="input-field search-input"
              style={{ paddingLeft: '44px', height: '44px', borderRadius: '12px' }}
            />
          </div>

          {/* Toggle Filters drawer button */}
          <button 
            onClick={() => setShowFilters(!showFilters)}
            className="btn-secondary"
            style={{ height: '44px', padding: '0 16px', display: 'flex', alignItems: 'center', gap: '8px', borderRadius: '12px' }}
          >
            <SlidersHorizontal size={16} />
            <span>Filters</span>
          </button>

          {/* Grid/List togglers */}
          <div style={{
            display: 'flex',
            backgroundColor: 'var(--bg-secondary)',
            border: '1px solid var(--border-primary)',
            borderRadius: '12px',
            padding: '2px',
            height: '44px',
            alignItems: 'center'
          }}>
            <button 
              onClick={() => setViewMode('grid')}
              style={{
                border: 'none',
                background: viewMode === 'grid' ? '#ffffff' : 'transparent',
                padding: '8px 10px',
                borderRadius: '10px',
                cursor: 'pointer',
                color: viewMode === 'grid' ? 'var(--color-primary)' : 'var(--text-secondary)',
                display: 'flex'
              }}
            >
              <LayoutGrid size={16} />
            </button>
            <button 
              onClick={() => setViewMode('list')}
              style={{
                border: 'none',
                background: viewMode === 'list' ? '#ffffff' : 'transparent',
                padding: '8px 10px',
                borderRadius: '10px',
                cursor: 'pointer',
                color: viewMode === 'list' ? 'var(--color-primary)' : 'var(--text-secondary)',
                display: 'flex'
              }}
            >
              <List size={16} />
            </button>
          </div>
        </div>

        {/* Categories Pills scroll */}
        <div 
          className="category-scroll-container thin-scroll" 
          style={{ 
            display: 'flex', 
            gap: '8px', 
            overflowX: 'auto', 
            paddingBottom: '10px',
            borderBottom: '1px solid var(--border-light)'
          }}
        >
          <button 
            onClick={() => handleCategoryFilter('all')}
            className={`filter-badge ${activeCategory === 'all' ? 'filter-badge-active' : ''}`}
            style={{
              whiteSpace: 'nowrap',
              fontSize: '12px',
              padding: '6px 14px',
              borderRadius: '9999px',
              border: '1px solid var(--border-primary)',
              cursor: 'pointer',
              backgroundColor: activeCategory === 'all' ? 'var(--color-primary-subtle)' : '#ffffff',
              color: activeCategory === 'all' ? 'var(--color-primary)' : 'var(--text-secondary)'
            }}
          >
            All Stores
          </button>
          {CATEGORIES.map(c => (
            <button 
              key={c.id}
              onClick={() => handleCategoryFilter(c.id)}
              className={`filter-badge ${activeCategory === c.id ? 'filter-badge-active' : ''}`}
              style={{
                whiteSpace: 'nowrap',
                fontSize: '12px',
                padding: '6px 14px',
                borderRadius: '9999px',
                border: '1px solid var(--border-primary)',
                cursor: 'pointer',
                backgroundColor: activeCategory === c.id ? 'var(--color-primary-subtle)' : '#ffffff',
                color: activeCategory === c.id ? 'var(--color-primary)' : 'var(--text-secondary)'
              }}
            >
              {c.name}
            </button>
          ))}
        </div>

        {/* Toggleable Advanced Filters Drawer */}
        {showFilters && (
          <div className="card animate-fade-in" style={{ padding: '16px', backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-primary)', display: 'flex', flexWrap: 'wrap', gap: '20px', alignItems: 'center' }}>
            
            {/* Sorting choices */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <ArrowUpDown size={14} className="text-slate-400" />
              <span style={{ fontSize: '12px', fontWeight: 600 }}>Sort By:</span>
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="input-field" style={{ padding: '4px 10px', fontSize: '12px', width: '160px' }}>
                <option value="rating">Highest Rating</option>
                <option value="distance">Nearest Distance</option>
                <option value="reviews">Popularity (Reviews)</option>
              </select>
            </div>

            {/* Checkbox filters */}
            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
              <label style={{ fontSize: '12px', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
                <input type="checkbox" checked={filterDelivery} onChange={(e) => setFilterDelivery(e.target.checked)} />
                Delivery Available
              </label>
              <label style={{ fontSize: '12px', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
                <input type="checkbox" checked={filterBookings} onChange={(e) => setFilterBookings(e.target.checked)} />
                Online Booking Active
              </label>
              <label style={{ fontSize: '12px', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
                <input type="checkbox" checked={filterHighlyRated} onChange={(e) => setFilterHighlyRated(e.target.checked)} />
                Highly Rated (&gt;4.7)
              </label>
            </div>

            <button 
              onClick={() => { setFilterDelivery(false); setFilterBookings(false); setFilterHighlyRated(false); setSortBy('rating'); }}
              style={{
                marginLeft: 'auto',
                fontSize: '11px',
                color: 'var(--color-primary)',
                border: 'none',
                background: 'transparent',
                cursor: 'pointer',
                fontWeight: 600
              }}
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      {/* Empty State */}
      {filteredAndSortedBusinesses.length === 0 ? (
        <div className="card text-center flex-col animate-fade-in" style={{ padding: '48px 24px', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.5)', backdropFilter: 'blur(10px)' }}>
          <Inbox size={36} className="text-slate-300" style={{ color: 'var(--text-tertiary)', margin: '0 auto' }} />
          <h3 className="section-title mt-4" style={{ fontSize: '16px', marginTop: '12px' }}>No Storefronts Found</h3>
          <p className="section-subtitle" style={{ fontSize: '13px', maxWidth: '320px', margin: '4px auto 0 auto' }}>We couldn't find matches matching your criteria. Try adjusting queries or filters.</p>
          <button 
            onClick={() => { setSearchQuery(''); handleCategoryFilter('all'); setFilterDelivery(false); setFilterBookings(false); setFilterHighlyRated(false); }}
            className="btn-secondary" 
            style={{ marginTop: '16px' }}
          >
            Reset Catalog Search
          </button>
        </div>
      ) : (
        /* Category-Grouped Marketplace Layout */
        <div style={{ position: 'relative', zIndex: 1 }}>
          {activeCategory === 'all' && !searchQuery.trim() ? (
            /* Grouped View Mode */
            CATEGORIES.map(cat => {
              const catBiz = filteredAndSortedBusinesses.filter(b => b.category === cat.id);
              if (catBiz.length === 0) return null;
              return (
                <div key={cat.id} style={{ marginBottom: '44px' }}>
                  <h2 style={{ 
                    fontSize: '18px', 
                    fontWeight: 800, 
                    marginBottom: '20px', 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '10px', 
                    borderBottom: '2px solid rgba(226, 232, 240, 0.4)', 
                    paddingBottom: '10px' 
                  }}>
                    <span style={{
                      backgroundColor: cat.color + '15',
                      color: cat.color,
                      padding: '6px',
                      borderRadius: '8px',
                      display: 'flex'
                    }}>
                      <Sparkles size={16} />
                    </span>
                    <span style={{ color: 'var(--text-primary)' }}>{cat.name}</span>
                    <span style={{ 
                      fontSize: '11px', 
                      backgroundColor: 'rgba(226, 232, 240, 0.6)', 
                      padding: '2px 8px', 
                      borderRadius: '20px', 
                      color: 'var(--text-secondary)',
                      fontWeight: 700 
                    }}>{catBiz.length}</span>
                  </h2>
                  
                  <div style={{ 
                    display: viewMode === 'grid' ? 'grid' : 'flex', 
                    flexDirection: viewMode === 'grid' ? 'unset' : 'column',
                    gridTemplateColumns: viewMode === 'grid' ? 'repeat(auto-fill, minmax(280px, 1fr))' : 'unset',
                    gap: '24px' 
                  }}>
                    {catBiz.map(biz => renderBusinessCard(biz, cat))}
                  </div>
                </div>
              );
            })
          ) : (
            /* Search Results View Mode */
            <div style={{ marginBottom: '40px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', fontSize: '13px', color: 'var(--text-secondary)', fontWeight: 600 }}>
                <span>{filteredAndSortedBusinesses.length} storefront listings found</span>
              </div>
              <div style={{ 
                display: viewMode === 'grid' ? 'grid' : 'flex', 
                flexDirection: viewMode === 'grid' ? 'unset' : 'column',
                gridTemplateColumns: viewMode === 'grid' ? 'repeat(auto-fill, minmax(280px, 1fr))' : 'unset',
                gap: '24px' 
              }}>
                {filteredAndSortedBusinesses.map(biz => {
                  const cat = CATEGORIES.find(c => c.id === biz.category);
                  return renderBusinessCard(biz, cat);
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Businesses;
