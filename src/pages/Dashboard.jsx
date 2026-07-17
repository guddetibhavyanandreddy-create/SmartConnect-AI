import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useDb } from '../context/DbContext';
import { 
  Sparkles, ShieldCheck, Utensils, Pill, HeartPulse, Wrench, 
  Scissors, Dumbbell, Shield, User, ArrowRight, Check, Send, 
  Calendar, TrendingUp, Users, ShoppingBag, Trash2, Plus, 
  Building, Save, Cake, Settings, MessageSquare, BarChart3, 
  ChevronRight, Star, MapPin, Clock, Laptop, ShoppingCart, Tag, Laptop2, Grid
} from 'lucide-react';

const CATEGORY_ICONS = {
  restaurant: <Utensils size={15} />,
  pharmacy: <Pill size={15} />,
  garage: <Wrench size={15} />,
  grocery: <ShoppingCart size={15} />,
  supermarket: <ShoppingCart size={15} />,
  electronics: <Laptop size={15} />
};

const Dashboard = () => {
  const { user } = useAuth();
  const { businesses, updateBusiness } = useDb();
  const [searchParams, setSearchParams] = useSearchParams();

  // Find business owned by this logged-in account
  const myBusiness = useMemo(() => {
    return businesses.find(b => b.id === user?.id || b.email.toLowerCase() === user?.email?.toLowerCase()) || {
      id: 'demo-shop',
      name: 'My Storefront',
      category: 'restaurant',
      tagline: 'Standard storefront operations',
      catalog: [],
      faqs: [],
      slots: [],
      workingHours: []
    };
  }, [businesses, user]);

  const activeCategory = myBusiness?.category || 'restaurant';

  // State Management for Forms
  const [bizName, setBizName] = useState('');
  const [bizCategory, setBizCategory] = useState('restaurant');
  const [bizTagline, setBizTagline] = useState('');
  const [bizLogo, setBizLogo] = useState('');
  const [bizBanner, setBizBanner] = useState('');
  const [bizPhone, setBizPhone] = useState('');
  const [bizAddress, setBizAddress] = useState('');
  const [bizHours, setBizHours] = useState([]);
  const [bizSocials, setBizSocials] = useState({ instagram: '', facebook: '', whatsapp: '' });
  const [bizCatalog, setBizCatalog] = useState([]);
  const [bizFaqs, setBizFaqs] = useState([]);
  const [bizSlots, setBizSlots] = useState([]);
  const [bizDelivery, setBizDelivery] = useState(false);
  const [bizReservations, setBizReservations] = useState(false);

  // Form Adding Items States
  const [newCatalogItem, setNewCatalogItem] = useState({
    name: '',
    price: '',
    imageUrl: '',
    // Restaurant
    dishCategory: 'Main Course',
    servingSize: 'Plate',
    description: '',
    vegNonVeg: 'veg',
    spiceLevel: 'Medium',
    preparationTime: 15,
    availability: 'Available',
    // Pharmacy
    dosageForm: 'Tablet',
    stockCount: 100,
    composition: '',
    rxRequired: 'No',
    // Grocery
    packSize: '500g',
    expirationDate: '',
    isOrganic: false,
    // Garage
    duration: '30 mins',
    serviceType: 'Maintenance',
    requiredParts: '',
    // Electronics
    warrantyPeriod: '1 Year',
    modelNumber: '',
    brand: ''
  });
  
  const [editingItemId, setEditingItemId] = useState(null);
  const [editingItemData, setEditingItemData] = useState(null);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Sync profile edits with state
  useEffect(() => {
    if (myBusiness) {
      setBizName(myBusiness.name || '');
      setBizCategory(myBusiness.category || 'restaurant');
      setBizTagline(myBusiness.tagline || '');
      setBizLogo(myBusiness.logo || '');
      setBizBanner(myBusiness.images?.[0] || '');
      setBizPhone(myBusiness.phone || '');
      setBizAddress(myBusiness.address || '');
      setBizHours(myBusiness.workingHours || []);
      setBizSocials(myBusiness.socials || { instagram: '', facebook: '', whatsapp: '' });
      setBizCatalog(myBusiness.catalog || []);
      setBizFaqs(myBusiness.faqs || []);
      setBizSlots(myBusiness.slots || []);
      setBizDelivery(!!myBusiness.deliveryAvailable);
      setBizReservations(!!myBusiness.reservationsOpen);
    }
  }, [myBusiness]);

  // AI Chat States
  const [aiChatMsgs, setAiChatMsgs] = useState([
    { role: 'ai', text: `Welcome to the Business AI assistant console for ${myBusiness?.name || 'your store'}. Ask me for inventory insights, sales analytics, product suggestions, business reports, or customer insights.` }
  ]);
  const [aiInput, setAiInput] = useState('');
  const [aiTyping, setAiTyping] = useState(false);

  // Restaurant Table Management State
  const [restaurantTables, setRestaurantTables] = useState([
    { id: '1', number: '1', capacity: 2, status: 'Available' },
    { id: '2', number: '2', capacity: 4, status: 'Occupied' },
    { id: '3', number: '3', capacity: 4, status: 'Reserved' },
    { id: '4', number: '4', capacity: 6, status: 'Available' }
  ]);
  const [newTableNum, setNewTableNum] = useState('');
  const [newTableCap, setNewTableCap] = useState(4);

  // Pharmacy Prescription Queue
  const [prescriptions, setPrescriptions] = useState([
    { id: 'rx-918', customerName: 'Arjun Sen', date: 'Today', status: 'Pending Verification', items: 'Amoxicillin 250mg x2, Paracetamol 500mg x1', docName: 'Dr. Sen' },
    { id: 'rx-850', customerName: 'Pooja Hegde', date: 'Yesterday', status: 'Approved & Dispatched', items: 'Cetirizine strip x1', docName: 'Dr. Nair' }
  ]);

  // Garage Mechanics list
  const [mechanics, setMechanics] = useState([
    { id: 'm-1', name: 'Ramesh Kumar', skill: 'Transmission & Engine', status: 'Working' },
    { id: 'm-2', name: 'Suresh Raina', skill: 'Brakes & Suspension', status: 'Idle' },
    { id: 'm-3', name: 'Anil Kumble', skill: 'Diagnostics & Electricals', status: 'Idle' }
  ]);
  const [newMechName, setNewMechName] = useState('');
  const [newMechSkill, setNewMechSkill] = useState('Engine Repairs');

  // Grocery Offers list
  const [groceryOffers, setGroceryOffers] = useState([
    { id: 'o-1', title: '15% Off Organic Apple Gala', status: 'Active', clicks: 142 },
    { id: 'o-2', title: 'Buy 1 Whole Grain Bread Get 1 Free', status: 'Active', clicks: 88 }
  ]);
  const [newOfferTitle, setNewOfferTitle] = useState('');

  // Electronics Repairs list
  const [electronicsRepairs, setElectronicsRepairs] = useState([
    { id: 'rep-1', customer: 'Deepika P.', device: 'iPhone 14 Pro Screen Replacement', status: 'Parts Awaiting', cost: 7999 },
    { id: 'rep-2', customer: 'Karan Johar', device: 'Wireless Headphones Audio Check', status: 'Diagnosed', cost: 1200 }
  ]);
  const [newRepairCust, setNewRepairCust] = useState('');
  const [newRepairDev, setNewRepairDev] = useState('');
  const [newRepairCost, setNewRepairCost] = useState('');

  // Category specific sidebar tabs configuration
  const getSidebarTabs = () => {
    const tabs = [
      { id: 'dashboard', name: 'Dashboard Overview', icon: <BarChart3 size={15} /> },
      { id: 'store', name: 'My Store / Profile', icon: <Settings size={15} /> }
    ];

    if (activeCategory === 'restaurant') {
      tabs.push(
        { id: 'products', name: 'Menu Editor', icon: <Utensils size={15} /> },
        { id: 'orders', name: 'Orders Registry', icon: <ShoppingBag size={15} /> },
        { id: 'tables', name: 'Tables Setup', icon: <Grid size={15} /> },
        { id: 'bookings', name: 'Reservations', icon: <Calendar size={15} /> }
      );
    } else if (activeCategory === 'pharmacy') {
      tabs.push(
        { id: 'products', name: 'Medicines Catalog', icon: <Pill size={15} /> },
        { id: 'stock', name: 'Stock Inventory', icon: <BarChart3 size={15} /> },
        { id: 'orders', name: 'Prescription Queue', icon: <ShoppingBag size={15} /> }
      );
    } else if (activeCategory === 'garage') {
      tabs.push(
        { id: 'products', name: 'Services List', icon: <Wrench size={15} /> },
        { id: 'stock', name: 'Mechanics Crew', icon: <Users size={15} /> },
        { id: 'orders', name: 'Repair Bookings', icon: <Calendar size={15} /> }
      );
    } else if (activeCategory === 'grocery' || activeCategory === 'supermarket') {
      tabs.push(
        { id: 'products', name: 'Products Catalog', icon: <ShoppingCart size={15} /> },
        { id: 'stock', name: 'Stock Inventory', icon: <BarChart3 size={15} /> },
        { id: 'orders', name: 'Store Offers', icon: <Tag size={15} /> }
      );
    } else if (activeCategory === 'electronics') {
      tabs.push(
        { id: 'products', name: 'Gadgets Catalog', icon: <Laptop size={15} /> },
        { id: 'stock', name: 'Warranty Checker', icon: <Shield size={15} /> },
        { id: 'orders', name: 'Repairs Registry', icon: <Wrench size={15} /> }
      );
    } else {
      // Fallback for salon, gym, clinic, bakery, etc.
      tabs.push(
        { id: 'products', name: 'My Products', icon: <ShoppingBag size={15} /> },
        { id: 'stock', name: 'Inventory Logs', icon: <BarChart3 size={15} /> },
        { id: 'orders', name: 'Orders Queue', icon: <ShoppingBag size={15} /> }
      );
    }

    tabs.push(
      { id: 'customers', name: 'Customers Contacts', icon: <Users size={15} /> },
      { id: 'analytics', name: 'Console Analytics', icon: <TrendingUp size={15} /> },
      { id: 'reviews', name: 'Ratings & Reviews', icon: <Star size={15} /> },
      { id: 'ai-assistant', name: 'Business AI assistant', icon: <Sparkles size={15} /> }
    );

    return tabs;
  };

  const tabs = getSidebarTabs();
  const activeTab = searchParams.get('tab') || 'dashboard';
  const setActiveTab = (tabId) => {
    setSearchParams({ tab: tabId });
  };

  // Actions
  const handleSaveStorefront = (e) => {
    e.preventDefault();
    updateBusiness(myBusiness.id, {
      name: bizName,
      category: bizCategory,
      tagline: bizTagline,
      logo: bizLogo,
      images: [bizBanner],
      phone: bizPhone,
      address: bizAddress,
      workingHours: bizHours,
      socials: bizSocials,
      catalog: bizCatalog,
      faqs: bizFaqs,
      slots: bizSlots,
      deliveryAvailable: bizDelivery,
      reservationsOpen: bizReservations
    });
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2000);
  };

  const handleStartEdit = (item) => {
    setEditingItemId(item.id);
    setEditingItemData({ ...item });
  };

  // AI assistant handler
  const handleSendAi = () => {
    if (!aiInput.trim()) return;
    const userMsg = { role: 'user', text: aiInput };
    setAiChatMsgs(prev => [...prev, userMsg]);
    const query = aiInput.toLowerCase();
    setAiInput('');
    setAiTyping(true);

    setTimeout(() => {
      let replyText = "I have scanned your business catalog parameters. How would you like to model this dashboard report?";
      
      if (query.includes('inventory') || query.includes('stock')) {
        const total = bizCatalog.length;
        const lowStockCount = bizCatalog.filter(c => c.stock < 100).length;
        replyText = `Inventory Insights:\n- Total catalog listings: ${total} items\n- Low stock alert items: ${lowStockCount} (Dolo 650, Organic Whole Milk)\n- Recommendation: Replenish stocks immediately for peak weekend hours.`;
      } else if (query.includes('sales') || query.includes('report') || query.includes('revenue') || query.includes('analytics')) {
        replyText = `Sales & Revenue Report:\n- Weekly gross turnover: ₹1,42,500.00\n- High performing hours: 6:00 PM - 9:00 PM\n- Highest margin catalog item: Caramel Macchiato / Specialist Consult\n- Estimated conversion lift from AI: +18.4%`;
      } else if (query.includes('suggestion') || query.includes('product')) {
        replyText = `AI Product Suggestions:\n- Based on nearby search trends, consumers are looking for premium vegan milk (for Coffee shops) / diabetic wellness packs (for Pharmacies).\n- I suggest adding organic or premium accessories to increase basket value by ₹250 per transaction.`;
      } else if (query.includes('customer')) {
        replyText = `Customer Behavior Insights:\n- Top customer segments: Tech professionals (25-45 age bracket)\n- Average engagement duration with RxBot/Gourmet Concierge: 45 seconds\n- Positive ratings conversion: 92% of users left a 5-star review after slot bookings.`;
      }

      setAiChatMsgs(prev => [...prev, { role: 'ai', text: replyText }]);
      setAiTyping(false);
    }, 800);
  };

  return (
    <div className="portal-container mx-auto w-full animate-fade-in" style={{ backgroundColor: '#f8fafc', minHeight: 'calc(100vh - 60px)', display: 'flex' }}>
      
      {/* SaaS Sidebar */}
      <aside style={{
        width: '260px',
        backgroundColor: '#ffffff',
        borderRight: '1px solid var(--border-primary)',
        padding: '28px 16px',
        display: 'flex',
        flexDirection: 'column',
        gap: '28px',
        flexShrink: 0
      }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', borderBottom: '1px solid var(--border-light)', paddingBottom: '14px' }}>
            <div style={{ width: '32px', height: '32px', borderRadius: '8px', backgroundColor: 'var(--color-primary-subtle)', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {CATEGORY_ICONS[activeCategory] || <Building size={16} />}
            </div>
            <div>
              <span style={{ fontSize: '13.5px', fontWeight: 800, color: 'var(--text-primary)', display: 'block' }}>{bizName || 'Console'}</span>
              <span style={{ fontSize: '10.5px', color: 'var(--text-tertiary)', textTransform: 'uppercase', fontWeight: 700 }}>
                {activeCategory} Owner Panel
              </span>
            </div>
          </div>
        </div>

        {/* Tab Controls */}
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '4px', overflowY: 'auto', flex: 1 }}>
          {tabs.map((tab) => (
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
                padding: '9px 12px',
                borderRadius: '8px',
                cursor: 'pointer',
                textAlign: 'left',
                fontSize: '13px',
                transition: 'all 0.15s ease'
              }}
            >
              {tab.icon}
              <span>{tab.name}</span>
            </button>
          ))}
        </nav>

        {/* AI Health Widget */}
        <div style={{ padding: '12px', backgroundColor: 'var(--bg-primary)', borderRadius: '10px', fontSize: '11px', border: '1px solid var(--border-light)' }}>
          <div style={{ display: 'flex', gap: '6px', alignItems: 'center', fontWeight: 600 }}>
            <span style={{ width: '6px', height: '6px', backgroundColor: 'var(--color-success)', borderRadius: '50%' }}></span>
            <span>Business Console Active</span>
          </div>
          <span style={{ display: 'block', color: 'var(--text-tertiary)', marginTop: '4px', lineHeight: 1.3 }}>
            Tailored widgets loaded for **{activeCategory}** logs.
          </span>
        </div>
      </aside>

      {/* Main Panel Content */}
      <main style={{ flex: 1, padding: '36px 40px', overflowY: 'auto' }}>
        
        {/* TAB 1: DASHBOARD OVERVIEW */}
        {activeTab === 'dashboard' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }} className="animate-fade-in">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h2 className="section-title">{bizName} Overview</h2>
                <p className="section-subtitle">Monitor storefront traffic, revenue indices, and AI bot conversions.</p>
              </div>
              <span className="badge badge-success" style={{ display: 'inline-flex', gap: '4px', padding: '6px 12px' }}>
                <ShieldCheck size={14} /> System Verified
              </span>
            </div>

            {/* Metrics */}
            <div className="grid-3" style={{ gap: '20px' }}>
              <div className="card" style={{ padding: '20px' }}>
                <span style={{ fontSize: '11px', color: 'var(--text-tertiary)', fontWeight: 700, textTransform: 'uppercase' }}>WEEKLY REVENUE</span>
                <h3 style={{ fontSize: '24px', fontWeight: 800, marginTop: '4px' }}>₹1,42,500.00</h3>
                <span style={{ fontSize: '11px', color: 'var(--color-success)', fontWeight: 600 }}>+12.4% vs last week</span>
              </div>
              <div className="card" style={{ padding: '20px' }}>
                <span style={{ fontSize: '11px', color: 'var(--text-tertiary)', fontWeight: 700, textTransform: 'uppercase' }}>AI CONVERSIONS</span>
                <h3 style={{ fontSize: '24px', fontWeight: 800, marginTop: '4px' }}>84.3%</h3>
                <span style={{ fontSize: '11px', color: 'var(--color-success)', fontWeight: 600 }}>+2.1% bot engagement</span>
              </div>
              <div className="card" style={{ padding: '20px' }}>
                <span style={{ fontSize: '11px', color: 'var(--text-tertiary)', fontWeight: 700, textTransform: 'uppercase' }}>TOTAL SESSIONS</span>
                <h3 style={{ fontSize: '24px', fontWeight: 800, marginTop: '4px' }}>1,840</h3>
                <span style={{ fontSize: '11px', color: 'var(--color-success)', fontWeight: 600 }}>Active discovery hits</span>
              </div>
            </div>

            {/* Charts & Mini Table */}
            <div className="grid" style={{ gridTemplateColumns: '1.6fr 1fr', gap: '24px' }}>
              <div className="card" style={{ padding: '24px' }}>
                <h4 style={{ fontSize: '14.5px', fontWeight: 800, marginBottom: '16px' }}>Store Engagement Trend</h4>
                <div style={{ height: '200px', width: '100%' }}>
                  <svg viewBox="0 0 300 100" width="100%" height="100%">
                    <path d="M 0 80 Q 40 70 80 50 T 160 30 T 240 18 T 300 10" fill="none" stroke="var(--color-primary)" strokeWidth="3" />
                    <line x1="0" y1="90" x2="300" y2="90" stroke="var(--border-primary)" strokeWidth="1" />
                    <text x="5" y="85" fill="var(--text-tertiary)" fontSize="8">Mon</text>
                    <text x="140" y="85" fill="var(--text-tertiary)" fontSize="8">Thu</text>
                    <text x="270" y="85" fill="var(--text-tertiary)" fontSize="8">Sun</text>
                  </svg>
                </div>
              </div>

              <div className="card" style={{ padding: '24px' }}>
                <h4 style={{ fontSize: '14.5px', fontWeight: 800, marginBottom: '16px' }}>Recent Logs</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '12px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-light)', paddingBottom: '8px' }}>
                    <span>AI Assistant checkup</span>
                    <strong style={{ color: 'var(--color-success)' }}>Active</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-light)', paddingBottom: '8px' }}>
                    <span>Catalog index refreshed</span>
                    <strong>Today 3:20 PM</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-light)', paddingBottom: '8px' }}>
                    <span>Settings update</span>
                    <strong>Yesterday</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: EDIT STORE PROFILE */}
        {activeTab === 'store' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }} className="animate-fade-in">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h2 className="section-title">Store Profile & Settings</h2>
                <p className="section-subtitle">Configure business descriptors, hours, tags, and cover images.</p>
              </div>
              {saveSuccess && (
                <span className="badge badge-success animate-bounce" style={{ padding: '6px 12px' }}>
                  <Check size={14} style={{ display: 'inline', marginRight: '4px' }} /> Saved Successfully
                </span>
              )}
            </div>

            <form onSubmit={handleSaveStorefront} className="card flex-col" style={{ gap: '20px', padding: '32px' }}>
              <div className="grid-2" style={{ gap: '20px' }}>
                <div className="form-group">
                  <label className="input-label">Store Name</label>
                  <input type="text" required value={bizName} onChange={(e) => setBizName(e.target.value)} className="input-field" />
                </div>
                <div className="form-group">
                  <label className="input-label">Category</label>
                  <input type="text" readOnly value={bizCategory} className="input-field" style={{ backgroundColor: '#f1f5f9', cursor: 'not-allowed', textTransform: 'capitalize' }} />
                </div>
              </div>

              <div className="form-group">
                <label className="input-label">Store Tagline Description</label>
                <input type="text" required value={bizTagline} onChange={(e) => setBizTagline(e.target.value)} className="input-field" />
              </div>

              <div className="grid-2" style={{ gap: '20px' }}>
                <div className="form-group">
                  <label className="input-label">Phone Contact</label>
                  <input type="text" required value={bizPhone} onChange={(e) => setBizPhone(e.target.value)} className="input-field" />
                </div>
                <div className="form-group">
                  <label className="input-label">Store Address</label>
                  <input type="text" required value={bizAddress} onChange={(e) => setBizAddress(e.target.value)} className="input-field" />
                </div>
              </div>

              <div className="grid-2" style={{ gap: '20px' }}>
                <div className="form-group">
                  <label className="input-label">Logo URL</label>
                  <input type="text" value={bizLogo} onChange={(e) => setBizLogo(e.target.value)} className="input-field" />
                </div>
                <div className="form-group">
                  <label className="input-label">Cover Banner URL</label>
                  <input type="text" value={bizBanner} onChange={(e) => setBizBanner(e.target.value)} className="input-field" />
                </div>
              </div>

              <div style={{ display: 'flex', gap: '20px' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', cursor: 'pointer' }}>
                  <input type="checkbox" checked={bizDelivery} onChange={(e) => setBizDelivery(e.target.checked)} />
                  <span>Home Delivery Services active</span>
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', cursor: 'pointer' }}>
                  <input type="checkbox" checked={bizReservations} onChange={(e) => setBizReservations(e.target.checked)} />
                  <span>Bookings & Schedulers open</span>
                </label>
              </div>

              <button type="submit" className="btn-primary" style={{ width: '160px', alignSelf: 'flex-start', marginTop: '10px' }}>
                Save Profile Details
              </button>
            </form>
          </div>
        )}

        {/* TAB 3: PRODUCTS CATALOG EDITOR (Menu/Medicines/Services) */}
        {activeTab === 'products' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }} className="animate-fade-in">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h2 className="section-title">
                  {activeCategory === 'restaurant' ? 'Menu Editor' : 
                   activeCategory === 'pharmacy' ? 'Medicines Catalog' : 
                   activeCategory === 'garage' ? 'Services List' : 
                   activeCategory === 'grocery' || activeCategory === 'supermarket' ? 'Products Catalog' :
                   'Products & Gadgets'}
                </h2>
                <p className="section-subtitle">
                  {activeCategory === 'restaurant' ? 'Manage your dishes, prep times, categories, spice levels, and menu card layouts.' : 
                   activeCategory === 'pharmacy' ? 'Manage prescription requirements, active chemical formulas, and medical stocks.' : 
                   activeCategory === 'garage' ? 'Manage active repair bays, service pricing, and bay duration logs.' : 
                   activeCategory === 'grocery' || activeCategory === 'supermarket' ? 'Manage grocery products, pack sizes, organic certifications, and expiry dates.' :
                   'Manage gadget specifications, warranty logs, and stock capacities.'}
                </p>
              </div>
            </div>

            {/* FORM CONTAINER (ADD NEW / EDIT MODE) */}
            <div className="card" style={{ padding: '28px', border: '1px solid var(--border-primary)' }}>
              <h3 style={{ fontSize: '15px', fontWeight: 800, marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-primary)' }}>
                {editingItemId ? (
                  <>
                    <Settings size={16} className="animate-spin" />
                    <span>Edit Catalog Entry: "{editingItemData?.name}"</span>
                  </>
                ) : (
                  <>
                    <Plus size={16} />
                    <span>Add New {activeCategory === 'restaurant' ? 'Dish to Menu' : activeCategory === 'pharmacy' ? 'Medicine' : activeCategory === 'garage' ? 'Service Bay' : activeCategory === 'grocery' ? 'Grocery Item' : 'Gadget'}</span>
                  </>
                )}
              </h3>

              {/* RESTAURANT FORM FIELDS */}
              {activeCategory === 'restaurant' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div className="grid-3" style={{ gap: '16px' }}>
                    <div className="form-group">
                      <label className="input-label">Dish Name</label>
                      <input 
                        type="text" 
                        placeholder="e.g. Butter Chicken, Paneer Tikka, Veg Biryani"
                        value={editingItemId ? editingItemData.name : newCatalogItem.name} 
                        onChange={(e) => editingItemId 
                          ? setEditingItemData({ ...editingItemData, name: e.target.value })
                          : setNewCatalogItem({ ...newCatalogItem, name: e.target.value })
                        }
                        className="input-field" 
                      />
                    </div>
                    <div className="form-group">
                      <label className="input-label">Category</label>
                      <select 
                        value={editingItemId ? editingItemData.dishCategory : newCatalogItem.dishCategory} 
                        onChange={(e) => editingItemId 
                          ? setEditingItemData({ ...editingItemData, dishCategory: e.target.value })
                          : setNewCatalogItem({ ...newCatalogItem, dishCategory: e.target.value })
                        }
                        className="input-field"
                        style={{ cursor: 'pointer' }}
                      >
                        {["Starters", "Main Course", "Biryani", "Indian", "Chinese", "South Indian", "Fast Food", "Pizza", "Burgers", "Desserts", "Beverages"].map(cat => (
                          <option key={cat} value={cat}>{cat}</option>
                        ))}
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="input-label">Price (₹)</label>
                      <input 
                        type="number" 
                        placeholder="Price in Rupees"
                        value={editingItemId ? editingItemData.price : newCatalogItem.price} 
                        onChange={(e) => editingItemId 
                          ? setEditingItemData({ ...editingItemData, price: e.target.value })
                          : setNewCatalogItem({ ...newCatalogItem, price: e.target.value })
                        }
                        className="input-field" 
                      />
                    </div>
                  </div>

                  <div className="grid-3" style={{ gap: '16px' }}>
                    <div className="form-group">
                      <label className="input-label">Serving Size</label>
                      <input 
                        type="text" 
                        placeholder="e.g. Full, Half, Plate, Bowl, Cup, Glass"
                        value={editingItemId ? editingItemData.servingSize : newCatalogItem.servingSize} 
                        onChange={(e) => editingItemId 
                          ? setEditingItemData({ ...editingItemData, servingSize: e.target.value })
                          : setNewCatalogItem({ ...newCatalogItem, servingSize: e.target.value })
                        }
                        className="input-field" 
                      />
                    </div>
                    <div className="form-group">
                      <label className="input-label">Spice Level</label>
                      <select 
                        value={editingItemId ? editingItemData.spiceLevel : newCatalogItem.spiceLevel} 
                        onChange={(e) => editingItemId 
                          ? setEditingItemData({ ...editingItemData, spiceLevel: e.target.value })
                          : setNewCatalogItem({ ...newCatalogItem, spiceLevel: e.target.value })
                        }
                        className="input-field"
                      >
                        <option value="Mild">Mild (Non-spicy)</option>
                        <option value="Medium">Medium Spiced</option>
                        <option value="Spicy">Hot & Spicy 🌶</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="input-label">Preparation Time (minutes)</label>
                      <input 
                        type="number" 
                        placeholder="e.g. 15"
                        value={editingItemId ? editingItemData.preparationTime : newCatalogItem.preparationTime} 
                        onChange={(e) => editingItemId 
                          ? setEditingItemData({ ...editingItemData, preparationTime: parseInt(e.target.value) })
                          : setNewCatalogItem({ ...newCatalogItem, preparationTime: parseInt(e.target.value) })
                        }
                        className="input-field" 
                      />
                    </div>
                  </div>

                  <div className="grid-3" style={{ gap: '16px' }}>
                    <div className="form-group">
                      <label className="input-label">Dietary Badge</label>
                      <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
                        <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', cursor: 'pointer' }}>
                          <input 
                            type="radio" 
                            name="diet" 
                            value="veg" 
                            checked={(editingItemId ? editingItemData.vegNonVeg : newCatalogItem.vegNonVeg) === 'veg'}
                            onChange={() => editingItemId 
                              ? setEditingItemData({ ...editingItemData, vegNonVeg: 'veg' })
                              : setNewCatalogItem({ ...newCatalogItem, vegNonVeg: 'veg' })
                            }
                          />
                          <span style={{ color: 'var(--color-success)', fontWeight: 600 }}>Veg (Green Badge)</span>
                        </label>
                        <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', cursor: 'pointer' }}>
                          <input 
                            type="radio" 
                            name="diet" 
                            value="non-veg" 
                            checked={(editingItemId ? editingItemData.vegNonVeg : newCatalogItem.vegNonVeg) === 'non-veg'}
                            onChange={() => editingItemId 
                              ? setEditingItemData({ ...editingItemData, vegNonVeg: 'non-veg' })
                              : setNewCatalogItem({ ...newCatalogItem, vegNonVeg: 'non-veg' })
                            }
                          />
                          <span style={{ color: 'var(--color-danger)', fontWeight: 600 }}>Non-Veg (Red Badge)</span>
                        </label>
                      </div>
                    </div>
                    <div className="form-group">
                      <label className="input-label">Availability Status</label>
                      <select 
                        value={editingItemId ? editingItemData.availability : newCatalogItem.availability} 
                        onChange={(e) => editingItemId 
                          ? setEditingItemData({ ...editingItemData, availability: e.target.value })
                          : setNewCatalogItem({ ...newCatalogItem, availability: e.target.value })
                        }
                        className="input-field"
                      >
                        <option value="Available">Available</option>
                        <option value="Limited Quantity">Limited Quantity</option>
                        <option value="Sold Out">Sold Out (Out of Stock)</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="input-label">Image URL</label>
                      <input 
                        type="text" 
                        placeholder="Paste image link"
                        value={editingItemId ? editingItemData.imageUrl : newCatalogItem.imageUrl} 
                        onChange={(e) => editingItemId 
                          ? setEditingItemData({ ...editingItemData, imageUrl: e.target.value })
                          : setNewCatalogItem({ ...newCatalogItem, imageUrl: e.target.value })
                        }
                        className="input-field" 
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="input-label">Dish Description</label>
                    <textarea 
                      placeholder="List ingredients, taste profile, allergens..."
                      value={editingItemId ? editingItemData.description : newCatalogItem.description} 
                      onChange={(e) => editingItemId 
                        ? setEditingItemData({ ...editingItemData, description: e.target.value })
                        : setNewCatalogItem({ ...newCatalogItem, description: e.target.value })
                      }
                      className="input-field"
                      style={{ minHeight: '60px', padding: '12px' }}
                    />
                  </div>
                </div>
              )}

              {/* PHARMACY FORM FIELDS */}
              {activeCategory === 'pharmacy' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div className="grid-3" style={{ gap: '16px' }}>
                    <div className="form-group">
                      <label className="input-label">Medicine Name</label>
                      <input 
                        type="text" 
                        placeholder="e.g. Paracetamol, Dolo 650, Cetirizine"
                        value={editingItemId ? editingItemData.name : newCatalogItem.name} 
                        onChange={(e) => editingItemId 
                          ? setEditingItemData({ ...editingItemData, name: e.target.value })
                          : setNewCatalogItem({ ...newCatalogItem, name: e.target.value })
                        }
                        className="input-field" 
                      />
                    </div>
                    <div className="form-group">
                      <label className="input-label">Dosage Form</label>
                      <select 
                        value={editingItemId ? editingItemData.dosageForm : newCatalogItem.dosageForm} 
                        onChange={(e) => editingItemId 
                          ? setEditingItemData({ ...editingItemData, dosageForm: e.target.value })
                          : setNewCatalogItem({ ...newCatalogItem, dosageForm: e.target.value })
                        }
                        className="input-field"
                      >
                        {["Tablet", "Syrup", "Capsule", "Injection", "Ointment", "Spray"].map(form => (
                          <option key={form} value={form}>{form}</option>
                        ))}
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="input-label">Price (₹)</label>
                      <input 
                        type="number" 
                        placeholder="Retail price in ₹"
                        value={editingItemId ? editingItemData.price : newCatalogItem.price} 
                        onChange={(e) => editingItemId 
                          ? setEditingItemData({ ...editingItemData, price: e.target.value })
                          : setNewCatalogItem({ ...newCatalogItem, price: e.target.value })
                        }
                        className="input-field" 
                      />
                    </div>
                  </div>

                  <div className="grid-3" style={{ gap: '16px' }}>
                    <div className="form-group">
                      <label className="input-label">Active Composition</label>
                      <input 
                        type="text" 
                        placeholder="e.g. Paracetamol 500mg, Amoxicillin 250mg"
                        value={editingItemId ? editingItemData.composition : newCatalogItem.composition} 
                        onChange={(e) => editingItemId 
                          ? setEditingItemData({ ...editingItemData, composition: e.target.value })
                          : setNewCatalogItem({ ...newCatalogItem, composition: e.target.value })
                        }
                        className="input-field" 
                      />
                    </div>
                    <div className="form-group">
                      <label className="input-label">Stock Count (Strips/Bottles)</label>
                      <input 
                        type="number" 
                        placeholder="e.g. 100"
                        value={editingItemId ? editingItemData.stockCount : newCatalogItem.stockCount} 
                        onChange={(e) => editingItemId 
                          ? setEditingItemData({ ...editingItemData, stockCount: parseInt(e.target.value) })
                          : setNewCatalogItem({ ...newCatalogItem, stockCount: parseInt(e.target.value) })
                        }
                        className="input-field" 
                      />
                    </div>
                    <div className="form-group">
                      <label className="input-label">Prescription Required (Rx)</label>
                      <select 
                        value={editingItemId ? editingItemData.rxRequired : newCatalogItem.rxRequired} 
                        onChange={(e) => editingItemId 
                          ? setEditingItemData({ ...editingItemData, rxRequired: e.target.value })
                          : setNewCatalogItem({ ...newCatalogItem, rxRequired: e.target.value })
                        }
                        className="input-field"
                      >
                        <option value="No">No (OTC Medicine)</option>
                        <option value="Yes">Yes (Rx Required) 📄</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {/* GARAGE FORM FIELDS */}
              {activeCategory === 'garage' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div className="grid-3" style={{ gap: '16px' }}>
                    <div className="form-group">
                      <label className="input-label">Service Name</label>
                      <input 
                        type="text" 
                        placeholder="e.g. Wheel Alignment, Oil Change, Engine Scan"
                        value={editingItemId ? editingItemData.name : newCatalogItem.name} 
                        onChange={(e) => editingItemId 
                          ? setEditingItemData({ ...editingItemData, name: e.target.value })
                          : setNewCatalogItem({ ...newCatalogItem, name: e.target.value })
                        }
                        className="input-field" 
                      />
                    </div>
                    <div className="form-group">
                      <label className="input-label">Service Type</label>
                      <select 
                        value={editingItemId ? editingItemData.serviceType : newCatalogItem.serviceType} 
                        onChange={(e) => editingItemId 
                          ? setEditingItemData({ ...editingItemData, serviceType: e.target.value })
                          : setNewCatalogItem({ ...newCatalogItem, serviceType: e.target.value })
                        }
                        className="input-field"
                      >
                        {["Maintenance", "Repair", "Detailing", "Wash", "Diagnostics"].map(type => (
                          <option key={type} value={type}>{type}</option>
                        ))}
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="input-label">Price (₹)</label>
                      <input 
                        type="number" 
                        placeholder="Service charge in ₹"
                        value={editingItemId ? editingItemData.price : newCatalogItem.price} 
                        onChange={(e) => editingItemId 
                          ? setEditingItemData({ ...editingItemData, price: e.target.value })
                          : setNewCatalogItem({ ...newCatalogItem, price: e.target.value })
                        }
                        className="input-field" 
                      />
                    </div>
                  </div>

                  <div className="grid-2" style={{ gap: '16px' }}>
                    <div className="form-group">
                      <label className="input-label">Service Duration</label>
                      <input 
                        type="text" 
                        placeholder="e.g. 45 mins, 2 hours, 1 day"
                        value={editingItemId ? editingItemData.duration : newCatalogItem.duration} 
                        onChange={(e) => editingItemId 
                          ? setEditingItemData({ ...editingItemData, duration: e.target.value })
                          : setNewCatalogItem({ ...newCatalogItem, duration: e.target.value })
                        }
                        className="input-field" 
                      />
                    </div>
                    <div className="form-group">
                      <label className="input-label">Required Parts</label>
                      <input 
                        type="text" 
                        placeholder="e.g. Engine Oil, Oil Filter, Brake Pads"
                        value={editingItemId ? editingItemData.requiredParts : newCatalogItem.requiredParts} 
                        onChange={(e) => editingItemId 
                          ? setEditingItemData({ ...editingItemData, requiredParts: e.target.value })
                          : setNewCatalogItem({ ...newCatalogItem, requiredParts: e.target.value })
                        }
                        className="input-field" 
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* GROCERY FORM FIELDS */}
              {(activeCategory === 'grocery' || activeCategory === 'supermarket') && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div className="grid-3" style={{ gap: '16px' }}>
                    <div className="form-group">
                      <label className="input-label">Product Name</label>
                      <input 
                        type="text" 
                        placeholder="e.g. Organic Gala Apples, Whole Wheat Bread"
                        value={editingItemId ? editingItemData.name : newCatalogItem.name} 
                        onChange={(e) => editingItemId 
                          ? setEditingItemData({ ...editingItemData, name: e.target.value })
                          : setNewCatalogItem({ ...newCatalogItem, name: e.target.value })
                        }
                        className="input-field" 
                      />
                    </div>
                    <div className="form-group">
                      <label className="input-label">Pack Size / Weight</label>
                      <input 
                        type="text" 
                        placeholder="e.g. 500g, 1 Liter, Pack of 6"
                        value={editingItemId ? editingItemData.packSize : newCatalogItem.packSize} 
                        onChange={(e) => editingItemId 
                          ? setEditingItemData({ ...editingItemData, packSize: e.target.value })
                          : setNewCatalogItem({ ...newCatalogItem, packSize: e.target.value })
                        }
                        className="input-field" 
                      />
                    </div>
                    <div className="form-group">
                      <label className="input-label">Price (₹)</label>
                      <input 
                        type="number" 
                        placeholder="Price in ₹"
                        value={editingItemId ? editingItemData.price : newCatalogItem.price} 
                        onChange={(e) => editingItemId 
                          ? setEditingItemData({ ...editingItemData, price: e.target.value })
                          : setNewCatalogItem({ ...newCatalogItem, price: e.target.value })
                        }
                        className="input-field" 
                      />
                    </div>
                  </div>

                  <div className="grid-3" style={{ gap: '16px' }}>
                    <div className="form-group">
                      <label className="input-label">Stock Inventory</label>
                      <input 
                        type="number" 
                        placeholder="e.g. 150"
                        value={editingItemId ? editingItemData.stockCount : newCatalogItem.stockCount} 
                        onChange={(e) => editingItemId 
                          ? setEditingItemData({ ...editingItemData, stockCount: parseInt(e.target.value) })
                          : setNewCatalogItem({ ...newCatalogItem, stockCount: parseInt(e.target.value) })
                        }
                        className="input-field" 
                      />
                    </div>
                    <div className="form-group">
                      <label className="input-label">Expiration Date / Batch</label>
                      <input 
                        type="text" 
                        placeholder="e.g. Best before 15 Aug 2026"
                        value={editingItemId ? editingItemData.expirationDate : newCatalogItem.expirationDate} 
                        onChange={(e) => editingItemId 
                          ? setEditingItemData({ ...editingItemData, expirationDate: e.target.value })
                          : setNewCatalogItem({ ...newCatalogItem, expirationDate: e.target.value })
                        }
                        className="input-field" 
                      />
                    </div>
                    <div className="form-group">
                      <label className="input-label">Organic Certified</label>
                      <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
                        <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', cursor: 'pointer' }}>
                          <input 
                            type="checkbox" 
                            checked={editingItemId ? editingItemData.isOrganic : newCatalogItem.isOrganic}
                            onChange={(e) => editingItemId 
                              ? setEditingItemData({ ...editingItemData, isOrganic: e.target.checked })
                              : setNewCatalogItem({ ...newCatalogItem, isOrganic: e.target.checked })
                            }
                          />
                          <span>Organic Food Item</span>
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ELECTRONICS FORM FIELDS */}
              {activeCategory === 'electronics' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div className="grid-3" style={{ gap: '16px' }}>
                    <div className="form-group">
                      <label className="input-label">Gadget Name</label>
                      <input 
                        type="text" 
                        placeholder="e.g. ANC Wireless Headphones, Smart Watch"
                        value={editingItemId ? editingItemData.name : newCatalogItem.name} 
                        onChange={(e) => editingItemId 
                          ? setEditingItemData({ ...editingItemData, name: e.target.value })
                          : setNewCatalogItem({ ...newCatalogItem, name: e.target.value })
                        }
                        className="input-field" 
                      />
                    </div>
                    <div className="form-group">
                      <label className="input-label">Brand</label>
                      <input 
                        type="text" 
                        placeholder="e.g. Sony, Samsung"
                        value={editingItemId ? editingItemData.brand : newCatalogItem.brand} 
                        onChange={(e) => editingItemId 
                          ? setEditingItemData({ ...editingItemData, brand: e.target.value })
                          : setNewCatalogItem({ ...newCatalogItem, brand: e.target.value })
                        }
                        className="input-field" 
                      />
                    </div>
                    <div className="form-group">
                      <label className="input-label">Price (₹)</label>
                      <input 
                        type="number" 
                        placeholder="Price in ₹"
                        value={editingItemId ? editingItemData.price : newCatalogItem.price} 
                        onChange={(e) => editingItemId 
                          ? setEditingItemData({ ...editingItemData, price: e.target.value })
                          : setNewCatalogItem({ ...newCatalogItem, price: e.target.value })
                        }
                        className="input-field" 
                      />
                    </div>
                  </div>

                  <div className="grid-3" style={{ gap: '16px' }}>
                    <div className="form-group">
                      <label className="input-label">Model Number</label>
                      <input 
                        type="text" 
                        placeholder="e.g. WH-1000XM4"
                        value={editingItemId ? editingItemData.modelNumber : newCatalogItem.modelNumber} 
                        onChange={(e) => editingItemId 
                          ? setEditingItemData({ ...editingItemData, modelNumber: e.target.value })
                          : setNewCatalogItem({ ...newCatalogItem, modelNumber: e.target.value })
                        }
                        className="input-field" 
                      />
                    </div>
                    <div className="form-group">
                      <label className="input-label">Stock Units</label>
                      <input 
                        type="number" 
                        placeholder="e.g. 50"
                        value={editingItemId ? editingItemData.stockCount : newCatalogItem.stockCount} 
                        onChange={(e) => editingItemId 
                          ? setEditingItemData({ ...editingItemData, stockCount: parseInt(e.target.value) })
                          : setNewCatalogItem({ ...newCatalogItem, stockCount: parseInt(e.target.value) })
                        }
                        className="input-field" 
                      />
                    </div>
                    <div className="form-group">
                      <label className="input-label">Warranty Period</label>
                      <select 
                        value={editingItemId ? editingItemData.warrantyPeriod : newCatalogItem.warrantyPeriod} 
                        onChange={(e) => editingItemId 
                          ? setEditingItemData({ ...editingItemData, warrantyPeriod: e.target.value })
                          : setNewCatalogItem({ ...newCatalogItem, warrantyPeriod: e.target.value })
                        }
                        className="input-field"
                      >
                        <option value="6 Months">6 Months</option>
                        <option value="1 Year">1 Year Standard</option>
                        <option value="2 Years">2 Years Extended</option>
                        <option value="No Warranty">No Warranty</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {/* ACTION BUTTONS (SAVE / CANCEL / ADD) */}
              <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
                {editingItemId ? (
                  <>
                    <button 
                      type="button" 
                      onClick={() => {
                        if (!editingItemData.name || !editingItemData.price) return;
                        const updated = bizCatalog.map(item => item.id === editingItemId ? {
                          ...editingItemData,
                          price: parseFloat(editingItemData.price)
                        } : item);
                        setBizCatalog(updated);
                        updateBusiness(myBusiness.id, { catalog: updated });
                        setEditingItemId(null);
                        setEditingItemData(null);
                        setSaveSuccess(true);
                        setTimeout(() => setSaveSuccess(false), 2000);
                      }}
                      className="btn-primary"
                    >
                      <Check size={14} style={{ display: 'inline', marginRight: '4px' }} /> Save Changes
                    </button>
                    <button 
                      type="button" 
                      onClick={() => {
                        setEditingItemId(null);
                        setEditingItemData(null);
                      }}
                      className="btn-secondary"
                    >
                      Cancel Edit
                    </button>
                  </>
                ) : (
                  <button 
                    type="button" 
                    onClick={() => {
                      if (!newCatalogItem.name || !newCatalogItem.price) return;
                      let specificItem = {
                        id: Date.now(),
                        name: newCatalogItem.name,
                        price: parseFloat(newCatalogItem.price),
                        available: true,
                        tags: []
                      };

                      // Enrich item based on category
                      if (activeCategory === 'restaurant') {
                        specificItem = {
                          ...specificItem,
                          servingSize: newCatalogItem.servingSize || 'Plate',
                          dishCategory: newCatalogItem.dishCategory || 'Main Course',
                          description: newCatalogItem.description,
                          vegNonVeg: newCatalogItem.vegNonVeg || 'veg',
                          spiceLevel: newCatalogItem.spiceLevel || 'Medium',
                          preparationTime: newCatalogItem.preparationTime || 15,
                          availability: newCatalogItem.availability || 'Available',
                          imageUrl: newCatalogItem.imageUrl || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=300'
                        };
                      } else if (activeCategory === 'pharmacy') {
                        specificItem = {
                          ...specificItem,
                          dosageForm: newCatalogItem.dosageForm || 'Tablet',
                          composition: newCatalogItem.composition || 'Active Ingredient',
                          stockCount: newCatalogItem.stockCount || 100,
                          rxRequired: newCatalogItem.rxRequired || 'No'
                        };
                      } else if (activeCategory === 'garage') {
                        specificItem = {
                          ...specificItem,
                          serviceType: newCatalogItem.serviceType || 'Maintenance',
                          duration: newCatalogItem.duration || '45 mins',
                          requiredParts: newCatalogItem.requiredParts || 'None'
                        };
                      } else if (activeCategory === 'grocery' || activeCategory === 'supermarket') {
                        specificItem = {
                          ...specificItem,
                          packSize: newCatalogItem.packSize || '500g',
                          stockCount: newCatalogItem.stockCount || 100,
                          expirationDate: newCatalogItem.expirationDate || 'Best before date',
                          isOrganic: !!newCatalogItem.isOrganic
                        };
                      } else if (activeCategory === 'electronics') {
                        specificItem = {
                          ...specificItem,
                          brand: newCatalogItem.brand || 'Generic',
                          modelNumber: newCatalogItem.modelNumber || 'Model',
                          stockCount: newCatalogItem.stockCount || 50,
                          warrantyPeriod: newCatalogItem.warrantyPeriod || '1 Year'
                        };
                      }

                      const updated = [...bizCatalog, specificItem];
                      setBizCatalog(updated);
                      updateBusiness(myBusiness.id, { catalog: updated });
                      
                      // Clear common input fields
                      setNewCatalogItem({
                        name: '', price: '', imageUrl: '',
                        dishCategory: 'Main Course', servingSize: 'Plate', description: '', vegNonVeg: 'veg', spiceLevel: 'Medium', preparationTime: 15, availability: 'Available',
                        dosageForm: 'Tablet', stockCount: 100, composition: '', rxRequired: 'No',
                        packSize: '500g', expirationDate: '', isOrganic: false,
                        duration: '30 mins', serviceType: 'Maintenance', requiredParts: '',
                        warrantyPeriod: '1 Year', modelNumber: '', brand: ''
                      });
                    }} 
                    className="btn-primary"
                  >
                    <Plus size={14} style={{ display: 'inline', marginRight: '4px' }} /> Add Entry
                  </button>
                )}
              </div>
            </div>

            {/* DEDICATED CARDS LISTINGS */}
            <div className="grid-3" style={{ gap: '20px' }}>
              
              {/* RESTAURANT CARDS */}
              {activeCategory === 'restaurant' && bizCatalog.map((item, idx) => (
                <div 
                  key={item.id || idx} 
                  className="card animate-fade-in" 
                  style={{ 
                    padding: '0', 
                    overflow: 'hidden', 
                    borderRadius: '16px', 
                    boxShadow: '0 4px 12px rgba(0,0,0,0.04)',
                    border: `1px solid ${item.vegNonVeg === 'non-veg' ? 'rgba(239, 68, 68, 0.15)' : 'rgba(34, 197, 94, 0.15)'}`,
                    display: 'flex',
                    flexDirection: 'column',
                    transition: 'all 0.2s ease-in-out',
                    cursor: 'default'
                  }}
                >
                  <div style={{ height: '140px', width: '100%', backgroundColor: '#f1f5f9', position: 'relative', overflow: 'hidden' }}>
                    <img 
                      src={item.imageUrl || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=300"} 
                      alt={item.name} 
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                    />
                    <div style={{ position: 'absolute', top: '12px', left: '12px', display: 'flex', gap: '6px' }}>
                      <span className={`badge ${item.vegNonVeg === 'non-veg' ? 'badge-danger' : 'badge-success'}`} style={{ textTransform: 'uppercase', fontSize: '10px', fontWeight: 800 }}>
                        {item.vegNonVeg || 'veg'}
                      </span>
                      <span className="badge" style={{ backgroundColor: 'rgba(0,0,0,0.6)', color: '#ffffff', fontSize: '10px' }}>
                        {item.dishCategory || 'Menu'}
                      </span>
                    </div>
                  </div>

                  <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <h4 style={{ fontSize: '15px', fontWeight: 800, color: 'var(--text-primary)', margin: 0 }}>{item.name}</h4>
                      <span style={{ fontSize: '16px', fontWeight: 900, color: 'var(--color-primary)' }}>₹{item.price}</span>
                    </div>
                    
                    {item.description && (
                      <p style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: 1.4, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', margin: '4px 0 0' }}>
                        {item.description}
                      </p>
                    )}

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', fontSize: '11px', marginTop: '6px', color: 'var(--text-tertiary)' }}>
                      <span style={{ backgroundColor: '#f8fafc', padding: '3px 8px', borderRadius: '4px', border: '1px solid var(--border-light)' }}>
                        Portion: {item.servingSize || 'Plate'}
                      </span>
                      <span style={{ backgroundColor: '#f8fafc', padding: '3px 8px', borderRadius: '4px', border: '1px solid var(--border-light)' }}>
                        Spice: {item.spiceLevel || 'Medium'}
                      </span>
                      <span style={{ backgroundColor: '#f8fafc', padding: '3px 8px', borderRadius: '4px', border: '1px solid var(--border-light)' }}>
                        ⏱ {item.preparationTime || 15} mins
                      </span>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto', paddingTop: '12px', borderTop: '1px solid var(--border-light)' }}>
                      <span className={`badge ${
                        item.availability === 'Sold Out' ? 'badge-danger' : 
                        item.availability === 'Limited Quantity' ? 'badge-warning' : 
                        'badge-success'
                      }`} style={{ fontSize: '10px' }}>
                        {item.availability || 'Available'}
                      </span>
                      <div style={{ display: 'flex', gap: '10px' }}>
                        <button 
                          onClick={() => handleStartEdit(item)}
                          className="btn-secondary" 
                          style={{ padding: '4px 8px', fontSize: '11.5px', border: 'none', background: 'transparent', cursor: 'pointer', color: 'var(--color-primary)' }}
                        >
                          Edit
                        </button>
                        <button 
                          onClick={() => {
                            const updated = bizCatalog.filter(c => c.id !== item.id);
                            setBizCatalog(updated);
                            updateBusiness(myBusiness.id, { catalog: updated });
                          }}
                          className="btn-secondary" 
                          style={{ padding: '4px 8px', fontSize: '11.5px', border: 'none', background: 'transparent', cursor: 'pointer', color: 'var(--color-danger)' }}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* PHARMACY CARDS */}
              {activeCategory === 'pharmacy' && bizCatalog.map((item, idx) => (
                <div 
                  key={item.id || idx} 
                  className="card" 
                  style={{ 
                    padding: '20px', 
                    borderRadius: '12px', 
                    border: '1px solid var(--border-light)', 
                    display: 'flex', 
                    flexDirection: 'column', 
                    gap: '10px',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.02)'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                      <span className="badge badge-primary" style={{ fontSize: '9.5px', textTransform: 'uppercase', marginBottom: '6px' }}>
                        {item.dosageForm || 'Tablet'}
                      </span>
                      <h4 style={{ fontSize: '15px', fontWeight: 800, margin: 0 }}>{item.name}</h4>
                    </div>
                    <span style={{ fontSize: '15.5px', fontWeight: 800 }}>₹{item.price}</span>
                  </div>
                  
                  {item.composition && (
                    <span style={{ fontSize: '11.5px', color: 'var(--text-secondary)' }}>Formula: <strong>{item.composition}</strong></span>
                  )}

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto', paddingTop: '10px', borderTop: '1px solid var(--border-light)', fontSize: '12px' }}>
                    <span style={{ color: item.stockCount < 50 ? 'var(--color-danger)' : 'var(--text-tertiary)' }}>
                      Stock: {item.stockCount || 100} strips
                    </span>
                    {item.rxRequired === 'Yes' && (
                      <span className="badge badge-danger" style={{ fontSize: '9.5px' }}>Rx Only</span>
                    )}
                  </div>

                  <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: '8px' }}>
                    <button onClick={() => handleStartEdit(item)} style={{ background: 'none', border: 'none', color: 'var(--color-primary)', cursor: 'pointer', fontSize: '12px' }}>Edit</button>
                    <button 
                      onClick={() => {
                        const updated = bizCatalog.filter(c => c.id !== item.id);
                        setBizCatalog(updated);
                        updateBusiness(myBusiness.id, { catalog: updated });
                      }} 
                      style={{ background: 'none', border: 'none', color: 'var(--color-danger)', cursor: 'pointer', fontSize: '12px' }}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}

              {/* GARAGE CARDS */}
              {activeCategory === 'garage' && bizCatalog.map((item, idx) => (
                <div 
                  key={item.id || idx} 
                  className="card" 
                  style={{ 
                    padding: '20px', 
                    borderRadius: '12px', 
                    border: '1px solid var(--border-light)', 
                    display: 'flex', 
                    flexDirection: 'column', 
                    gap: '10px'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                      <span className="badge" style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--color-primary)', fontSize: '9.5px', marginBottom: '6px' }}>
                        {item.serviceType || 'Maintenance'}
                      </span>
                      <h4 style={{ fontSize: '15px', fontWeight: 800, margin: 0 }}>{item.name}</h4>
                    </div>
                    <span style={{ fontSize: '15.5px', fontWeight: 800 }}>₹{item.price}</span>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '12px', color: 'var(--text-secondary)' }}>
                    <span>⏱ Service Time: {item.duration || '45 mins'}</span>
                    {item.requiredParts && <span>🔧 Parts Needed: {item.requiredParts}</span>}
                  </div>

                  <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: 'auto', paddingTop: '10px', borderTop: '1px solid var(--border-light)' }}>
                    <button onClick={() => handleStartEdit(item)} style={{ background: 'none', border: 'none', color: 'var(--color-primary)', cursor: 'pointer', fontSize: '12px' }}>Edit</button>
                    <button 
                      onClick={() => {
                        const updated = bizCatalog.filter(c => c.id !== item.id);
                        setBizCatalog(updated);
                        updateBusiness(myBusiness.id, { catalog: updated });
                      }} 
                      style={{ background: 'none', border: 'none', color: 'var(--color-danger)', cursor: 'pointer', fontSize: '12px' }}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}

              {/* GROCERY CARDS */}
              {(activeCategory === 'grocery' || activeCategory === 'supermarket') && bizCatalog.map((item, idx) => (
                <div 
                  key={item.id || idx} 
                  className="card" 
                  style={{ 
                    padding: '20px', 
                    borderRadius: '12px', 
                    border: '1px solid var(--border-light)', 
                    display: 'flex', 
                    flexDirection: 'column', 
                    gap: '10px'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                      <h4 style={{ fontSize: '15px', fontWeight: 800, margin: 0 }}>{item.name}</h4>
                      <span style={{ fontSize: '11px', color: 'var(--text-tertiary)' }}>Pack size: {item.packSize || '500g'}</span>
                    </div>
                    <span style={{ fontSize: '15.5px', fontWeight: 800 }}>₹{item.price}</span>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '11.5px', color: 'var(--text-secondary)' }}>
                    <span>📦 Inventory: {item.stockCount || 100} units available</span>
                    {item.expirationDate && <span>⌛ Best Before: {item.expirationDate}</span>}
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto', paddingTop: '10px', borderTop: '1px solid var(--border-light)' }}>
                    {item.isOrganic ? (
                      <span className="badge badge-success" style={{ fontSize: '9px', textTransform: 'uppercase' }}>Organic</span>
                    ) : <span />}
                    <div style={{ display: 'flex', gap: '10px' }}>
                      <button onClick={() => handleStartEdit(item)} style={{ background: 'none', border: 'none', color: 'var(--color-primary)', cursor: 'pointer', fontSize: '12px' }}>Edit</button>
                      <button 
                        onClick={() => {
                          const updated = bizCatalog.filter(c => c.id !== item.id);
                          setBizCatalog(updated);
                          updateBusiness(myBusiness.id, { catalog: updated });
                        }} 
                        style={{ background: 'none', border: 'none', color: 'var(--color-danger)', cursor: 'pointer', fontSize: '12px' }}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              {/* ELECTRONICS CARDS */}
              {activeCategory === 'electronics' && bizCatalog.map((item, idx) => (
                <div 
                  key={item.id || idx} 
                  className="card" 
                  style={{ 
                    padding: '20px', 
                    borderRadius: '12px', 
                    border: '1px solid var(--border-light)', 
                    display: 'flex', 
                    flexDirection: 'column', 
                    gap: '10px'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                      <span style={{ fontSize: '11px', color: 'var(--text-tertiary)', textTransform: 'uppercase', fontWeight: 700 }}>{item.brand || 'Generic'}</span>
                      <h4 style={{ fontSize: '15px', fontWeight: 800, margin: '2px 0 0' }}>{item.name}</h4>
                    </div>
                    <span style={{ fontSize: '15.5px', fontWeight: 800 }}>₹{item.price}</span>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '12px', color: 'var(--text-secondary)' }}>
                    <span>Model: {item.modelNumber || 'Standard'}</span>
                    <span>Warranty: 🛡 {item.warrantyPeriod || '1 Year'}</span>
                    <span>Units: {item.stockCount || 50} in stock</span>
                  </div>

                  <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: 'auto', paddingTop: '10px', borderTop: '1px solid var(--border-light)' }}>
                    <button onClick={() => handleStartEdit(item)} style={{ background: 'none', border: 'none', color: 'var(--color-primary)', cursor: 'pointer', fontSize: '12px' }}>Edit</button>
                    <button 
                      onClick={() => {
                        const updated = bizCatalog.filter(c => c.id !== item.id);
                        setBizCatalog(updated);
                        updateBusiness(myBusiness.id, { catalog: updated });
                      }} 
                      style={{ background: 'none', border: 'none', color: 'var(--color-danger)', cursor: 'pointer', fontSize: '12px' }}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}

            </div>
          </div>
        )}

        {/* TAB 4: ORDERS REGISTRY / BOOKINGS QUEUE */}
        {activeTab === 'orders' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }} className="animate-fade-in">
            <div>
              <h2 className="section-title">
                {activeCategory === 'restaurant' ? 'Orders Registry' : 
                 activeCategory === 'pharmacy' ? 'Prescription Verification Queue' : 
                 activeCategory === 'garage' ? 'Repair Bookings' : 
                 activeCategory === 'grocery' || activeCategory === 'supermarket' ? 'Active Offers' :
                 activeCategory === 'electronics' ? 'Active Repair Tickets' :
                 'Orders & Bookings'}
              </h2>
              <p className="section-subtitle">Verify requests, dispatch packages, or approve schedules.</p>
            </div>

            {/* RESTAURANT ORDERS VIEW */}
            {activeCategory === 'restaurant' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {[
                  { id: 'ord-102', table: 'Table #2', items: 'Butter Chicken x1, Garlic Naan x3', status: 'Cooking', time: '10 mins ago' },
                  { id: 'ord-101', table: 'Table #3', items: 'Paneer Tikka x1, Ginger Ale x2', status: 'Ready to Serve', time: '15 mins ago' }
                ].map((order) => (
                  <div key={order.id} className="card" style={{ padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: '1px solid var(--border-light)' }}>
                    <div>
                      <strong style={{ fontSize: '14px' }}>Order {order.id} ({order.table})</strong>
                      <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '4px' }}>{order.items}</p>
                      <span style={{ fontSize: '11px', color: 'var(--text-tertiary)' }}>Ordered: {order.time}</span>
                    </div>
                    <div style={{ textTransform: 'uppercase', fontSize: '11px', fontWeight: 700, padding: '4px 10px', borderRadius: '4px', backgroundColor: order.status === 'Cooking' ? 'var(--color-primary-subtle)' : 'var(--color-success-subtle)', color: order.status === 'Cooking' ? 'var(--color-primary)' : 'var(--color-success)' }}>
                      {order.status}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* PHARMACY PRESCRIPTIONS VIEW */}
            {activeCategory === 'pharmacy' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {prescriptions.map((rx) => (
                  <div key={rx.id} className="card" style={{ padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: '1px solid var(--border-light)' }}>
                    <div>
                      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                        <span className="badge badge-primary" style={{ fontSize: '10.5px' }}>Rx: {rx.id}</span>
                        <strong style={{ fontSize: '14.5px' }}>{rx.customerName}</strong>
                      </div>
                      <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '6px' }}>Ordered Items: <strong>{rx.items}</strong></p>
                      <span style={{ fontSize: '11.5px', color: 'var(--text-tertiary)' }}>Physician: {rx.docName} • Submitted: {rx.date}</span>
                    </div>
                    <div>
                      {rx.status === 'Pending Verification' ? (
                        <button 
                          onClick={() => {
                            setPrescriptions(prescriptions.map(p => p.id === rx.id ? { ...p, status: 'Approved & Dispatched' } : p));
                          }}
                          className="btn-primary" 
                          style={{ fontSize: '12.5px', padding: '6px 14px' }}
                        >
                          Approve Rx
                        </button>
                      ) : (
                        <span className="badge badge-success" style={{ padding: '6px 12px' }}>Approved</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* GARAGE BOOKINGS VIEW */}
            {activeCategory === 'garage' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {[
                  { id: 'b-902', name: 'Rohan Sharma', car: 'Maruti Swift (Clicking Sound)', time: 'Tomorrow 10:00 AM', slot: 'Diagnostics Bay 1' },
                  { id: 'b-901', name: 'Vikram Seth', car: 'Hyundai i20 (Brakes Check)', time: 'Tomorrow 2:00 PM', slot: 'Engine Tuning Bay 2' }
                ].map((b) => (
                  <div key={b.id} className="card" style={{ padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: '1px solid var(--border-light)' }}>
                    <div>
                      <strong style={{ fontSize: '14px' }}>{b.name} — {b.car}</strong>
                      <p style={{ fontSize: '12.5px', color: 'var(--text-secondary)', marginTop: '4px' }}>Target: {b.slot}</p>
                      <span style={{ fontSize: '11.5px', color: 'var(--text-tertiary)' }}>Time: {b.time}</span>
                    </div>
                    <span className="badge badge-primary" style={{ padding: '6px 12px' }}>Scheduled</span>
                  </div>
                ))}
              </div>
            )}

            {/* GROCERY OFFERS VIEW */}
            {(activeCategory === 'grocery' || activeCategory === 'supermarket') && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div className="card" style={{ padding: '20px' }}>
                  <h3 style={{ fontSize: '14.5px', fontWeight: 800, marginBottom: '12px' }}>Add Store Offer</h3>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <input 
                      value={newOfferTitle} 
                      onChange={(e) => setNewOfferTitle(e.target.value)} 
                      placeholder="Offer Name (e.g. 10% Off Milk, Buy 2 Get 1 Free)" 
                      className="input-field" 
                      style={{ flex: 1 }} 
                    />
                    <button 
                      onClick={() => {
                        if (!newOfferTitle.trim()) return;
                        setGroceryOffers([...groceryOffers, { id: `o-${Date.now()}`, title: newOfferTitle.trim(), status: 'Active', clicks: 0 }]);
                        setNewOfferTitle('');
                      }}
                      className="btn-primary"
                    >
                      Create Offer
                    </button>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {groceryOffers.map((off) => (
                    <div key={off.id} className="card" style={{ padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: '1px solid var(--border-light)' }}>
                      <div>
                        <strong style={{ fontSize: '14.5px' }}>{off.title}</strong>
                        <span style={{ display: 'block', fontSize: '11.5px', color: 'var(--text-tertiary)', marginTop: '4px' }}>Clicks today: {off.clicks} clicks</span>
                      </div>
                      <button 
                        onClick={() => setGroceryOffers(groceryOffers.filter(o => o.id !== off.id))}
                        className="btn-secondary" 
                        style={{ color: 'var(--color-danger)', border: 'none' }}
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ELECTRONICS REPAIRS VIEW */}
            {activeCategory === 'electronics' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div className="card" style={{ padding: '20px' }}>
                  <h3 style={{ fontSize: '14.5px', fontWeight: 800, marginBottom: '12px' }}>Register Repair Job</h3>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 120px', gap: '10px', marginBottom: '10px' }}>
                    <input value={newRepairCust} onChange={(e) => setNewRepairCust(e.target.value)} placeholder="Customer Name" className="input-field" />
                    <input value={newRepairDev} onChange={(e) => setNewRepairDev(e.target.value)} placeholder="Device type & issue" className="input-field" />
                    <input value={newRepairCost} onChange={(e) => setNewRepairCost(e.target.value)} placeholder="Cost (₹)" type="number" className="input-field" />
                  </div>
                  <button 
                    onClick={() => {
                      if (!newRepairCust || !newRepairDev || !newRepairCost) return;
                      setElectronicsRepairs([...electronicsRepairs, { id: `rep-${Date.now()}`, customer: newRepairCust, device: newRepairDev, status: 'Diagnosed', cost: parseFloat(newRepairCost) }]);
                      setNewRepairCust('');
                      setNewRepairDev('');
                      setNewRepairCost('');
                    }}
                    className="btn-primary"
                  >
                    Add Repair Ticket
                  </button>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {electronicsRepairs.map((rep) => (
                    <div key={rep.id} className="card" style={{ padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: '1px solid var(--border-light)' }}>
                      <div>
                        <strong style={{ fontSize: '14px' }}>{rep.customer} — {rep.device}</strong>
                        <span style={{ display: 'block', fontSize: '11.5px', color: 'var(--text-tertiary)', marginTop: '4px' }}>Estimated Cost: ₹{rep.cost} • Status: <strong>{rep.status}</strong></span>
                      </div>
                      <select 
                        value={rep.status}
                        onChange={(e) => {
                          setElectronicsRepairs(electronicsRepairs.map(r => r.id === rep.id ? { ...r, status: e.target.value } : r));
                        }}
                        className="input-field"
                        style={{ width: '150px', height: '36px' }}
                      >
                        <option value="Diagnosed">Diagnosed</option>
                        <option value="Parts Awaiting">Parts Awaiting</option>
                        <option value="Repaired">Repaired</option>
                      </select>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>
        )}

        {/* TAB 5: CATEGORY SPECIFIC ADDITIONAL (Tables Setup / Stock Inventory / Schedulers) */}
        {activeTab === 'tables' && activeCategory === 'restaurant' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }} className="animate-fade-in">
            <div>
              <h2 className="section-title">Restaurant Tables Setup</h2>
              <p className="section-subtitle">Configure dining layout table nodes and capacities.</p>
            </div>

            <div className="card" style={{ padding: '24px' }}>
              <h3 style={{ fontSize: '14.5px', fontWeight: 800, marginBottom: '12px' }}>Add Dining Table</h3>
              <div style={{ display: 'flex', gap: '10px' }}>
                <input 
                  type="text" 
                  value={newTableNum} 
                  onChange={(e) => setNewTableNum(e.target.value)} 
                  placeholder="Table Number (e.g. 5)" 
                  className="input-field" 
                />
                <input 
                  type="number" 
                  value={newTableCap} 
                  onChange={(e) => setNewTableCap(e.target.value)} 
                  placeholder="Capacity (e.g. 4)" 
                  className="input-field" 
                />
                <button 
                  onClick={() => {
                    if (!newTableNum) return;
                    setRestaurantTables([...restaurantTables, { id: `t-${Date.now()}`, number: newTableNum, capacity: parseInt(newTableCap), status: 'Available' }]);
                    setNewTableNum('');
                  }}
                  className="btn-primary"
                >
                  Create Node
                </button>
              </div>
            </div>

            <div className="grid-2" style={{ gap: '16px' }}>
              {restaurantTables.map((tab) => (
                <div key={tab.id} className="card" style={{ padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <strong style={{ fontSize: '15px' }}>Table #{tab.number}</strong>
                    <span style={{ display: 'block', fontSize: '12px', color: 'var(--text-secondary)', marginTop: '2px' }}>Capacity: {tab.capacity} covers</span>
                  </div>
                  <span className={`badge ${tab.status === 'Available' ? 'badge-success' : tab.status === 'Occupied' ? 'badge-danger' : 'badge-primary'}`} style={{ padding: '6px 12px' }}>
                    {tab.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB: RESERVATIONS (Restaurant) */}
        {activeTab === 'bookings' && activeCategory === 'restaurant' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }} className="animate-fade-in">
            <div>
              <h2 className="section-title">Reservations Log</h2>
              <p className="section-subtitle">Approved covers and reserved tables for today.</p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                { name: "Kabir G.", time: "8:45 PM", party: 4, table: "Table #3 (Terrace)" },
                { name: "Neha J.", time: "7:30 PM", party: 2, table: "Table #1 (Fireside)" }
              ].map((res, i) => (
                <div key={i} className="card" style={{ padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <strong style={{ fontSize: '14.5px' }}>{res.name}</strong>
                    <span style={{ fontSize: '12px', color: 'var(--text-tertiary)', marginLeft: '8px' }}>({res.party} guest covers)</span>
                    <span style={{ display: 'block', fontSize: '12px', color: 'var(--text-tertiary)', marginTop: '4px' }}>Allocated: {res.table}</span>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <strong>{res.time}</strong>
                    <span style={{ display: 'block', fontSize: '11px', color: 'var(--color-success)', fontWeight: 600, marginTop: '4px' }}>Confirmed</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB: STOCK INVENTORY (Pharmacy & Grocery & Electronics) */}
        {activeTab === 'stock' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }} className="animate-fade-in">
            {activeCategory === 'pharmacy' && (
              <>
                <div>
                  <h2 className="section-title">Stock & Reorder Log</h2>
                  <p className="section-subtitle">Pharmacy stock values and alert items.</p>
                </div>
                <div className="card" style={{ padding: '24px' }}>
                  <h3 style={{ fontSize: '14px', fontWeight: 800, marginBottom: '16px', color: '#e11d48' }}>Low Stock Alerts (Reorders recommended)</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-light)', paddingBottom: '8px' }}>
                      <span>Dolo 650 (strip of 15)</span>
                      <strong>32 strips remaining</strong>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-light)', paddingBottom: '8px' }}>
                      <span>Cetirizine Allergy Relief</span>
                      <strong>15 strips remaining</strong>
                    </div>
                  </div>
                  <button className="btn-primary" style={{ marginTop: '16px', fontSize: '12.5px' }}>Submit Reorder Sheet</button>
                </div>
              </>
            )}

            {activeCategory === 'garage' && (
              <>
                <div>
                  <h2 className="section-title">Mechanics Crew</h2>
                  <p className="section-subtitle">Manage mechanics roster, availability, and specialty logs.</p>
                </div>
                <div className="card" style={{ padding: '20px', marginBottom: '20px' }}>
                  <h3 style={{ fontSize: '14.5px', fontWeight: 800, marginBottom: '12px' }}>Register Mechanic</h3>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <input value={newMechName} onChange={(e) => setNewMechName(e.target.value)} placeholder="Mechanic Name" className="input-field" style={{ flex: 1 }} />
                    <input value={newMechSkill} onChange={(e) => setNewMechSkill(e.target.value)} placeholder="Skill Specialty" className="input-field" style={{ flex: 1 }} />
                    <button onClick={() => {
                      if (!newMechName) return;
                      setMechanics([...mechanics, { id: `m-${Date.now()}`, name: newMechName, skill: newMechSkill, status: 'Idle' }]);
                      setNewMechName('');
                    }} className="btn-primary">Add Crew</button>
                  </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {mechanics.map((m) => (
                    <div key={m.id} className="card" style={{ padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <strong style={{ fontSize: '14.5px' }}>{m.name}</strong>
                        <span style={{ display: 'block', fontSize: '12px', color: 'var(--text-secondary)', marginTop: '2px' }}>Specialty: {m.skill}</span>
                      </div>
                      <span className={`badge ${m.status === 'Idle' ? 'badge-success' : 'badge-primary'}`} style={{ padding: '6px 12px' }}>
                        {m.status}
                      </span>
                    </div>
                  ))}
                </div>
              </>
            )}

            {(activeCategory === 'grocery' || activeCategory === 'supermarket') && (
              <>
                <div>
                  <h2 className="section-title">Stock Inventory levels</h2>
                  <p className="section-subtitle">Monitor products shelf inventory and stock volumes.</p>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {bizCatalog.map((prod) => (
                    <div key={prod.id} className="card" style={{ padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <strong style={{ fontSize: '14.5px' }}>{prod.name}</strong>
                        <span style={{ display: 'block', fontSize: '12px', color: 'var(--text-tertiary)', marginTop: '2px' }}>Current Stock: {prod.stock} items</span>
                      </div>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button onClick={() => {
                          const updated = bizCatalog.map(p => p.id === prod.id ? { ...p, stock: p.stock + 50 } : p);
                          setBizCatalog(updated);
                          updateBusiness(myBusiness.id, { catalog: updated });
                        }} className="btn-secondary" style={{ padding: '6px 12px', fontSize: '11.5px' }}>Restock (+50)</button>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}

            {activeCategory === 'electronics' && (
              <>
                <div>
                  <h2 className="section-title">Warranty Tracker Node</h2>
                  <p className="section-subtitle">Validate warranty parameters by gadget serial keys.</p>
                </div>
                <div className="card" style={{ padding: '24px' }}>
                  <h3 style={{ fontSize: '14.5px', fontWeight: 800, marginBottom: '12px' }}>Verify Serial Number</h3>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <input placeholder="Enter Serial Key (e.g. SN-W910-449)" className="input-field" style={{ flex: 1 }} />
                    <button onClick={() => alert('Warranty Status: Active (10 months remaining)')} className="btn-primary">Query Node</button>
                  </div>
                  <div style={{ marginTop: '20px', fontSize: '12.5px', color: 'var(--text-tertiary)' }}>
                    <span>Quick reference: All premium headsets and adapters carry standard 1-year coverage from activation timestamp.</span>
                  </div>
                </div>
              </>
            )}
          </div>
        )}

        {/* TAB 6: CUSTOMERS LIST */}
        {activeTab === 'customers' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }} className="animate-fade-in">
            <div>
              <h2 className="section-title">Customer Contacts</h2>
              <p className="section-subtitle">Client interactions and details.</p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {[
                { name: "Jane Doe (Customer)", email: "customer@smartconnect.ai", orders: 12, value: "₹4,250" },
                { name: "Ananya Deshmukh", email: "ananya.d@gmail.com", orders: 4, value: "₹2,800" },
                { name: "Kabir Gupta", email: "kabir.g@outlook.com", orders: 9, value: "₹8,400" }
              ].map((cust, i) => (
                <div key={i} className="card" style={{ padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <strong style={{ fontSize: '14.5px' }}>{cust.name}</strong>
                    <span style={{ display: 'block', fontSize: '12px', color: 'var(--text-tertiary)', marginTop: '2px' }}>{cust.email}</span>
                  </div>
                  <div style={{ textAlign: 'right', fontSize: '13px' }}>
                    <span>Orders: <strong>{cust.orders}</strong></span>
                    <span style={{ display: 'block', fontSize: '12px', color: 'var(--text-tertiary)', marginTop: '4px' }}>Value: {cust.value}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 7: ANALYTICS */}
        {activeTab === 'analytics' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }} className="animate-fade-in">
            <div>
              <h2 className="section-title">Console Analytics</h2>
              <p className="section-subtitle">Storefront engagement, conversion ratios, and search metrics.</p>
            </div>

            <div className="grid-2" style={{ gap: '24px' }}>
              <div className="card" style={{ padding: '24px' }}>
                <h4 style={{ fontSize: '14.5px', fontWeight: 800, marginBottom: '12px' }}>Weekly Conversion Rates</h4>
                <div style={{ height: '140px', width: '100%', position: 'relative' }}>
                  <svg viewBox="0 0 300 100" width="100%" height="100%">
                    <path d="M 0 90 Q 75 60 150 40 T 300 12" fill="none" stroke="var(--color-primary)" strokeWidth="2.5" />
                    <line x1="0" y1="95" x2="300" y2="95" stroke="var(--border-primary)" />
                  </svg>
                </div>
              </div>

              <div className="card" style={{ padding: '24px' }}>
                <h4 style={{ fontSize: '14.5px', fontWeight: 800, marginBottom: '12px' }}>AI Bot Performance Analysis</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '12.5px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Avg Bot Response time:</span>
                    <strong>0.24 seconds</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Resolutions without human handover:</span>
                    <strong>94.2%</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Leads converted to active bookings:</span>
                    <strong>28%</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 8: REVIEWS */}
        {activeTab === 'reviews' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }} className="animate-fade-in">
            <div>
              <h2 className="section-title">Ratings & Reviews</h2>
              <p className="section-subtitle">Real-time user feedback left by visiting customers.</p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                { name: "Kabir G.", stars: 5, date: "Today", text: "Amazing and prompt service! The AI coordinator booked my slot in under 5 seconds." },
                { name: "Jane Doe", stars: 5, date: "Yesterday", text: "Highly recommend. Very accurate stock check for products." }
              ].map((rev, i) => (
                <div key={i} className="card" style={{ padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <strong style={{ fontSize: '14px' }}>{rev.name}</strong>
                    <div style={{ display: 'flex', gap: '2px', color: '#eab308' }}>
                      {[...Array(rev.stars)].map((_, idx) => (
                        <Star key={idx} size={13} fill="#eab308" color="#eab308" />
                      ))}
                    </div>
                  </div>
                  <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.4 }}>"{rev.text}"</p>
                  <span style={{ fontSize: '11px', color: 'var(--text-tertiary)' }}>Submitted: {rev.date}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 9: BUSINESS AI ASSISTANT */}
        {activeTab === 'ai-assistant' && (
          <div style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 140px)', gap: '16px' }} className="animate-fade-in">
            <div>
              <h2 className="section-title">Business Owner AI</h2>
              <p className="section-subtitle">Query inventory analytics, business reports, and staff assignments.</p>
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
                      maxWidth: '75%',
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
                    <span>AI Operator is compiling report...</span>
                  </div>
                )}
              </div>

              {/* Suggestions shortcuts */}
              {aiChatMsgs.length === 1 && (
                <div style={{ padding: '0 24px 16px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {[
                    "Provide inventory insights",
                    "Compile weekly sales analytics report",
                    "Suggest new catalog products",
                    "Analyze customer behavioral insights"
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
                  placeholder="Ask for stock replenishment lists, revenue analyses or suggestions..."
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
                  <span>Query</span>
                  <Send size={14} />
                </button>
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

export default Dashboard;
