import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { useDb } from './DbContext';

const AuthContext = createContext(null);

// Helper functions for base64 encoding/decoding to simulate real JWT structure
const base64UrlEncode = (str) => {
  try {
    return btoa(str).replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');
  } catch (e) {
    return str;
  }
};

const base64UrlDecode = (str) => {
  try {
    let base64 = str.replace(/-/g, '+').replace(/_/g, '/');
    while (base64.length % 4) {
      base64 += '=';
    }
    return atob(base64);
  } catch (e) {
    return str;
  }
};

// Simulated JWT creation
const createSimulatedJWT = (payload, secret = 'smartconnect_jwt_secret') => {
  const header = { alg: 'HS256', typ: 'JWT' };
  const encodedHeader = base64UrlEncode(JSON.stringify(header));
  const encodedPayload = base64UrlEncode(JSON.stringify(payload));
  const signature = base64UrlEncode(`${encodedHeader}.${encodedPayload}.${secret}`);
  return `${encodedHeader}.${encodedPayload}.${signature}`;
};

// Simulated JWT decode
const decodeSimulatedJWT = (token) => {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    const payloadStr = base64UrlDecode(parts[1]);
    return JSON.parse(payloadStr);
  } catch (e) {
    return null;
  }
};

// Password Strength Meter Helper
export const checkPasswordStrength = (password) => {
  if (!password) return { score: 0, label: 'Empty', color: '#94a3b8' };
  let score = 0;
  if (password.length >= 6) score += 1;
  if (password.length >= 10) score += 1;
  if (/[A-Z]/.test(password)) score += 1;
  if (/[0-9]/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password)) score += 1;

  if (score <= 1) return { score: 1, label: 'Weak', color: '#e11d48' }; // Rose
  if (score <= 3) return { score: 2, label: 'Moderate', color: '#ea580c' }; // Orange
  return { score: 3, label: 'Strong', color: '#059669' }; // Emerald
};

export const AuthProvider = ({ children }) => {
  const { businesses, addBusiness } = useDb();
  
  const [accessToken, setAccessToken] = useState(null);
  const [user, setUser] = useState(null); // Contains profile info: { id, email, role, name }
  const [loading, setLoading] = useState(true);
  const [rememberedEmail, setRememberedEmail] = useState('');
  
  // Session timeout simulation states (5 mins timeout, 45s warning)
  const [showTimeoutWarning, setShowTimeoutWarning] = useState(false);
  const [timeoutCountdown, setTimeoutCountdown] = useState(45);
  const [isTimedOut, setIsTimedOut] = useState(false);
  
  // Active Sessions
  const [activeSessions, setActiveSessions] = useState([
    { id: 'sess1', device: 'Chrome on Windows 11 (Current)', location: 'Bengaluru, India', active: true },
    { id: 'sess2', device: 'Safari on iPhone 15 Pro', location: 'Bengaluru, India', active: false },
    { id: 'sess3', device: 'Edge on macOS Sonoma', location: 'Mumbai, India', active: false }
  ]);

  const activityTimerRef = useRef(null);
  const countdownTimerRef = useRef(null);

  // Initialize and restore session on mount (session restore)
  const restoreSession = useCallback(() => {
    setLoading(true);
    const refreshToken = localStorage.getItem('smartconnect_refresh_token');
    const remembered = localStorage.getItem('smartconnect_remembered_email');
    if (remembered) {
      setRememberedEmail(remembered);
    }
    
    if (!refreshToken) {
      setLoading(false);
      return;
    }

    const payload = decodeSimulatedJWT(refreshToken);
    if (!payload || payload.exp * 1000 < Date.now()) {
      localStorage.removeItem('smartconnect_refresh_token');
      setAccessToken(null);
      setUser(null);
      setLoading(false);
      return;
    }

    // Issue new access token
    const newAccessTokenPayload = {
      id: payload.id,
      email: payload.email,
      role: payload.role || 'customer',
      name: payload.name || 'SmartConnect User',
      exp: Math.floor(Date.now() / 1000) + 15 * 60 // 15 mins
    };
    
    const newAccessToken = createSimulatedJWT(newAccessTokenPayload);
    setAccessToken(newAccessToken);
    setUser({
      id: payload.id,
      email: payload.email,
      role: payload.role || 'customer',
      name: payload.name || 'SmartConnect User'
    });
    setLoading(false);
  }, []);

  useEffect(() => {
    // Wait for businesses to prevent race condition
    if (businesses.length > 0) {
      restoreSession();
    } else {
      // If no businesses are seeded yet, check if there's any user in local storage to prevent infinite load
      const token = localStorage.getItem('smartconnect_refresh_token');
      if (!token) {
        setLoading(false);
      }
    }
  }, [businesses, restoreSession]);

  // Silent Refresh mechanism
  useEffect(() => {
    if (!accessToken) return;
    
    const decoded = decodeSimulatedJWT(accessToken);
    if (!decoded) return;

    const expiryTime = decoded.exp * 1000;
    const timeToRefresh = expiryTime - Date.now() - 30000; // Refresh 30s before expiration
    
    if (timeToRefresh <= 0) return;

    const timer = setTimeout(() => {
      const refreshToken = localStorage.getItem('smartconnect_refresh_token');
      if (refreshToken) {
        const refreshDecoded = decodeSimulatedJWT(refreshToken);
        if (refreshDecoded && refreshDecoded.exp * 1000 > Date.now()) {
          const newAccessPayload = {
            id: refreshDecoded.id,
            email: refreshDecoded.email,
            role: refreshDecoded.role,
            name: refreshDecoded.name,
            exp: Math.floor(Date.now() / 1000) + 15 * 60
          };
          const newAccess = createSimulatedJWT(newAccessPayload);
          setAccessToken(newAccess);
        }
      }
    }, timeToRefresh);

    return () => clearTimeout(timer);
  }, [accessToken]);

  // Inactivity timeout monitors
  const resetInactivityTimer = useCallback(() => {
    if (!user) return;
    
    // Clear existing timers
    if (activityTimerRef.current) clearTimeout(activityTimerRef.current);
    if (countdownTimerRef.current) clearInterval(countdownTimerRef.current);
    
    setShowTimeoutWarning(false);
    setTimeoutCountdown(45);
    setIsTimedOut(false);

    // Set warnings after 4 mins 15 seconds (255000 ms) of inactivity
    activityTimerRef.current = setTimeout(() => {
      setShowTimeoutWarning(true);
      
      // Start countdown timer
      countdownTimerRef.current = setInterval(() => {
        setTimeoutCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(countdownTimerRef.current);
            logoutDueToTimeout();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }, 255000); // 4m 15s. Total timeout = 5 mins.
  }, [user]);

  const logoutDueToTimeout = () => {
    logout();
    setIsTimedOut(true);
    setShowTimeoutWarning(false);
  };

  // Attach listener for activity events
  useEffect(() => {
    const handleActivity = () => {
      resetInactivityTimer();
    };

    if (user) {
      resetInactivityTimer();
      window.addEventListener('mousemove', handleActivity);
      window.addEventListener('keydown', handleActivity);
      window.addEventListener('scroll', handleActivity);
      window.addEventListener('click', handleActivity);
    }

    return () => {
      window.removeEventListener('mousemove', handleActivity);
      window.removeEventListener('keydown', handleActivity);
      window.removeEventListener('scroll', handleActivity);
      window.removeEventListener('click', handleActivity);
      if (activityTimerRef.current) clearTimeout(activityTimerRef.current);
      if (countdownTimerRef.current) clearInterval(countdownTimerRef.current);
    };
  }, [user, resetInactivityTimer]);

  // Strict role-aware authentication
  const login = (email, password, roleOverride = null, rememberMe = false) => {
    if (!email || !password || password.length < 4) {
      return { ok: false, error: 'Invalid email or password (min 4 characters).' };
    }

    const normalizedEmail = email.toLowerCase().trim();
    let authenticatedUser = null;
    const requestedRole = roleOverride || 'customer';

    if (requestedRole === 'customer') {
      if (normalizedEmail === 'customer@smartconnect.ai' || normalizedEmail === 'user@gmail.com') {
        authenticatedUser = {
          id: 'customer-user',
          email: normalizedEmail,
          role: 'customer',
          name: 'Jane Doe (Customer)'
        };
      } else {
        const storedCustomers = JSON.parse(localStorage.getItem('smartconnect_customer_accounts') || '[]');
        const customerAccount = storedCustomers.find((entry) => entry.email.toLowerCase() === normalizedEmail);
        if (customerAccount && customerAccount.password === password) {
          authenticatedUser = {
            id: customerAccount.id,
            email: customerAccount.email,
            role: 'customer',
            name: customerAccount.name || 'Customer User'
          };
        }
      }
    }

    if (!authenticatedUser && requestedRole === 'business') {
      const stored = localStorage.getItem('smartconnect_businesses');
      const activeList = stored ? JSON.parse(stored) : businesses;
      const business = activeList.find((entry) => entry.email.toLowerCase() === normalizedEmail);

      if (business) {
        const expectedPassword = business.password || 'demo1234';
        if (expectedPassword === password) {
          authenticatedUser = {
            id: business.id,
            email: business.email,
            role: 'business',
            name: business.name
          };
        } else {
          return { ok: false, error: 'Incorrect password for this business account.' };
        }
      }
    }

    if (!authenticatedUser) {
      return { ok: false, error: 'No matching account found for the selected role.' };
    }

    const accessPayload = {
      ...authenticatedUser,
      exp: Math.floor(Date.now() / 1000) + 15 * 60
    };

    const refreshPayload = {
      ...authenticatedUser,
      exp: Math.floor(Date.now() / 1000) + 7 * 24 * 60 * 60
    };

    const access = createSimulatedJWT(accessPayload);
    const refresh = createSimulatedJWT(refreshPayload);

    localStorage.setItem('smartconnect_refresh_token', refresh);

    if (rememberMe) {
      localStorage.setItem('smartconnect_remembered_email', normalizedEmail);
      setRememberedEmail(normalizedEmail);
    } else {
      localStorage.removeItem('smartconnect_remembered_email');
      setRememberedEmail('');
    }

    setAccessToken(access);
    setUser(authenticatedUser);

    return { ok: true, user: authenticatedUser };
  };

  const register = (formData) => {
    const role = formData.role || 'business';

    if (!formData.email || !formData.password || formData.password.length < 4) {
      return { ok: false, error: 'Please fill in all fields (password min 4 characters).' };
    }

    if (role === 'customer') {
      const nextCustomer = {
        id: `customer-${Date.now()}`,
        name: formData.name || 'New Customer',
        email: formData.email.toLowerCase().trim(),
        password: formData.password
      };

      const existingCustomers = JSON.parse(localStorage.getItem('smartconnect_customer_accounts') || '[]');
      const exists = existingCustomers.find((entry) => entry.email.toLowerCase() === nextCustomer.email);
      if (exists) {
        return { ok: false, error: 'An account with that customer email already exists.' };
      }

      existingCustomers.push(nextCustomer);
      localStorage.setItem('smartconnect_customer_accounts', JSON.stringify(existingCustomers));
      return login(nextCustomer.email, nextCustomer.password, 'customer', true);
    }

    if (!formData.name || !formData.category) {
      return { ok: false, error: 'Please fill in all fields (password min 4 characters).' };
    }

    const stored = localStorage.getItem('smartconnect_businesses');
    const activeList = stored ? JSON.parse(stored) : businesses;
    const exists = activeList.find((entry) => entry.email.toLowerCase() === formData.email.toLowerCase());
    if (exists) {
      exists.password = formData.password;
      exists.category = formData.category;
      exists.name = formData.name;
      const updatedList = activeList.map((entry) => entry.id === exists.id ? exists : entry);
      localStorage.setItem('smartconnect_businesses', JSON.stringify(updatedList));
      return login(formData.email, formData.password, 'business', true);
    }

    const id = formData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const finalId = activeList.some((entry) => entry.id === id) ? `${id}-${Date.now().toString().slice(-4)}` : id;

    // Auto-generate category specific defaults for visual and catalog personalization
    const defaults = {
      restaurant: {
        tagline: "Modern culinary experience, made for sharing.",
        logo: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=120&h=120",
        images: ["https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=640&h=420"],
        deliveryAvailable: true,
        reservationsOpen: true,
        catalog: [
          { id: 1, name: "Butter Chicken", unit: "full serving", price: 420, available: true, stock: 40, tags: ["chicken", "curry"] },
          { id: 2, name: "Paneer Tikka", unit: "6 pieces", price: 320, available: true, stock: 25, tags: ["paneer", "starter"] },
          { id: 3, name: "Garlic Naan", unit: "1 piece", price: 65, available: true, stock: 500, tags: ["bread"] }
        ],
        faqs: [
          { q: "Do you have outdoor seating?", a: "Yes, we have beautiful rooftop dining available." },
          { q: "Do you provide delivery?", a: "Yes! Home delivery is active within a 5km radius." }
        ],
        slots: []
      },
      pharmacy: {
        tagline: "Your neighborhood health and prescription partner.",
        logo: "https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&q=80&w=120&h=120",
        images: ["https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=640&h=420"],
        deliveryAvailable: true,
        reservationsOpen: false,
        catalog: [
          { id: 1, name: "Paracetamol 500mg", unit: "strip of 10", price: 22, available: true, stock: 200, tags: ["pain", "fever"] },
          { id: 2, name: "Dolo 650", unit: "strip of 15", price: 32, available: true, stock: 120, tags: ["fever", "pain relief"] }
        ],
        faqs: [
          { q: "Do you accept prescriptions online?", a: "Yes, you can upload prescription photos directly in the RxBot chat assistant." },
          { q: "Do you deliver today?", a: "Orders placed before 8 PM are delivered within 45 minutes." }
        ],
        slots: []
      },
      salon: {
        tagline: "Look good, feel better. Professional grooming & styling.",
        logo: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=120&h=120",
        images: ["https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=640&h=420"],
        deliveryAvailable: false,
        reservationsOpen: true,
        catalog: [
          { id: 1, name: "Haircut & Styling (Unisex)", unit: "45 min", price: 499, available: true, stock: 5, tags: ["haircut", "styling"] },
          { id: 2, name: "Detoxifying Classic Facial", unit: "60 min", price: 1200, available: true, stock: 3, tags: ["facial", "skincare"] }
        ],
        faqs: [
          { q: "Do you accept walk-ins?", a: "Yes, but we strongly advise reserving a slot using the booking planner." },
          { q: "What hair brands do you use?", a: "We exclusively use professional-grade L'Oreal and Kerastase products." }
        ],
        slots: ["10:30 AM", "12:00 PM", "02:30 PM", "04:00 PM", "05:30 PM", "07:00 PM"]
      },
      garage: {
        tagline: "Certified vehicle servicing, diagnostic checkups, & mechanical repairs.",
        logo: "https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&q=80&w=120&h=120",
        images: ["https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&q=80&w=640&h=420"],
        deliveryAvailable: true,
        reservationsOpen: true,
        catalog: [
          { id: 1, name: "Synthetic Oil Change Pack", unit: "Service check", price: 2499, available: true, stock: 20, tags: ["oil", "engine"] },
          { id: 2, name: "Front Brake Pads Replacement", unit: "Front set", price: 3499, available: true, stock: 8, tags: ["brakes", "repair"] }
        ],
        faqs: [
          { q: "Do you offer free pickup & drop?", a: "Yes, free pickup is provided within an 8km workshop radius." }
        ],
        slots: ["09:00 AM", "11:00 AM", "01:30 PM", "03:30 PM"]
      },
      clinic: {
        tagline: "Dedicated clinical consultation & specialist medical care.",
        logo: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=120&h=120",
        images: ["https://images.unsplash.com/photo-1586773860418-d3b3da9663d5?auto=format&fit=crop&q=80&w=640&h=420"],
        deliveryAvailable: false,
        reservationsOpen: true,
        catalog: [
          { id: 1, name: "General Physician Consult", unit: "1 consultation", price: 500, available: true, stock: 50, tags: ["general", "doctor"] },
          { id: 2, name: "Full Body Checkup Panel", unit: "Complete checkup", price: 2999, available: true, stock: 10, tags: ["diagnostics"] }
        ],
        faqs: [
          { q: "Do you accept insurance?", a: "Yes! cashless claims are accepted for major corporate insurance TPAs." }
        ],
        slots: ["09:30 AM", "10:30 AM", "11:30 AM", "02:30 PM"]
      },
      bakery: {
        tagline: "Fresh daily breads, celebration cakes, and morning pastries.",
        logo: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=120&h=120",
        images: ["https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=640&h=420"],
        deliveryAvailable: true,
        reservationsOpen: false,
        catalog: [
          { id: 1, name: "Chocolate Truffle Cake", unit: "1 Kg", price: 850, available: true, stock: 15, tags: ["cake", "dessert"] },
          { id: 2, name: "Sourdough Bread Boule", unit: "1 loaf", price: 150, available: true, stock: 30, tags: ["bread", "fresh"] }
        ],
        faqs: [
          { q: "Do you take orders for custom cakes?", a: "Yes, custom theme requests can be booked 24 hours in advance." }
        ],
        slots: []
      },
      gym: {
        tagline: "Supercharge your physical goals with elite gear & trainers.",
        logo: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=120&h=120",
        images: ["https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=640&h=420"],
        deliveryAvailable: false,
        reservationsOpen: true,
        catalog: [
          { id: 1, name: "Monthly Gym Pass", unit: "1 month", price: 2000, available: true, stock: 100, tags: ["pass"] },
          { id: 2, name: "Personal Coaching Session", unit: "12 classes", price: 6500, available: true, stock: 10, tags: ["coaching"] }
        ],
        faqs: [
          { q: "Are steam baths included?", a: "Yes, steam changing rooms are free for members." }
        ],
        slots: ["06:00 AM", "07:30 AM", "05:30 PM", "07:00 PM"]
      },
      grocery: {
        tagline: "Fresh grocery and organic daily essentials delivered to your door.",
        logo: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=120&h=120",
        images: ["https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&q=80&w=640&h=420"],
        deliveryAvailable: true,
        reservationsOpen: false,
        catalog: [
          { id: 1, name: "Organic Whole Milk", unit: "1 Liter", price: 65, available: true, stock: 120, tags: ["dairy", "fresh", "milk"] },
          { id: 2, name: "Fresh Apple Gala", unit: "1 Kg Pack", price: 180, available: true, stock: 90, tags: ["fruit", "fresh", "apple"] },
          { id: 3, name: "Whole Grain Bread", unit: "400g loaf", price: 45, available: true, stock: 80, tags: ["bakery", "bread"] }
        ],
        faqs: [
          { q: "Is delivery active now?", a: "Yes, our instant grocery dispatch delivers within 2 hours in a 5km radius." },
          { q: "Are vegetables organic?", a: "We source our vegetables from local certified organic farms daily." }
        ],
        slots: []
      },
      electronics: {
        tagline: "Your destination for premium gadgets, accessories, and certified repairs.",
        logo: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=120&h=120",
        images: ["https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&q=80&w=640&h=420"],
        deliveryAvailable: true,
        reservationsOpen: true,
        catalog: [
          { id: 1, name: "Wireless ANC Headphones", unit: "1 unit", price: 4999, available: true, stock: 35, tags: ["audio", "bluetooth", "gadget"] },
          { id: 2, name: "Smart Fitness Watch v3", unit: "1 unit", price: 3499, available: true, stock: 50, tags: ["wearable", "smartwatch", "gadget"] },
          { id: 3, name: "Type-C Fast Charging Hub", unit: "1 unit", price: 999, available: true, stock: 100, tags: ["accessory", "charger"] }
        ],
        faqs: [
          { q: "What warranty do you offer?", a: "All electronic devices carry a 1-year store warranty and official manufacturer support." },
          { q: "Do you repair broken screens?", a: "Yes, our certified mechanics handle screen and battery replacements on-site." }
        ],
        slots: ["Express Repair Slot", "Standard Diagnostic Slot", "Premium Consultation Slot"]
      }
    };

    const categorySelected = formData.category || 'restaurant';
    const config = defaults[categorySelected] || defaults.restaurant;

    const newBusiness = {
      id: finalId,
      name: formData.name,
      category: categorySelected,
      tagline: config.tagline,
      password: formData.password,
      rating: 5.0,
      reviews: 1,
      address: formData.address || 'Address not specified',
      phone: formData.phone || 'Phone not specified',
      email: formData.email,
      logo: config.logo,
      images: config.images,
      workingHours: [
        { day: 'Mon - Sat', hours: '9:00 AM - 9:00 PM' },
        { day: 'Sunday', hours: 'Closed' }
      ],
      socials: { instagram: '', facebook: '', whatsapp: '' },
      deliveryAvailable: config.deliveryAvailable,
      reservationsOpen: config.reservationsOpen,
      catalog: config.catalog,
      faqs: config.faqs,
      slots: config.slots
    };

    addBusiness(newBusiness);

    // Auto log in after register
    return login(formData.email, formData.password, 'business', true);
  };

  const logout = () => {
    localStorage.removeItem('smartconnect_refresh_token');
    setAccessToken(null);
    setUser(null);
    setShowTimeoutWarning(false);
    setIsTimedOut(false);
  };

  const logoutAllDevices = () => {
    setActiveSessions([
      { id: 'sess1', device: 'Chrome on Windows 11 (Current)', location: 'Bengaluru, India', active: true }
    ]);
    logout();
  };

  // Simulated Forgot Password OTP flow
  const sendPasswordResetEmail = (email) => {
    return { ok: true, message: 'A password reset code has been sent to your email.' };
  };

  const resetPasswordWithCode = (email, code, newPassword) => {
    if (code !== '123456') {
      return { ok: false, error: 'Invalid verification code. Use default code: 123456' };
    }
    return { ok: true };
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      accessToken, 
      loading, 
      login, 
      register, 
      logout,
      logoutAllDevices,
      rememberedEmail,
      sendPasswordResetEmail,
      resetPasswordWithCode,
      activeSessions,
      showTimeoutWarning,
      timeoutCountdown,
      isTimedOut,
      setIsTimedOut,
      resetInactivityTimer
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
