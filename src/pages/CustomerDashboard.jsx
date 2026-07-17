import React, { useMemo, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useDb, CATEGORIES } from '../context/DbContext';
import { useAuth } from '../context/AuthContext';
import { 
  Heart, Search, Sparkles, CalendarCheck, ShoppingBag, MapPin, 
  Star, ArrowRight, User, Settings, Grid, Home, Send, Eye,
  Lock, Bell, Smartphone, RefreshCw, BookmarkCheck
} from 'lucide-react';

const CustomerDashboard = () => {
  const { businesses } = useDb();
  const { user, activeSessions } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  
  // Active Tab Sync with search param
  const activeTab = searchParams.get('tab') || 'home';
  const setActiveTab = (tabId) => {
    setSearchParams({ tab: tabId });
  };

  // State Management
  const [searchQuery, setSearchQuery] = useState('');
  const [productQuery, setProductQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem('smartconnect_wishlist');
    return saved ? JSON.parse(saved) : [];
  });
  
  // AI Chat States
  const [aiChatMsgs, setAiChatMsgs] = useState([
    { role: 'ai', text: "Hello! I am your SmartConnect Customer Assistant. Ask me to search businesses, find products, or recommend nearby stores!" }
  ]);
  const [aiInput, setAiInput] = useState('');
  const [aiTyping, setAiTyping] = useState(false);

  // Sync wishlist to local storage
  const toggleWishlist = (id) => {
    const updated = wishlist.includes(id) 
      ? wishlist.filter(item => item !== id) 
      : [...wishlist, id];
    setWishlist(updated);
    localStorage.setItem('smartconnect_wishlist', JSON.stringify(updated));
  };

  // Filtered Businesses (Search Businesses Tab)
  const filteredBusinesses = useMemo(() => {
    return businesses.filter((biz) => {
      const text = `${biz.name} ${biz.tagline} ${biz.category} ${biz.address}`.toLowerCase();
      const matchesText = text.includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || biz.category === selectedCategory;
      return matchesText && matchesCategory;
    });
  }, [businesses, searchQuery, selectedCategory]);

  // Compiled and Searched Products (Search Products Tab)
  const allProducts = useMemo(() => {
    const products = [];
    businesses.forEach((biz) => {
      if (biz.catalog) {
        biz.catalog.forEach((item) => {
          products.push({
            ...item,
            businessId: biz.id,
            businessName: biz.name,
            businessCategory: biz.category
          });
        });
      }
    });
    return products;
  }, [businesses]);

  const searchedProducts = useMemo(() => {
    if (!productQuery.trim()) return allProducts;
    return allProducts.filter((prod) => {
      const text = `${prod.name} ${prod.tags ? prod.tags.join(' ') : ''} ${prod.businessName}`.toLowerCase();
      return text.includes(productQuery.toLowerCase());
    });
  }, [allProducts, productQuery]);

  // AI Chat Handler
  const handleSendAi = async () => {
    if (!aiInput.trim()) return;
    const userMsg = { role: 'user', text: aiInput };
    setAiChatMsgs(prev => [...prev, userMsg]);
    const currentInput = aiInput;
    setAiInput('');
    setAiTyping(true);

    // Call API or Mock if API fails
    try {
      // Find a business that fits the request or default to Apollo Pharmacy
      let chosenBiz = businesses[0];
      const q = currentInput.toLowerCase();
      
      if (q.includes('coffee') || q.includes('starbucks')) {
        chosenBiz = businesses.find(b => b.id === 'starbucks') || chosenBiz;
      } else if (q.includes('medicine') || q.includes('pharmacy') || q.includes('dolo') || q.includes('paracetamol')) {
        chosenBiz = businesses.find(b => b.category === 'pharmacy') || chosenBiz;
      } else if (q.includes('car') || q.includes('garage') || q.includes('oil')) {
        chosenBiz = businesses.find(b => b.category === 'garage') || chosenBiz;
      } else if (q.includes('grocery') || q.includes('milk') || q.includes('apple')) {
        chosenBiz = businesses.find(b => b.category === 'grocery' || b.category === 'supermarket') || chosenBiz;
      }

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          businessId: chosenBiz?.id,
          message: currentInput
        })
      });

      const data = await response.json();
      const reply = data.reply || "I couldn't process that request.";
      setAiChatMsgs(prev => [...prev, { role: 'ai', text: reply }]);
    } catch (err) {
      console.error(err);
      // Fallback Customer Answers
      let replyText = "I checked all storefronts in SmartConnect. What specific category or product are you searching for?";
      const q = currentInput.toLowerCase();
      
      if (q.includes('pharmacy') || q.includes('medicine') || q.includes('cough') || q.includes('dolo')) {
        replyText = "Apollo Pharmacy has Dolo 650 (₹32) and Paracetamol 500mg (₹22) in stock. Delivery takes about 30 minutes.";
      } else if (q.includes('coffee') || q.includes('starbucks')) {
        replyText = "Starbucks is open until 11:00 PM on MG Road. Popular products: Caramel Macchiato (₹345) and Java Chip Frappuccino (₹390).";
      } else if (q.includes('grocery') || q.includes('milk') || q.includes('apple')) {
        const groc = businesses.find(b => b.category === 'grocery');
        replyText = `${groc ? groc.name : 'Our Grocery storefront'} is active! They sell Organic Whole Milk (₹65) and Fresh Apples (₹180). Delivery is active.`;
      } else if (q.includes('garage') || q.includes('repair') || q.includes('oil')) {
        replyText = "Bosch Car Service is open today. Oil changes start at ₹2,499. You can reserve diagnostic checking slots online.";
      } else if (q.includes('electronic') || q.includes('headphone') || q.includes('gadget')) {
        replyText = "Check out our Electronics Store storefront for Wireless ANC Headphones (₹4,999) and Fast Charger Hubs (₹999).";
      } else if (q.includes('nearby') || q.includes('location')) {
        replyText = "I found multiple stores near Bengaluru: Starbucks (MG Road), Apollo Pharmacy (Brigade Road), and Gold's Gym (Residency Road).";
      }

      setAiChatMsgs(prev => [...prev, { role: 'ai', text: replyText }]);
    } finally {
      setAiTyping(false);
    }
  };

  return (
    <div className="mx-auto w-full animate-fade-in" style={{ backgroundColor: '#f8fafc', minHeight: 'calc(100vh - 60px)', display: 'flex' }}>
      
      {/* Navigation Sidebar */}
      <aside style={{
        width: '260px',
        backgroundColor: '#ffffff',
        borderRight: '1px solid var(--border-primary)',
        padding: '24px 16px',
        display: 'flex',
        flexDirection: 'column',
        gap: '24px',
        flexShrink: 0
      }}>
        <div>
          <span style={{ fontSize: '11px', color: 'var(--text-tertiary)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Customer Console
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '10px' }}>
            <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'var(--color-primary-subtle)', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '13px' }}>
              {user?.email?.slice(0,2).toUpperCase()}
            </div>
            <div>
              <strong style={{ fontSize: '13.5px', color: 'var(--text-primary)', display: 'block' }}>{user?.name || 'Customer Account'}</strong>
              <span style={{ fontSize: '11.5px', color: 'var(--text-tertiary)' }}>{user?.email}</span>
            </div>
          </div>
        </div>

        {/* Sidebar Tabs */}
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {[
            { id: 'home', name: 'Home Feed', icon: <Home size={16} /> },
            { id: 'search-businesses', name: 'Search Businesses', icon: <Grid size={16} /> },
            { id: 'search-products', name: 'Search Products', icon: <Search size={16} /> },
            { id: 'categories', name: 'Categories', icon: <Grid size={16} /> },
            { id: 'nearby-businesses', name: 'Nearby Businesses', icon: <MapPin size={16} /> },
            { id: 'ai-assistant', name: 'Customer AI Assistant', icon: <Sparkles size={16} /> },
            { id: 'favorites', name: 'Saved/Favorites', icon: <Heart size={16} /> },
            { id: 'profile', name: 'My Profile', icon: <User size={16} /> },
            { id: 'settings', name: 'Settings', icon: <Settings size={16} /> }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                border: 'none',
                backgroundColor: activeTab === tab.id ? 'var(--color-primary-subtle)' : 'transparent',
                color: activeTab === tab.id ? 'var(--color-primary)' : 'var(--text-secondary)',
                fontWeight: activeTab === tab.id ? 700 : 550,
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '10px 14px',
                borderRadius: '8px',
                cursor: 'pointer',
                textAlign: 'left',
                fontSize: '13.5px',
                transition: 'all 0.15s ease'
              }}
            >
              {tab.icon}
              <span>{tab.name}</span>
            </button>
          ))}
        </nav>

        {/* Support Card */}
        <div style={{ marginTop: 'auto', padding: '16px', backgroundColor: 'var(--bg-primary)', borderRadius: '12px', border: '1px solid var(--border-light)' }}>
          <div style={{ display: 'flex', gap: '6px', alignItems: 'center', fontWeight: 600, fontSize: '12.5px' }}>
            <Lock size={13} style={{ color: 'var(--color-success)' }} />
            <span>Secure Connection</span>
          </div>
          <p style={{ fontSize: '11px', color: 'var(--text-tertiary)', marginTop: '4px', lineHeight: 1.4 }}>
            Customer session encrypted. Private exploration mode active.
          </p>
        </div>
      </aside>

      {/* Main Content Area */}
      <main style={{ flex: 1, padding: '36px 40px', overflowY: 'auto' }}>
        
        {/* TAB 1: HOME FEED */}
        {activeTab === 'home' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }} className="animate-fade-in">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'stretch' }} className="grid-2">
              <div className="card" style={{ padding: '28px', background: 'linear-gradient(135deg, rgba(255,107,0,0.06) 0%, rgba(255,255,255,0.95) 100%)', flex: 1 }}>
                <span className="badge badge-primary" style={{ fontSize: '11px', padding: '4px 8px' }}>SmartDiscovery</span>
                <h1 style={{ fontSize: '32px', fontWeight: 900, marginTop: '12px', lineHeight: 1.1, letterSpacing: '-0.02em' }}>
                  Explore premium storefronts near you.
                </h1>
                <p style={{ color: 'var(--text-secondary)', marginTop: '12px', fontSize: '14.5px', lineHeight: 1.5 }}>
                  Discover active restaurants, 24/7 pharmacies, vehicle repair shops, electronic catalog details, and booking schedulers. Search or talk to our tailored AI agent for instant help.
                </p>

                <div style={{ marginTop: '24px', display: 'flex', gap: '10px' }}>
                  <button onClick={() => setActiveTab('search-businesses')} className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Search size={15} /> Search Stores
                  </button>
                  <button onClick={() => setActiveTab('ai-assistant')} className="btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-primary)' }}>
                    <Sparkles size={15} /> Chat with AI
                  </button>
                </div>
              </div>

              {/* Quick links card */}
              <div className="card" style={{ padding: '24px', width: '320px', flexShrink: 0 }}>
                <h3 style={{ fontSize: '15px', fontWeight: 800, marginBottom: '16px' }}>Quick Actions</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <button onClick={() => setActiveTab('search-products')} className="card" style={{ padding: '12px 16px', display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer', textAlign: 'left', border: '1px solid var(--border-light)', backgroundColor: '#ffffff' }}>
                    <ShoppingBag size={16} style={{ color: 'var(--color-primary)' }} />
                    <div>
                      <strong style={{ fontSize: '13px', display: 'block' }}>Search Products</strong>
                      <span style={{ fontSize: '11px', color: 'var(--text-tertiary)' }}>Query items across stores</span>
                    </div>
                  </button>
                  <button onClick={() => setActiveTab('categories')} className="card" style={{ padding: '12px 16px', display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer', textAlign: 'left', border: '1px solid var(--border-light)', backgroundColor: '#ffffff' }}>
                    <Grid size={16} style={{ color: 'var(--color-primary)' }} />
                    <div>
                      <strong style={{ fontSize: '13px', display: 'block' }}>Categories</strong>
                      <span style={{ fontSize: '11px', color: 'var(--text-tertiary)' }}>Browse stores by domain</span>
                    </div>
                  </button>
                  <button onClick={() => setActiveTab('favorites')} className="card" style={{ padding: '12px 16px', display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer', textAlign: 'left', border: '1px solid var(--border-light)', backgroundColor: '#ffffff' }}>
                    <Heart size={16} style={{ color: '#ef4444' }} />
                    <div>
                      <strong style={{ fontSize: '13px', display: 'block' }}>Saved Shops</strong>
                      <span style={{ fontSize: '11px', color: 'var(--text-tertiary)' }}>{wishlist.length} saved bookmarks</span>
                    </div>
                  </button>
                </div>
              </div>
            </div>

            {/* Featured Section */}
            <div>
              <h2 className="section-title">Trending Shops</h2>
              <p className="section-subtitle">Highest-rated local storefronts currently active.</p>
              <div className="grid-3" style={{ gap: '20px', marginTop: '16px' }}>
                {businesses.slice(0, 3).map((biz) => (
                  <div key={biz.id} className="card" style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', alignItems: 'flex-start' }}>
                      <div>
                        <h3 style={{ fontSize: '15px', fontWeight: 800 }}>{biz.name}</h3>
                        <span style={{ fontSize: '11px', color: 'var(--text-tertiary)', textTransform: 'capitalize' }}>{biz.category}</span>
                      </div>
                      <button onClick={() => toggleWishlist(biz.id)} style={{ border: 'none', background: 'transparent', cursor: 'pointer' }}>
                        <Heart size={15} color={wishlist.includes(biz.id) ? '#ef4444' : '#94a3b8'} fill={wishlist.includes(biz.id) ? '#ef4444' : 'none'} />
                      </button>
                    </div>
                    <p style={{ fontSize: '12.5px', color: 'var(--text-secondary)', minHeight: '36px', lineHeight: 1.4 }}>{biz.tagline}</p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: 'var(--text-tertiary)' }}>
                      <MapPin size={12} /> {biz.address}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: 'var(--text-tertiary)' }}>
                      <Star size={12} fill="#eab308" color="#eab308" /> {biz.rating || 5.0} • {biz.reviews || 0} reviews
                    </div>
                    <Link to={`/businesses/${biz.id}`} className="btn-primary" style={{ marginTop: '4px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '8px' }}>
                      Visit Store <ArrowRight size={14} />
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: SEARCH BUSINESSES */}
        {activeTab === 'search-businesses' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }} className="animate-fade-in">
            <div>
              <h2 className="section-title">Search Businesses</h2>
              <p className="section-subtitle">Find registered stores, services, and local agencies.</p>
            </div>

            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <div style={{ position: 'relative', flex: 1 }}>
                <Search size={16} style={{ position: 'absolute', left: '12px', top: '13px', color: 'var(--text-tertiary)' }} />
                <input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Enter business name, keyword or address..."
                  className="input-field"
                  style={{ paddingLeft: '38px', height: '42px' }}
                />
              </div>
              <select 
                value={selectedCategory} 
                onChange={(e) => setSelectedCategory(e.target.value)} 
                className="input-field"
                style={{ width: '200px', height: '42px', cursor: 'pointer' }}
              >
                <option value="all">All Categories</option>
                {CATEGORIES.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
            </div>

            {filteredBusinesses.length === 0 ? (
              <div className="card" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-tertiary)' }}>
                No businesses found matching your criteria. Try adjusting filters or searches.
              </div>
            ) : (
              <div className="grid-3" style={{ gap: '20px' }}>
                {filteredBusinesses.map((biz) => (
                  <div key={biz.id} className="card" style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', alignItems: 'flex-start' }}>
                      <div>
                        <h3 style={{ fontSize: '15px', fontWeight: 800 }}>{biz.name}</h3>
                        <span style={{ fontSize: '11px', color: 'var(--text-tertiary)', textTransform: 'capitalize' }}>{biz.category}</span>
                      </div>
                      <button onClick={() => toggleWishlist(biz.id)} style={{ border: 'none', background: 'transparent', cursor: 'pointer' }}>
                        <Heart size={15} color={wishlist.includes(biz.id) ? '#ef4444' : '#94a3b8'} fill={wishlist.includes(biz.id) ? '#ef4444' : 'none'} />
                      </button>
                    </div>
                    <p style={{ fontSize: '12.5px', color: 'var(--text-secondary)', minHeight: '36px', lineHeight: 1.4 }}>{biz.tagline}</p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: 'var(--text-tertiary)' }}>
                      <MapPin size={12} /> {biz.address}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: 'var(--text-tertiary)' }}>
                      <Star size={12} fill="#eab308" color="#eab308" /> {biz.rating || 5.0} • {biz.reviews || 0} reviews
                    </div>
                    <Link to={`/businesses/${biz.id}`} className="btn-primary" style={{ marginTop: '4px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '8px' }}>
                      Visit Store <ArrowRight size={14} />
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 3: SEARCH PRODUCTS */}
        {activeTab === 'search-products' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }} className="animate-fade-in">
            <div>
              <h2 className="section-title">Search Products</h2>
              <p className="section-subtitle">Search across the menus, medicine stocks, and gadget catalogs of all storefronts.</p>
            </div>

            <div style={{ position: 'relative' }}>
              <Search size={16} style={{ position: 'absolute', left: '12px', top: '13px', color: 'var(--text-tertiary)' }} />
              <input
                value={productQuery}
                onChange={(e) => setProductQuery(e.target.value)}
                placeholder="Search products (e.g. Paracetamol, Macchiato, Milk, Headphones, Oil)..."
                className="input-field"
                style={{ paddingLeft: '38px', height: '42px' }}
              />
            </div>

            {searchedProducts.length === 0 ? (
              <div className="card" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-tertiary)' }}>
                No products found matching your search term.
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {searchedProducts.map((prod, idx) => (
                  <div key={idx} className="card" style={{ padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: '1px solid var(--border-light)' }}>
                    <div>
                      <strong style={{ fontSize: '15px', color: 'var(--text-primary)' }}>{prod.name}</strong>
                      <span style={{ fontSize: '12px', color: 'var(--text-tertiary)', marginLeft: '8px' }}>({prod.unit})</span>
                      <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginTop: '6px' }}>
                        <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Sold by: <strong>{prod.businessName}</strong></span>
                        <span className="badge badge-primary" style={{ fontSize: '10px', textTransform: 'capitalize' }}>{prod.businessCategory}</span>
                      </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <span style={{ fontSize: '16px', fontWeight: 800, color: 'var(--text-primary)', display: 'block' }}>₹{prod.price}</span>
                      <Link to={`/businesses/${prod.businessId}`} className="btn-secondary" style={{ display: 'inline-flex', padding: '6px 12px', fontSize: '11px', marginTop: '6px' }}>
                        View Store
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 4: CATEGORIES */}
        {activeTab === 'categories' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }} className="animate-fade-in">
            <div>
              <h2 className="section-title">Explore Categories</h2>
              <p className="section-subtitle">Filter local businesses by their industry specialization.</p>
            </div>

            <div className="grid-3" style={{ gap: '20px' }}>
              {CATEGORIES.map((cat) => {
                const count = businesses.filter(b => b.category === cat.id).length;
                return (
                  <button
                    key={cat.id}
                    onClick={() => { setSelectedCategory(cat.id); setActiveTab('search-businesses'); }}
                    className="card"
                    style={{ padding: '24px', textAlign: 'left', cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: '8px', border: '1px solid var(--border-light)', backgroundColor: '#ffffff', transition: 'transform 0.2s ease' }}
                    onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                    onMouseLeave={(e) => e.currentTarget.style.transform = 'none'}
                  >
                    <div style={{ width: '40px', height: '40px', backgroundColor: `${cat.color}15`, color: cat.color, borderRadius: '10px', display: 'flex', alignItems: 'center', justifySelf: 'center', justifyContent: 'center', marginBottom: '8px' }}>
                      <Grid size={20} />
                    </div>
                    <h3 style={{ fontSize: '16px', fontWeight: 800, color: 'var(--text-primary)' }}>{cat.name}</h3>
                    <p style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: 1.4 }}>{cat.tagline}</p>
                    <span style={{ fontSize: '11px', fontWeight: 600, color: 'var(--color-primary)', marginTop: '8px' }}>{count} Active Store{count !== 1 ? 's' : ''} →</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 5: NEARBY BUSINESSES */}
        {activeTab === 'nearby-businesses' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }} className="animate-fade-in">
            <div>
              <h2 className="section-title">Nearby Businesses</h2>
              <p className="section-subtitle">Stores currently servicing your location in Bengaluru, Karnataka.</p>
            </div>

            <div className="grid" style={{ gridTemplateColumns: '1fr 1.5fr', gap: '24px' }}>
              {/* List */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {businesses.map((biz) => (
                  <div key={biz.id} className="card" style={{ padding: '16px', border: '1px solid var(--border-light)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <h4 style={{ fontSize: '14.5px', fontWeight: 800 }}>{biz.name}</h4>
                      <span className="badge badge-success" style={{ fontSize: '10px' }}>0.4 km</span>
                    </div>
                    <span style={{ fontSize: '11.5px', color: 'var(--text-tertiary)', display: 'block', marginTop: '2px', textTransform: 'capitalize' }}>{biz.category}</span>
                    <span style={{ fontSize: '12px', color: 'var(--text-secondary)', display: 'block', marginTop: '6px' }}><MapPin size={12} style={{ display: 'inline', marginRight: '4px' }}/> {biz.address}</span>
                    <Link to={`/businesses/${biz.id}`} style={{ fontSize: '12px', fontWeight: 600, color: 'var(--color-primary)', display: 'block', marginTop: '10px', textDecoration: 'none' }}>Visit storefront →</Link>
                  </div>
                ))}
              </div>

              {/* Mock Map */}
              <div className="card" style={{ height: '400px', position: 'relative', overflow: 'hidden', border: '1px solid var(--border-primary)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: '#e2e8f0' }}>
                {/* SVG mock map drawing */}
                <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0, opacity: 0.8 }}>
                  <line x1="0" y1="100" x2="600" y2="100" stroke="#cbd5e1" strokeWidth="6" />
                  <line x1="0" y1="250" x2="600" y2="250" stroke="#cbd5e1" strokeWidth="8" />
                  <line x1="200" y1="0" x2="200" y2="400" stroke="#cbd5e1" strokeWidth="6" />
                  <circle cx="200" cy="100" r="14" fill="var(--color-primary)" fillOpacity="0.2" />
                  <circle cx="200" cy="100" r="6" fill="var(--color-primary)" />
                  <text x="210" y="105" fill="var(--text-primary)" fontSize="11" fontWeight="700">You (Brigade Road)</text>
                  
                  {/* Shop Pins */}
                  <circle cx="120" cy="80" r="6" fill="#ef4444" />
                  <text x="130" y="84" fill="#334155" fontSize="10" fontWeight="600">Apollo Pharmacy</text>

                  <circle cx="340" cy="220" r="6" fill="#3b82f6" />
                  <text x="350" y="224" fill="#334155" fontSize="10" fontWeight="600">Starbucks Coffee</text>

                  <circle cx="240" cy="310" r="6" fill="#10b981" />
                  <text x="250" y="314" fill="#334155" fontSize="10" fontWeight="600">Gold's Gym</text>
                </svg>
                <div style={{ position: 'absolute', bottom: '16px', left: '16px', right: '16px', backgroundColor: 'rgba(255,255,255,0.95)', padding: '12px', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', fontSize: '12px' }}>
                  <strong>Map View: Bengaluru Center</strong>
                  <span style={{ display: 'block', color: 'var(--text-tertiary)', marginTop: '2px' }}>3 businesses found near your active GPS coordinates.</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 6: CUSTOMER AI ASSISTANT */}
        {activeTab === 'ai-assistant' && (
          <div style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 140px)', gap: '16px' }} className="animate-fade-in">
            <div>
              <h2 className="section-title">Customer AI Assistant</h2>
              <p className="section-subtitle">Search businesses, find products, and request nearby recommendations.</p>
            </div>

            <div className="card" style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', height: '100%', border: '1px solid var(--border-light)' }}>
              
              {/* Message History */}
              <div style={{ flex: 1, padding: '24px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {aiChatMsgs.map((msg, i) => (
                  <div 
                    key={i} 
                    style={{ 
                      alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
                      backgroundColor: msg.role === 'user' ? 'var(--color-primary)' : '#ffffff',
                      color: msg.role === 'user' ? '#ffffff' : 'var(--text-primary)',
                      border: msg.role === 'user' ? 'none' : '1px solid var(--border-primary)',
                      padding: '12px 18px',
                      borderRadius: msg.role === 'user' ? '18px 18px 2px 18px' : '18px 18px 18px 2px',
                      maxWidth: '70%',
                      fontSize: '13.5px',
                      lineHeight: 1.5,
                      whiteSpace: 'pre-wrap',
                      boxShadow: '0 1px 3px rgba(0,0,0,0.02)'
                    }}
                  >
                    {msg.text}
                  </div>
                ))}
                {aiTyping && (
                  <div style={{ alignSelf: 'flex-start', backgroundColor: '#ffffff', border: '1px solid var(--border-primary)', padding: '12px 18px', borderRadius: '14px', fontSize: '13px', color: 'var(--text-tertiary)', display: 'flex', gap: '4px', alignItems: 'center' }}>
                    <div className="loading-spinner" style={{ width: '12px', height: '12px', borderRadius: '50%', border: '2px solid var(--color-primary)', borderTopColor: 'transparent', animation: 'spin 0.6s linear infinite' }}></div>
                    <span>AI Coordinator is typing...</span>
                  </div>
                )}
              </div>

              {/* Suggestions shortcuts */}
              {aiChatMsgs.length === 1 && (
                <div style={{ padding: '0 24px 16px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {[
                    "Do you have Paracetamol in stock?",
                    "Where can I buy whole milk?",
                    "Recommend a restaurant near me",
                    "Is Starbucks open today?"
                  ].map((sug, i) => (
                    <button 
                      key={i} 
                      onClick={() => { setAiInput(sug); }} 
                      className="btn-secondary" 
                      style={{ fontSize: '11.5px', borderRadius: '20px', padding: '6px 14px', border: '1px solid var(--border-primary)' }}
                    >
                      {sug}
                    </button>
                  ))}
                </div>
              )}

              {/* Input Row */}
              <div style={{ padding: '16px 24px', borderTop: '1px solid var(--border-light)', display: 'flex', gap: '10px' }}>
                <input
                  value={aiInput}
                  onChange={(e) => setAiInput(e.target.value)}
                  placeholder="Ask the coordinator about products, timings, locations or recommendations..."
                  className="input-field"
                  style={{ flex: 1, height: '44px' }}
                  onKeyDown={(e) => { if (e.key === 'Enter') handleSendAi(); }}
                />
                <button 
                  onClick={handleSendAi}
                  className="btn-primary" 
                  style={{ height: '44px', padding: '0 20px', display: 'flex', alignItems: 'center', gap: '6px' }}
                  disabled={!aiInput.trim() || aiTyping}
                >
                  <span>Send</span>
                  <Send size={14} />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 7: SAVED/FAVORITES */}
        {activeTab === 'favorites' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }} className="animate-fade-in">
            <div>
              <h2 className="section-title">Saved Stores</h2>
              <p className="section-subtitle">Bookmarks of your favorite local shops.</p>
            </div>

            {wishlist.length === 0 ? (
              <div className="card" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-tertiary)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
                <Heart size={32} style={{ color: '#ef4444', opacity: 0.3 }} />
                <span>You haven't saved any stores yet. Explore shops and click the heart icon to save.</span>
              </div>
            ) : (
              <div className="grid-3" style={{ gap: '20px' }}>
                {businesses.filter(b => wishlist.includes(b.id)).map((biz) => (
                  <div key={biz.id} className="card" style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', alignItems: 'flex-start' }}>
                      <div>
                        <h3 style={{ fontSize: '15px', fontWeight: 800 }}>{biz.name}</h3>
                        <span style={{ fontSize: '11px', color: 'var(--text-tertiary)', textTransform: 'capitalize' }}>{biz.category}</span>
                      </div>
                      <button onClick={() => toggleWishlist(biz.id)} style={{ border: 'none', background: 'transparent', cursor: 'pointer' }}>
                        <Heart size={15} color="#ef4444" fill="#ef4444" />
                      </button>
                    </div>
                    <p style={{ fontSize: '12.5px', color: 'var(--text-secondary)', minHeight: '36px', lineHeight: 1.4 }}>{biz.tagline}</p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: 'var(--text-tertiary)' }}>
                      <MapPin size={12} /> {biz.address}
                    </div>
                    <Link to={`/businesses/${biz.id}`} className="btn-primary" style={{ marginTop: '4px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '8px' }}>
                      Visit Store <ArrowRight size={14} />
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 8: PROFILE */}
        {activeTab === 'profile' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }} className="animate-fade-in">
            <div>
              <h2 className="section-title">My Account</h2>
              <p className="section-subtitle">Manage customer profile credentials and review security details.</p>
            </div>

            <div className="grid-2" style={{ gap: '28px' }}>
              {/* Profile details */}
              <div className="card flex-col" style={{ gap: '18px', padding: '24px' }}>
                <h3 style={{ fontSize: '15px', fontWeight: 700, borderBottom: '1px solid var(--border-light)', paddingBottom: '8px' }}>Profile Details</h3>
                <div className="form-group">
                  <label className="input-label">User Reference ID</label>
                  <input type="text" readOnly value={user?.id || ''} className="input-field" style={{ backgroundColor: '#f1f5f9', cursor: 'not-allowed' }} />
                </div>
                <div className="form-group">
                  <label className="input-label">Full Name</label>
                  <input type="text" readOnly value={user?.name || ''} className="input-field" style={{ backgroundColor: '#f1f5f9', cursor: 'not-allowed' }} />
                </div>
                <div className="form-group">
                  <label className="input-label">Email Address</label>
                  <input type="text" readOnly value={user?.email || ''} className="input-field" style={{ backgroundColor: '#f1f5f9', cursor: 'not-allowed' }} />
                </div>
                <div className="form-group">
                  <label className="input-label">Account Role</label>
                  <input type="text" readOnly value={user?.role || 'customer'} className="input-field" style={{ backgroundColor: '#f1f5f9', cursor: 'not-allowed', textTransform: 'capitalize' }} />
                </div>
              </div>

              {/* Active Sessions */}
              <div className="card flex-col" style={{ gap: '18px', padding: '24px' }}>
                <h3 style={{ fontSize: '15px', fontWeight: 700, borderBottom: '1px solid var(--border-light)', paddingBottom: '8px' }}>Active Security Sessions</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {activeSessions.map((sess) => (
                    <div key={sess.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 16px', backgroundColor: '#f8fafc', borderRadius: '8px', border: '1px solid var(--border-light)' }}>
                      <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                        <Smartphone size={18} style={{ color: 'var(--text-secondary)' }} />
                        <div>
                          <strong style={{ fontSize: '13px', color: 'var(--text-primary)' }}>{sess.device}</strong>
                          <span style={{ display: 'block', fontSize: '11px', color: 'var(--text-tertiary)', marginTop: '2px' }}>{sess.location}</span>
                        </div>
                      </div>
                      <span className={sess.active ? "badge badge-success" : "badge badge-secondary"} style={{ fontSize: '10px' }}>
                        {sess.active ? 'Active Now' : 'Idle'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 9: SETTINGS */}
        {activeTab === 'settings' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }} className="animate-fade-in">
            <div>
              <h2 className="section-title">Settings</h2>
              <p className="section-subtitle">Manage preferences and customer application overrides.</p>
            </div>

            <div className="card flex-col" style={{ gap: '20px', padding: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-light)', paddingBottom: '14px' }}>
                <div>
                  <strong style={{ fontSize: '14px', display: 'block' }}>Email Notifications</strong>
                  <span style={{ fontSize: '11.5px', color: 'var(--text-tertiary)' }}>Receive order updates and booking slots.</span>
                </div>
                <input type="checkbox" defaultChecked style={{ width: '36px', height: '18px', cursor: 'pointer' }} />
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-light)', paddingBottom: '14px' }}>
                <div>
                  <strong style={{ fontSize: '14px', display: 'block' }}>Instant AI Recommendations</strong>
                  <span style={{ fontSize: '11.5px', color: 'var(--text-tertiary)' }}>Allow the AI agent to query products automatically.</span>
                </div>
                <input type="checkbox" defaultChecked style={{ width: '36px', height: '18px', cursor: 'pointer' }} />
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '10px' }}>
                <div>
                  <strong style={{ fontSize: '14px', display: 'block' }}>Language preference</strong>
                  <span style={{ fontSize: '11.5px', color: 'var(--text-tertiary)' }}>Language used across storefronts.</span>
                </div>
                <select className="input-field" style={{ width: '120px', height: '36px' }}>
                  <option>English</option>
                  <option>Kannada</option>
                  <option>Hindi</option>
                </select>
              </div>
            </div>
          </div>
        )}

      </main>

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default CustomerDashboard;
