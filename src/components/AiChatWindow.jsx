import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useDb, CATEGORIES } from '../context/DbContext';
import { 
  Send, Calendar, Clock, Sparkles, Building, AlertCircle, 
  Check, Mic, Paperclip, Image as ImageIcon, Pin, History, 
  Volume2, AlertTriangle, FileText, Compass, ChevronRight,
  TrendingUp, Star, Users, MapPin, ShieldCheck, Heart, Coffee, Pill, Search
} from 'lucide-react';

const AiChatWindow = ({ business, onClose, embedded = false }) => {
  const { businesses } = useDb();
  const [currentBusiness, setCurrentBusiness] = useState(business || null);
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const [bizSearchQuery, setBizSearchQuery] = useState('');

  // Filter businesses list for standalone selector
  const filteredBizForSelection = useMemo(() => {
    if (!bizSearchQuery.trim()) return businesses;
    const q = bizSearchQuery.toLowerCase();
    return businesses.filter(b => 
      b.name.toLowerCase().includes(q) || 
      b.category.toLowerCase().includes(q) ||
      (CATEGORIES.find(c => c.id === b.category)?.name || '').toLowerCase().includes(q)
    );
  }, [businesses, bizSearchQuery]);
  
  // Advanced features states
  const [isTyping, setIsTyping] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [pinnedChats, setPinnedChats] = useState(['medicare-pharmacy']);
  const [recentChats, setRecentChats] = useState(['spice-route-restaurant', 'glow-salon-spa']);

  const chatScrollRef = useRef(null);

  // Category specific UI widget states (inside chat)
  const [bookingDetails, setBookingDetails] = useState({ date: '', slot: '' });
  const [showBookingFormId, setShowBookingFormId] = useState(null);
  
  // Garage Diagnosis checklist
  const [garageDiagnosis, setGarageDiagnosis] = useState({ brakes: false, engineLight: false, oilChange: false, ac: false });
  // Gym planner
  const [gymGoal, setGymGoal] = useState('strength');
  // Cleaning calculator
  const [cleaningArea, setCleaningArea] = useState(1200);
  const [cleaningRooms, setCleaningRooms] = useState(2);
  // Real Estate mortgage
  const [homePrice, setHomePrice] = useState(9500000);
  const [downPayment, setDownPayment] = useState(2000000);
  const [loanInterest, setLoanInterest] = useState(8.5);

  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  useEffect(() => {
    if (business) {
      setCurrentBusiness(business);
    }
  }, [business]);

  // Handle business change - Load personality greeting
  useEffect(() => {
    if (currentBusiness) {
      const greeting = getAiGreeting(currentBusiness.category, currentBusiness.name);
      setMessages([
        {
          id: 'welcome',
          role: 'ai',
          text: greeting.text,
          quickReplies: greeting.quickReplies,
          timestamp: new Date()
        }
      ]);
      
      // Update recents
      if (!recentChats.includes(currentBusiness.id) && !pinnedChats.includes(currentBusiness.id)) {
        setRecentChats(prev => [currentBusiness.id, ...prev.slice(0, 3)]);
      }
    } else {
      setMessages([]);
    }
    setShowBookingFormId(null);
    setUploadedFile(null);
  }, [currentBusiness]);

  // AI Persona & Greeting configurations
  const getAiGreeting = (category, businessName) => {
    switch (category) {
      case 'restaurant':
        return {
          text: `Bonjour! Welcome to ${businessName}. 🍽️ I am your Gourmet Concierge. I can recommend table bookings, show today's chef specials, details of dietary filters, or arrange food pairings. What are you craving today?`,
          quickReplies: ["Show today's menu", "Book a table", "Dietary options", "Recommend food pairing"]
        };
      case 'pharmacy':
        return {
          text: `Hello, I'm RxBot, your virtual apothecary at ${businessName}. 💊 I can verify medicine stock, set dosage reminders, and process prescription photo uploads. (Please upload prescriptions for prescription-only medicines)`,
          quickReplies: ["Check Paracetamol stock", "Dosage Reminders", "Upload Prescription", "Do you deliver?"]
        };
      case 'hospital':
        return {
          text: `Welcome to ${businessName} Clinical Care Assistant. 🩺 I can help you search medical departments, check OPD schedules, find doctors, or book appointments. For emergencies, please call +91 80 4400 1234 directly.`,
          quickReplies: ["Find doctor", "OPD schedules", "Hospital Departments", "Do you accept insurance?"]
        };
      case 'garage':
        return {
          text: `Hey! I'm GearBot, your diagnostic expert at ${businessName}. 🔧 Tell me what's wrong with your vehicle, check our mechanical repairs catalog, or run our auto diagnosis checklist below to get instant quotes.`,
          quickReplies: ["Run vehicle diagnosis", "Book oil service", "Do you offer pickup?", "Working hours"]
        };
      case 'salon':
        return {
          text: `Hi gorgeous! Welcome to ${businessName}'s Style Assistant. 💅 Let me help you select premium grooming services, find stylists, view hairstyle guides, or book slots. Let's schedule your pampering session!`,
          quickReplies: ["Styling menu & prices", "Book a slot", "Hairstyle suggestions", "Grooming specials"]
        };
      case 'gym':
        return {
          text: `Welcome to ${businessName}. 🏋️ I am FlexBot, your fitness advisor. I can check membership passes, details of class schedules, match personal trainers, or build a custom routine! What is your fitness goal?`,
          quickReplies: ["Membership plans", "Workout routine planner", "Class schedules", "Personal trainers"]
        };
      case 'cleaning':
        return {
          text: `Hello! I'm SweepBot, your quoting assistant at ${businessName}. 🧹 I can calculate cleaning package prices, outline deep cleaning service lists, and schedule bookings. Let's make your place sparkle!`,
          quickReplies: ["Calculate cleaning quote", "Book home deep cleaning", "Eco-friendly options", "What's included?"]
        };
      case 'retail':
        return {
          text: `Welcome to ${businessName}. 🛍️ I'm ShopBot. I can lookup stock levels, search catalogs, suggest items, or explain return guidelines. How can I help you shop today?`,
          quickReplies: ["Browse collection", "Organic Tee details", "Return guidelines", "Store directions"]
        };
      case 'electronics':
        return {
          text: `Hello! Welcome to ${businessName} tech workspace. 💻 I am TechBot. Ask me about gadgets specifications, repair service slots, or trade-in valuations. How can I resolve your tech query?`,
          quickReplies: ["SmartPro Earbuds specs", "Screen replacement price", "Book a repair slot", "Extended warranty"]
        };
      case 'education':
        return {
          text: `Greetings! I am EduBot at ${businessName}. 🎓 I can match tutors, display conceptual course modules, and arrange free 45-minute trial classes. What subject would you like to master?`,
          quickReplies: ["Course list", "Book physics trial class", "Find personal tutor", "SAT prep schedule"]
        };
      case 'hotel':
        return {
          text: `Welcome to ${businessName} Concierge. 🏨 I'm InnBot. I can check room availability, display luxury suites amenities, book spa services, and detail checkout slots. How may I optimize your stay?`,
          quickReplies: ["Show rooms & suites", "Book executive room", "Spa packages", "Checkout timings"]
        };
      case 'travel':
        return {
          text: `Hello traveler! I am TripBot at ${businessName}. ✈️ Let's design your adventure! I can suggest weekend tour packages, build custom day-by-day itineraries, and check departure dates. Where are we heading next?`,
          quickReplies: ["Weekend tours list", "Build Coorg itinerary", "Cancellation guidelines", "Ooty package price"]
        };
      case 'realestate':
        return {
          text: `Welcome to ${businessName}. 🏠 I'm PropBot. I can recommend residential flat listings, calculate monthly mortgage EMIs, and book virtual video walkthroughs. Let's find your dream space!`,
          quickReplies: ["Calculate mortgage EMI", "Luxury villa details", "Book video site tour", "Offices for rent"]
        };
      default:
        return {
          text: `Hello! How can I assist you with ${businessName} today? I can share contact details, timings, services, and handle slots bookings.`,
          quickReplies: ["Show services", "Working hours", "Address details"]
        };
    }
  };

  // Category specific AI engine responses
  const runAIEngine = (text) => {
    const query = text.toLowerCase();
    const catalog = currentBusiness.catalog || [];
    const faqs = currentBusiness.faqs || [];

    // General answers (always fallback)
    if (query.includes('hour') || query.includes('timing') || query.includes('open')) {
      const hoursText = currentBusiness.workingHours.map(h => `${h.day}: ${h.hours}`).join(', ');
      return { text: `We are open during the following hours: ${hoursText}.` };
    }
    if (query.includes('address') || query.includes('location') || query.includes('where')) {
      return { text: `We are located at: **${currentBusiness.address}**. You can call us at ${currentBusiness.phone} for directions.` };
    }
    if (query.includes('delivery')) {
      return { text: currentBusiness.deliveryAvailable ? `Yes! We offer home delivery. Average turnaround is 45 minutes.` : `We do not offer home delivery. However, in-store pickup is active.` };
    }

    // Specialized category workflows
    switch (currentBusiness.category) {
      case 'restaurant':
        if (query.includes('menu') || query.includes('craving') || query.includes('dish') || query.includes('eat')) {
          return {
            text: `Here are our trending gourmet dishes. Let me know if you would like dietary details or food pairings!`,
            items: catalog,
            quickReplies: ["Recommend food pairing", "Book a table"]
          };
        }
        if (query.includes('pairing') || query.includes('wine') || query.includes('pair')) {
          return {
            text: `🍷 **Sommelier Pairing Suggestion:**\n\n- Our premium **Butter Chicken** pairs perfectly with our crisp Garlic Naan and a light red wine.\n- If you prefer vegetarian, our tandoori **Paneer Tikka** is best complemented by mint chutney and sparkling soda.`,
            quickReplies: ["Book a table", "Show today's menu"]
          };
        }
        if (query.includes('book') || query.includes('reserv') || query.includes('table') || query.includes('seat')) {
          const formId = `rest-${Math.random().toString(36).slice(2)}`;
          setShowBookingFormId(formId);
          return {
            text: `Our tables fill up quickly. Choose your date and time using our gourmet table scheduler below:`,
            isBookingTrigger: true,
            bookingFormId: formId
          };
        }
        break;

      case 'pharmacy':
        if (query.includes('stock') || query.includes('paracetamol') || query.includes('dolo') || query.includes('medicine')) {
          return {
            text: `I've checked our database. Here is the stock and price list of matching medicines:`,
            items: catalog,
            quickReplies: ["Upload Prescription", "Do you deliver?"]
          };
        }
        if (query.includes('reminder') || query.includes('dosage') || query.includes('remind')) {
          return {
            text: `I can set up a dosage schedule for you. Please enter the details in the builder widget below:`,
            customWidget: 'dosage'
          };
        }
        if (query.includes('prescription') || query.includes('upload') || query.includes('upload prescription')) {
          return {
            text: `⚠️ **Prescription Notice:** Certain antibiotics, sleep aids, and painkillers require a valid prescription. Please upload a clear photo or PDF using the attachment icon below.`,
            customWidget: 'prescription_upload'
          };
        }
        break;

      case 'hospital':
        if (query.includes('find doctor') || query.includes('doctor') || query.includes('physician') || query.includes('pediatric')) {
          return {
            text: `We have expert physicians and pediatricians available. Browse doctor slots and departments:`,
            customWidget: 'doctor_schedule',
            quickReplies: ["Do you accept insurance?", "OPD schedules"]
          };
        }
        if (query.includes('department') || query.includes('navigation') || query.includes('floor')) {
          return {
            text: `🏢 **Apex Healthcare Directory:**\n- **Ground Floor:** Emergency Room, Diagnostics Lab, Pharmacy.\n- **1st Floor:** General Outpatient Clinics (OPD), Pediatrics.\n- **2nd Floor:** ICU, Cardiology, Operating Theatres.`,
            quickReplies: ["Find doctor", "OPD schedules"]
          };
        }
        if (query.includes('insurance') || query.includes('card') || query.includes('cashless')) {
          return {
            text: `Yes! We offer cashless claims. We are empaneled with: HDFC Ergo, ICICI Lombard, Star Health, Max Bupa, and major corporate TPAs.`,
            quickReplies: ["Find doctor", "OPD schedules"]
          };
        }
        break;

      case 'garage':
        if (query.includes('diagnosis') || query.includes('diagnose') || query.includes('wrong') || query.includes('check')) {
          return {
            text: `Let's diagnose your car. Select your symptoms in our diagnostic console to calculate an instant repair estimate:`,
            customWidget: 'garage_diagnose'
          };
        }
        if (query.includes('oil') || query.includes('servicing') || query.includes('brakes')) {
          return {
            text: `Here is a list of our standard vehicle tuning packages and parts replacements:`,
            items: catalog,
            quickReplies: ["Run vehicle diagnosis", "Book oil service"]
          };
        }
        break;

      case 'salon':
        if (query.includes('style') || query.includes('haircut') || query.includes('hairstyle') || query.includes('consult')) {
          return {
            text: `Let's find the best cut for you. Try our hairstyle visual consultation picker below:`,
            customWidget: 'salon_consult'
          };
        }
        if (query.includes('price') || query.includes('menu') || query.includes('service')) {
          return {
            text: `Here are our trending grooming services. All packages include styling consultations:`,
            items: catalog,
            quickReplies: ["Book a slot", "Hairstyle suggestions"]
          };
        }
        break;

      case 'gym':
        if (query.includes('workout') || query.includes('routine') || query.includes('planner') || query.includes('plan')) {
          return {
            text: `Let's build a routine. Select your goals in the fitness routine planner below:`,
            customWidget: 'gym_plan'
          };
        }
        if (query.includes('membership') || query.includes('prices') || query.includes('pass')) {
          return {
            text: `Here are our membership packages. Corporate discounts are available:`,
            items: catalog,
            quickReplies: ["Workout routine planner", "Class schedules"]
          };
        }
        break;

      case 'cleaning':
        if (query.includes('quote') || query.includes('calculator') || query.includes('estimate') || query.includes('much')) {
          return {
            text: `Enter your apartment size and rooms to calculate an instant cleaning quotation:`,
            customWidget: 'cleaning_calc'
          };
        }
        break;

      case 'realestate':
        if (query.includes('mortgage') || query.includes('emi') || query.includes('calculate')) {
          return {
            text: `Determine your monthly home loan installments. Modify parameters in our mortgage calculator:`,
            customWidget: 'mortgage_calc'
          };
        }
        if (query.includes('listings') || query.includes('flat') || query.includes('villa') || query.includes('property')) {
          return {
            text: `Here are our premium active real estate listings. Virtual tours are available:`,
            items: catalog,
            quickReplies: ["Calculate mortgage EMI", "Book video site tour"]
          };
        }
        break;

      case 'travel':
        if (query.includes('itinerary') || query.includes('coorg') || query.includes('day')) {
          return {
            text: `Here is our popular Coorg Tour itinerary outline. Let me know if you would like custom adjustments:`,
            customWidget: 'travel_itinerary',
            quickReplies: ["Weekend tours list", "Ooty package price"]
          };
        }
        break;
    }

    // Default matching FAQ or search catalog
    const matchedFaq = faqs.find(f => query.includes(f.q.toLowerCase()) || f.q.toLowerCase().split(' ').some(w => w.length > 4 && query.includes(w)));
    if (matchedFaq) {
      return { text: matchedFaq.a };
    }

    // Catalog matches
    const matches = catalog.filter(c => query.includes(c.name.toLowerCase()) || c.tags.some(t => query.includes(t.toLowerCase())));
    if (matches.length > 0) {
      const matchText = matches.map(m => {
        const availability = m.available && m.stock > 0 ? `in stock (${m.stock} available)` : `out of stock`;
        return `- **${m.name}** (${m.unit || 'unit'}): **₹${m.price}** — ${availability}`;
      }).join('\n');

      return {
        text: `I've checked our active storefront database. Here are the items matching your inquiry along with their prices and stock availability:\n\n${matchText}`,
        items: matches
      };
    }

    // Fallback
    return {
      text: `I'm not fully sure how to respond to that. You can ask about our catalog items, pricing, operating hours, check stock levels, or book an appointment directly.`,
      quickReplies: ["Working hours", "Show catalog", "Book appointment"]
    };
  };

  const handleSendMessage = async (textToSend) => {
    const text = textToSend || inputText;
    if (!text.trim() || !currentBusiness) return;

    const userMsg = {
      id: Math.random().toString(36).slice(2),
      role: 'user',
      text: text,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          businessId: currentBusiness?.id,
          message: text,
        }),
      });

      const payload = await response.json();
      const aiText = payload.reply || 'I am here to help with your storefront query.';
      const aiMsg = {
        id: Math.random().toString(36).slice(2),
        role: 'ai',
        text: '',
        fullText: aiText,
        items: payload.items || [],
        quickReplies: payload.suggestions || [],
        isBookingTrigger: false,
        bookingFormId: null,
        customWidget: null,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, aiMsg]);
      setIsTyping(false);

      let currentLen = 0;
      const interval = setInterval(() => {
        currentLen += 15;
        setMessages(prev => prev.map(m => {
          if (m.id === aiMsg.id) {
            return { ...m, text: aiText.slice(0, currentLen) };
          }
          return m;
        }));

        if (currentLen >= aiText.length) {
          clearInterval(interval);
        }
      }, 30);
    } catch (error) {
      const fallbackResponse = runAIEngine(text);
      const aiMsg = {
        id: Math.random().toString(36).slice(2),
        role: 'ai',
        text: '',
        fullText: fallbackResponse.text,
        items: fallbackResponse.items || [],
        quickReplies: fallbackResponse.quickReplies || [],
        isBookingTrigger: fallbackResponse.isBookingTrigger || false,
        bookingFormId: fallbackResponse.bookingFormId || null,
        customWidget: fallbackResponse.customWidget || null,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, aiMsg]);
      setIsTyping(false);

      let currentLen = 0;
      const interval = setInterval(() => {
        currentLen += 15;
        setMessages(prev => prev.map(m => {
          if (m.id === aiMsg.id) {
            return { ...m, text: fallbackResponse.text.slice(0, currentLen) };
          }
          return m;
        }));

        if (currentLen >= fallbackResponse.text.length) {
          clearInterval(interval);
        }
      }, 30);
    }
  };

  // Voice Input Simulation
  const handleVoiceInput = () => {
    if (isRecording) {
      setIsRecording(false);
      return;
    }
    
    setIsRecording(true);
    // Simulate recording for 2.5 seconds, then output a transcription based on category
    setTimeout(() => {
      let transcription = '';
      switch (currentBusiness?.category) {
        case 'restaurant': transcription = "Do you have any tables open today?"; break;
        case 'pharmacy': transcription = "Verify stock of Paracetamol 500mg"; break;
        case 'hospital': transcription = "Search specialist doctors OPD schedules"; break;
        case 'garage': transcription = "Start vehicle diagnostic checkup"; break;
        case 'cleaning': transcription = "Estimate deep cleaning quotation"; break;
        default: transcription = "Show catalog pricing list";
      }
      setInputText(transcription);
      setIsRecording(false);
    }, 2500);
  };

  // Upload simulation
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploadedFile({
      name: file.name,
      type: file.type.startsWith('image/') ? 'image' : 'doc',
      size: (file.size / 1024).toFixed(1) + ' KB'
    });

    // Add upload indicator in chat
    const userMsg = {
      id: Math.random().toString(36).slice(2),
      role: 'user',
      text: `📎 Sent file: ${file.name} (${(file.size / 1024).toFixed(1)} KB)`,
      isAttachment: true,
      fileName: file.name,
      fileType: file.type.startsWith('image/') ? 'image' : 'doc',
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMsg]);
    setIsTyping(true);

    setTimeout(() => {
      setMessages(prev => [
        ...prev,
        {
          id: Math.random().toString(36).slice(2),
          role: 'ai',
          text: `📄 **File attachment processed successfully.** I have scanned "${file.name}". \n\nI will review this document to coordinate with your queries. What would you like me to do?`,
          quickReplies: ["Verify details", "Do you deliver?"],
          timestamp: new Date()
        }
      ]);
      setIsTyping(false);
    }, 1200);
  };

  // Booking submit helper
  const handleBookingSubmit = (e) => {
    e.preventDefault();
    if (!bookingDetails.date || !bookingDetails.slot) return;

    const newBooking = {
      id: `bk-${Math.random().toString(36).slice(2)}`,
      businessId: currentBusiness.id,
      businessName: currentBusiness.name,
      date: bookingDetails.date,
      slot: bookingDetails.slot,
      status: 'pending',
      timestamp: new Date().toISOString()
    };

    const storedBookings = localStorage.getItem('smartconnect_bookings');
    const bookingsList = storedBookings ? JSON.parse(storedBookings) : [];
    bookingsList.push(newBooking);
    localStorage.setItem('smartconnect_bookings', JSON.stringify(bookingsList));

    setShowBookingFormId(null);
    setBookingDetails({ date: '', slot: '' });

    setIsTyping(true);
    setTimeout(() => {
      setMessages(prev => [
        ...prev,
        {
          id: Math.random().toString(36).slice(2),
          role: 'ai',
          text: `🎉 **Booking Request Received!** I've scheduled **${newBooking.slot}** on **${newBooking.date}** for verification. You will receive an alert once approved.`,
          isSuccess: true,
          timestamp: new Date()
        }
      ]);
      setIsTyping(false);
    }, 800);
  };

  // Render Custom UI Widgets inside Chat Bubbles
  const renderCustomWidget = (widgetName) => {
    switch (widgetName) {
      case 'dosage':
        return (
          <div className="card animate-fade-up" style={{ padding: '16px', maxWidth: '280px', marginTop: '4px', borderLeft: '4px solid var(--color-primary)' }}>
            <h5 style={{ fontSize: '13px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-primary)' }}>
              <Clock size={14} className="text-indigo-600" />
              <span>Create Dosage Reminder</span>
            </h5>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '10px' }}>
              <input type="text" placeholder="Medicine Name (e.g. Dolo 650)" className="input-field" style={{ padding: '6px 10px', fontSize: '12px' }} />
              <select className="input-field" style={{ padding: '6px 10px', fontSize: '12px' }}>
                <option>Once a day (Morning)</option>
                <option>Twice a day (Morning / Night)</option>
                <option>Three times a day (After Meals)</option>
              </select>
              <button 
                onClick={() => {
                  setMessages(prev => [...prev, {
                    id: Math.random().toString(36).slice(2),
                    role: 'ai',
                    text: `⏰ **Dosage Reminder Scheduled!** I will send alerts to your notification panel.`,
                    isSuccess: true,
                    timestamp: new Date()
                  }]);
                }} 
                className="btn-primary" 
                style={{ padding: '6px', fontSize: '12px' }}
              >
                Set Reminder
              </button>
            </div>
          </div>
        );

      case 'prescription_upload':
        return (
          <div className="card animate-fade-up" style={{ padding: '16px', maxWidth: '280px', marginTop: '4px', textAlign: 'center' }}>
            <FileText size={32} className="text-slate-300 mx-auto" style={{ margin: '0 auto', color: 'var(--text-tertiary)' }} />
            <span style={{ fontSize: '12px', fontWeight: 600, display: 'block', marginTop: '8px' }}>Attach Prescription File</span>
            <span style={{ fontSize: '10px', color: 'var(--text-tertiary)', display: 'block', margin: '4px 0 12px 0' }}>Formats: PNG, JPG, PDF up to 5MB</span>
            <label className="btn-primary" style={{ padding: '8px 12px', fontSize: '12px', cursor: 'pointer', display: 'inline-block' }}>
              Select Document
              <input type="file" onChange={handleFileUpload} accept="image/*,application/pdf" style={{ display: 'none' }} />
            </label>
          </div>
        );

      case 'doctor_schedule':
        return (
          <div className="card animate-fade-up" style={{ padding: '12px', width: '280px', marginTop: '4px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-primary)' }}>Select Clinic Doctor</span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <div style={{ padding: '8px', border: '1px solid var(--border-light)', borderRadius: '6px', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }} onClick={() => { setBookingDetails({ date: '2026-07-16', slot: '10:30 AM' }); setShowBookingFormId('doc'); }}>
                <div>
                  <div style={{ fontSize: '12px', fontWeight: 600 }}>Dr. Amit Sharma</div>
                  <div style={{ fontSize: '10px', color: 'var(--text-tertiary)' }}>General Physician • 15 Yrs Exp</div>
                </div>
                <ChevronRight size={14} />
              </div>
              <div style={{ padding: '8px', border: '1px solid var(--border-light)', borderRadius: '6px', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }} onClick={() => { setBookingDetails({ date: '2026-07-16', slot: '02:30 PM' }); setShowBookingFormId('doc'); }}>
                <div>
                  <div style={{ fontSize: '12px', fontWeight: 600 }}>Dr. Priya Nair</div>
                  <div style={{ fontSize: '10px', color: 'var(--text-tertiary)' }}>Pediatrician • 10 Yrs Exp</div>
                </div>
                <ChevronRight size={14} />
              </div>
            </div>
            {showBookingFormId === 'doc' && (
              <div style={{ marginTop: '8px', borderTop: '1px solid var(--border-light)', paddingTop: '8px' }}>
                <span style={{ fontSize: '11px', display: 'block', marginBottom: '6px' }}>Slot: **{bookingDetails.slot}** on **{bookingDetails.date}**</span>
                <button onClick={handleBookingSubmit} className="btn-primary w-full" style={{ padding: '6px', fontSize: '11px' }}>Confirm Doctor Booking</button>
              </div>
            )}
          </div>
        );

      case 'garage_diagnose':
        return (
          <div className="card animate-fade-up animate-fade-in" style={{ padding: '16px', maxWidth: '280px', marginTop: '4px' }}>
            <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-primary)', display: 'block', marginBottom: '10px' }}>Vehicle Symptom Console</span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <input type="checkbox" checked={garageDiagnosis.brakes} onChange={(e) => setGarageDiagnosis(prev => ({ ...prev, brakes: e.target.checked }))} />
                Squeaking Brakes (~₹1,500)
              </label>
              <label style={{ fontSize: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <input type="checkbox" checked={garageDiagnosis.engineLight} onChange={(e) => setGarageDiagnosis(prev => ({ ...prev, engineLight: e.target.checked }))} />
                Engine Warning Light (~₹2,000)
              </label>
              <label style={{ fontSize: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <input type="checkbox" checked={garageDiagnosis.oilChange} onChange={(e) => setGarageDiagnosis(prev => ({ ...prev, oilChange: e.target.checked }))} />
                Oil Replacement (~₹2,499)
              </label>
            </div>
            <div style={{ marginTop: '12px', paddingTop: '8px', borderTop: '1px solid var(--border-light)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '11px', fontWeight: 600 }}>Estimated Cost:</span>
              <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--color-primary)' }}>
                ₹{( (garageDiagnosis.brakes ? 1500 : 0) + (garageDiagnosis.engineLight ? 2000 : 0) + (garageDiagnosis.oilChange ? 2499 : 0) )}
              </span>
            </div>
            <button 
              onClick={() => {
                setMessages(prev => [...prev, {
                  id: Math.random().toString(36).slice(2),
                  role: 'ai',
                  text: `🔧 **Diagnostic Quote Generated!** Estimated repair ticket is ₹${( (garageDiagnosis.brakes ? 1500 : 0) + (garageDiagnosis.engineLight ? 2000 : 0) + (garageDiagnosis.oilChange ? 2499 : 0) )}. I have notified our service mechanics.`,
                  isSuccess: true,
                  timestamp: new Date()
                }]);
              }}
              className="btn-primary w-full" 
              style={{ marginTop: '10px', padding: '6px', fontSize: '11px' }}
              disabled={!(garageDiagnosis.brakes || garageDiagnosis.engineLight || garageDiagnosis.oilChange)}
            >
              Book Service Slot
            </button>
          </div>
        );

      case 'salon_consult':
        return (
          <div className="card animate-fade-up" style={{ padding: '12px', width: '280px', marginTop: '4px' }}>
            <span style={{ fontSize: '12.5px', fontWeight: 600, color: 'var(--text-primary)', display: 'block', marginBottom: '8px' }}>Hairstyle & Color Consultant</span>
            <div className="grid-2" style={{ gap: '8px' }}>
              <div style={{ border: '1px solid var(--border-light)', borderRadius: '6px', padding: '6px', textAlign: 'center', cursor: 'pointer' }} onClick={() => handleSendMessage("Book slot for Classic Pixie Cut")}>
                <span style={{ fontSize: '11px', fontWeight: 600, display: 'block' }}>Pixie Cut</span>
                <span style={{ fontSize: '9px', color: 'var(--text-tertiary)' }}>Bold & Modern</span>
              </div>
              <div style={{ border: '1px solid var(--border-light)', borderRadius: '6px', padding: '6px', textAlign: 'center', cursor: 'pointer' }} onClick={() => handleSendMessage("Book slot for French Balayage Color")}>
                <span style={{ fontSize: '11px', fontWeight: 600, display: 'block' }}>Balayage Color</span>
                <span style={{ fontSize: '9px', color: 'var(--text-tertiary)' }}>Curated Blonde</span>
              </div>
            </div>
          </div>
        );

      case 'gym_plan':
        return (
          <div className="card animate-fade-up" style={{ padding: '14px', width: '280px', marginTop: '4px' }}>
            <span style={{ fontSize: '12px', fontWeight: 600, display: 'block', marginBottom: '10px' }}>Routine Planner Console</span>
            <div style={{ display: 'flex', gap: '6px', marginBottom: '10px' }}>
              <button onClick={() => setGymGoal('strength')} className={`btn-secondary flex-1`} style={{ padding: '4px 8px', fontSize: '10px', backgroundColor: gymGoal === 'strength' ? 'var(--color-primary-subtle)' : '#ffffff', borderColor: gymGoal === 'strength' ? 'var(--color-primary)' : 'var(--border-primary)', color: gymGoal === 'strength' ? 'var(--color-primary)' : 'var(--text-secondary)' }}>Strength</button>
              <button onClick={() => setGymGoal('cardio')} className={`btn-secondary flex-1`} style={{ padding: '4px 8px', fontSize: '10px', backgroundColor: gymGoal === 'cardio' ? 'var(--color-primary-subtle)' : '#ffffff', borderColor: gymGoal === 'cardio' ? 'var(--color-primary)' : 'var(--border-primary)', color: gymGoal === 'cardio' ? 'var(--color-primary)' : 'var(--text-secondary)' }}>Fat Loss</button>
            </div>
            <div style={{ padding: '8px', backgroundColor: 'var(--bg-secondary)', borderRadius: '6px', fontSize: '11px', color: 'var(--text-secondary)' }}>
              {gymGoal === 'strength' ? (
                <div>
                  <strong>🏋️ strength Day Plan:</strong><br />
                  - Squats: 3 sets x 8 reps<br />
                  - Bench Press: 3 sets x 8 reps<br />
                  - Deadlifts: 3 sets x 5 reps
                </div>
              ) : (
                <div>
                  <strong>🏃 Cardio & Fat Loss Plan:</strong><br />
                  - Treadmill Incline Run: 15 mins<br />
                  - Rowing intervals: 10 mins<br />
                  - HIIT Kettlebell Swings: 3 rounds
                </div>
              )}
            </div>
            <button 
              onClick={() => {
                setMessages(prev => [...prev, {
                  id: Math.random().toString(36).slice(2),
                  role: 'ai',
                  text: `💪 **Fitness Planner Synced!** A copy has been saved to your Customer Portal. Let's crush this session!`,
                  isSuccess: true,
                  timestamp: new Date()
                }]);
              }}
              className="btn-primary w-full" 
              style={{ marginTop: '10px', padding: '6px', fontSize: '11px' }}
            >
              Save Fitness Program
            </button>
          </div>
        );

      case 'cleaning_calc':
        return (
          <div className="card animate-fade-up" style={{ padding: '16px', maxWidth: '280px', marginTop: '4px' }}>
            <span style={{ fontSize: '12px', fontWeight: 600, display: 'block', marginBottom: '10px' }}>Instant Quote Calculator</span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: 'var(--text-secondary)' }}>
                  <span>Property Area (Sq Ft)</span>
                  <span><strong>{cleaningArea} sqft</strong></span>
                </div>
                <input type="range" min="500" max="3000" step="100" value={cleaningArea} onChange={(e) => setCleaningArea(Number(e.target.value))} style={{ width: '100%', accentColor: 'var(--color-primary)' }} />
              </div>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: 'var(--text-secondary)' }}>
                  <span>Bedrooms</span>
                  <span><strong>{cleaningRooms} BHK</strong></span>
                </div>
                <input type="range" min="1" max="5" step="1" value={cleaningRooms} onChange={(e) => setCleaningRooms(Number(e.target.value))} style={{ width: '100%', accentColor: 'var(--color-primary)' }} />
              </div>
              <div style={{ borderTop: '1px solid var(--border-light)', marginTop: '8px', paddingTop: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '11px', fontWeight: 600 }}>Estimated Quote:</span>
                <span style={{ fontSize: '14px', fontWeight: 700, color: 'var(--color-primary)' }}>₹{((cleaningArea * 1.5) + (cleaningRooms * 499)).toFixed(0)}</span>
              </div>
              <button 
                onClick={() => {
                  setMessages(prev => [...prev, {
                    id: Math.random().toString(36).slice(2),
                    role: 'ai',
                    text: `🧹 **Cleaning Quotation Generated!** Total estimate for ${cleaningRooms} BHK (${cleaningArea} sqft) is ₹${((cleaningArea * 1.5) + (cleaningRooms * 499)).toFixed(0)}.`,
                    isSuccess: true,
                    timestamp: new Date()
                  }]);
                }}
                className="btn-primary w-full" 
                style={{ padding: '6px', fontSize: '11px', marginTop: '6px' }}
              >
                Schedule Deep Cleaning
              </button>
            </div>
          </div>
        );

      case 'mortgage_calc':
        return (
          <div className="card animate-fade-up" style={{ padding: '16px', maxWidth: '280px', marginTop: '4px' }}>
            <span style={{ fontSize: '12px', fontWeight: 600, display: 'block', marginBottom: '10px' }}>Mortgage EMI Calculator</span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '11px' }}>
              <div>
                <label>Property Price: ₹{(homePrice / 100000).toFixed(1)} Lakhs</label>
                <input type="range" min="4000000" max="30000000" step="500000" value={homePrice} onChange={(e) => setHomePrice(Number(e.target.value))} style={{ width: '100%' }} />
              </div>
              <div>
                <label>Down Payment: ₹{(downPayment / 100000).toFixed(1)} Lakhs</label>
                <input type="range" min="1000000" max="10000000" step="200000" value={downPayment} onChange={(e) => setDownPayment(Number(e.target.value))} style={{ width: '100%' }} />
              </div>
              <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <strong>Estimated Monthly EMI:</strong>
                <strong style={{ color: 'var(--color-primary)', fontSize: '13px' }}>
                  ₹{(((homePrice - downPayment) * (loanInterest / 100 / 12) * Math.pow(1 + (loanInterest / 100 / 12), 240)) / (Math.pow(1 + (loanInterest / 100 / 12), 240) - 1)).toFixed(0)} / mo
                </strong>
              </div>
              <button 
                onClick={() => {
                  setMessages(prev => [...prev, {
                    id: Math.random().toString(36).slice(2),
                    role: 'ai',
                    text: `🏠 **EMI Sheet Calculated.** EMI is approximately ₹${(((homePrice - downPayment) * (loanInterest / 100 / 12) * Math.pow(1 + (loanInterest / 100 / 12), 240)) / (Math.pow(1 + (loanInterest / 100 / 12), 240) - 1)).toFixed(0)}/month for a 20-year term.`,
                    isSuccess: true,
                    timestamp: new Date()
                  }]);
                }}
                className="btn-primary w-full" 
                style={{ padding: '6px', fontSize: '11px', marginTop: '6px' }}
              >
                Apply for Pre-Approval
              </button>
            </div>
          </div>
        );

      case 'travel_itinerary':
        return (
          <div className="card animate-fade-up" style={{ padding: '12px', width: '280px', marginTop: '4px', backgroundColor: 'var(--bg-secondary)', borderLeft: '3px solid var(--color-primary)' }}>
            <span style={{ fontSize: '12px', fontWeight: 600, display: 'block', marginBottom: '6px' }}>Coorg 3-Day Sightseeing Itinerary</span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '11px', color: 'var(--text-secondary)' }}>
              <div><strong>Day 1:</strong> Golden Temple, Nisargadhama Bamboo Forest, check-in.</div>
              <div><strong>Day 2:</strong> Abbey Falls hike, Raja's Seat sunset viewpoints, spice gardens.</div>
              <div><strong>Day 3:</strong> Dubare Elephant Camp river rafting, departure.</div>
            </div>
          </div>
        );
    }
    return null;
  };

  return (
    <div className="chat-window-card flex-col h-full animate-fade-in" style={{ display: 'flex', flexDirection: 'row' }}>
      
      {/* 7. Chat Sidebar containing Pinned, All, and Searchable AI workspaces */}
      {!embedded && (
        <div style={{
          width: '240px',
          borderRight: '1px solid var(--border-light)',
          backgroundColor: 'rgba(248, 250, 252, 0.75)',
          display: 'flex',
          flexDirection: 'column',
          flexShrink: 0
        }} className="chat-sidebar">
          {/* Header & Search Input */}
          <div style={{ padding: '16px 12px', borderBottom: '1px solid var(--border-light)', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>AI Workspaces</span>
            
            <div style={{ position: 'relative' }}>
              <Search size={13} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-tertiary)' }} />
              <input 
                type="text"
                value={bizSearchQuery}
                onChange={(e) => setBizSearchQuery(e.target.value)}
                placeholder="Search AI assistants..."
                style={{
                  width: '100%',
                  height: '32px',
                  borderRadius: '6px',
                  border: '1px solid var(--border-primary)',
                  paddingLeft: '30px',
                  fontSize: '12px',
                  backgroundColor: '#ffffff',
                  outline: 'none'
                }}
              />
            </div>
          </div>
          
          <div className="thin-scroll" style={{ overflowY: 'auto', flex: 1, padding: '8px' }}>
            {bizSearchQuery.trim() ? (
              /* Search results */
              <div>
                <span style={{ fontSize: '10px', color: 'var(--text-tertiary)', fontWeight: 600, paddingLeft: '8px', display: 'block', marginBottom: '6px' }}>
                  SEARCH RESULTS
                </span>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                  {filteredBizForSelection.length === 0 ? (
                    <span style={{ fontSize: '11px', color: 'var(--text-tertiary)', paddingLeft: '8px' }}>No matches found</span>
                  ) : (
                    filteredBizForSelection.map((biz) => (
                      <button 
                        key={biz.id} 
                        onClick={() => setCurrentBusiness(biz)}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          padding: '6px 8px',
                          width: '100%',
                          border: 'none',
                          background: currentBusiness?.id === biz.id ? 'var(--color-primary-subtle)' : 'transparent',
                          borderRadius: '6px',
                          cursor: 'pointer',
                          textAlign: 'left'
                        }}
                      >
                        <img src={biz.logo} alt="" style={{ width: '20px', height: '20px', borderRadius: '4px', objectFit: 'cover' }} />
                        <span style={{ fontSize: '12px', fontWeight: currentBusiness?.id === biz.id ? 700 : 500, color: currentBusiness?.id === biz.id ? 'var(--color-primary)' : 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{biz.name}</span>
                      </button>
                    ))
                  )}
                </div>
              </div>
            ) : (
              /* Default Workspaces list */
              <>
                {/* Pinned Section */}
                <div style={{ marginBottom: '16px' }}>
                  <span style={{ fontSize: '10px', color: 'var(--text-tertiary)', fontWeight: 600, paddingLeft: '8px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Pin size={10} /> PINNED
                  </span>
                  <div style={{ marginTop: '6px', display: 'flex', flexDirection: 'column', gap: '2px' }}>
                    {businesses.filter(b => pinnedChats.includes(b.id)).map((biz) => (
                      <button 
                        key={biz.id} 
                        onClick={() => setCurrentBusiness(biz)}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          padding: '6px 8px',
                          width: '100%',
                          border: 'none',
                          background: currentBusiness?.id === biz.id ? 'var(--color-primary-subtle)' : 'transparent',
                          borderRadius: '6px',
                          cursor: 'pointer',
                          textAlign: 'left'
                        }}
                      >
                        <img src={biz.logo} alt="" style={{ width: '20px', height: '20px', borderRadius: '4px', objectFit: 'cover' }} />
                        <span style={{ fontSize: '12px', fontWeight: currentBusiness?.id === biz.id ? 700 : 500, color: currentBusiness?.id === biz.id ? 'var(--color-primary)' : 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{biz.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* All Workspaces */}
                <div>
                  <span style={{ fontSize: '10px', color: 'var(--text-tertiary)', fontWeight: 600, paddingLeft: '8px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Building size={10} /> ALL WORKSPACES
                  </span>
                  <div style={{ marginTop: '6px', display: 'flex', flexDirection: 'column', gap: '2px' }}>
                    {businesses.map((biz) => (
                      <button 
                        key={biz.id} 
                        onClick={() => setCurrentBusiness(biz)}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          padding: '6px 8px',
                          width: '100%',
                          border: 'none',
                          background: currentBusiness?.id === biz.id ? 'var(--color-primary-subtle)' : 'transparent',
                          borderRadius: '6px',
                          cursor: 'pointer',
                          textAlign: 'left'
                        }}
                      >
                        <img src={biz.logo} alt="" style={{ width: '20px', height: '20px', borderRadius: '4px', objectFit: 'cover' }} />
                        <span style={{ fontSize: '12px', fontWeight: currentBusiness?.id === biz.id ? 700 : 500, color: currentBusiness?.id === biz.id ? 'var(--color-primary)' : 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{biz.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Main Chat Panel */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', height: '100%', minWidth: 0 }}>
        {/* Header */}
        <div className="chat-header">
          {currentBusiness ? (
            <div className="flex items-center gap-3">
              <img 
                src={currentBusiness.logo} 
                alt={currentBusiness.name} 
                className="chat-header-logo"
              />
              <div className="flex-1 min-w-0" style={{ marginLeft: '12px' }}>
                <h4 className="chat-header-name truncate" style={{ fontSize: '14px', fontWeight: 600 }}>{currentBusiness.name}</h4>
                <div className="chat-header-status flex items-center gap-1.5" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span className="online-dot"></span>
                  <span style={{ fontSize: '11px', color: 'var(--color-success)', fontWeight: 500 }}>
                    {currentBusiness.category.toUpperCase()} ASSISTANT
                  </span>
                </div>
              </div>
              {onClose && (
                <button 
                  onClick={onClose} 
                  style={{
                    background: 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    color: 'var(--text-tertiary)',
                    padding: '4px'
                  }}
                >
                  <X size={20} />
                </button>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Sparkles size={16} style={{ color: 'var(--color-primary)' }} />
              <h4 className="chat-header-name">SmartConnect Conversational Hub</h4>
            </div>
          )}
        </div>

        {/* Messages list */}
        <div ref={chatScrollRef} className="chat-message-area thin-scroll flex-1">
          {currentBusiness ? (
            <div className="messages-list flex-col gap-4" style={{ display: 'flex', minHeight: '100%' }}>
              {messages.map((msg) => (
                <div key={msg.id} className={`message-row ${msg.role === 'user' ? 'message-row-user' : ''}`}>
                  <div className={`message-bubble ${msg.role === 'user' ? 'message-bubble-user' : 'message-bubble-ai'} ${msg.isSuccess ? 'success-bubble' : ''}`}>
                    <p style={{ margin: 0, whiteSpace: 'pre-line' }}>{msg.text}</p>
                  </div>

                  {/* Attachment render */}
                  {msg.isAttachment && (
                    <div className="card animate-fade-up" style={{ padding: '8px 12px', display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px', fontSize: '12px' }}>
                      <FileText size={14} className="text-slate-400" />
                      <span>{msg.fileName}</span>
                    </div>
                  )}

                  {/* Inline Catalog Grid */}
                  {msg.items && msg.items.length > 0 && (
                    <div className="catalog-row" style={{ marginTop: '6px' }}>
                      {msg.items.map((item) => (
                        <div key={item.id} className="catalog-card animate-fade-up">
                          <div className="catalog-card-details">
                            <span className="catalog-card-title">{item.name}</span>
                            <span className="catalog-card-unit">{item.unit}</span>
                          </div>
                          <div className="catalog-card-price-action">
                            <span className="catalog-card-price">₹{item.price}</span>
                            <span className={`catalog-card-stock ${item.available ? 'stock-ok' : 'stock-out'}`}>
                              {item.available ? 'In Stock' : 'Out of Stock'}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Booking forms */}
                  {msg.isBookingTrigger && showBookingFormId === msg.bookingFormId && (
                    <form 
                      onSubmit={handleBookingSubmit}
                      className="booking-form-card animate-fade-up card"
                    >
                      <h5 className="booking-form-title">
                        <Calendar size={14} />
                        <span>Book Slot</span>
                      </h5>
                      <div className="booking-form-fields" style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '8px' }}>
                        <div>
                          <label className="input-label" style={{ fontSize: '10px' }}>Date</label>
                          <input 
                            type="date" 
                            required
                            value={bookingDetails.date}
                            onChange={(e) => setBookingDetails(prev => ({ ...prev, date: e.target.value }))}
                            className="input-field"
                            min={new Date().toISOString().split('T')[0]}
                          />
                        </div>
                        <div>
                          <label className="input-label" style={{ fontSize: '10px' }}>Time Slot</label>
                          <div className="booking-slots-grid">
                            {(currentBusiness.slots || ['10:00 AM', '12:00 PM', '02:30 PM', '04:00 PM', '05:30 PM']).map(slot => (
                              <button
                                key={slot}
                                type="button"
                                onClick={() => setBookingDetails(prev => ({ ...prev, slot: slot }))}
                                className={`booking-slot-btn ${bookingDetails.slot === slot ? 'booking-slot-btn-active' : ''}`}
                              >
                                {slot}
                              </button>
                            ))}
                          </div>
                        </div>
                        <button type="submit" className="btn-primary w-full" style={{ marginTop: '4px', padding: '8px' }}>Confirm Reservation</button>
                      </div>
                    </form>
                  )}

                  {/* Render category widgets */}
                  {msg.customWidget && renderCustomWidget(msg.customWidget)}

                  {/* Quick replies buttons */}
                  {msg.role === 'ai' && msg.quickReplies && msg.quickReplies.length > 0 && (
                    <div className="quick-replies-row" style={{ marginTop: '8px' }}>
                      {msg.quickReplies.map((reply, i) => (
                        <button 
                          key={i}
                          onClick={() => handleSendMessage(reply)}
                          className="quick-reply-btn"
                        >
                          {reply}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {isTyping && (
                <div className="message-row">
                  <div className="message-bubble message-bubble-ai typing-indicator">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>
              )}

              {/* Speech Wave visualizer */}
              {isRecording && (
                <div className="message-row">
                  <div className="message-bubble message-bubble-ai flex items-center gap-3" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Mic size={14} className="text-rose-500 animate-pulse" />
                    <span>Listening...</span>
                    <div style={{ display: 'flex', gap: '2px' }}>
                      <span className="wave-bar"></span>
                      <span className="wave-bar"></span>
                      <span className="wave-bar"></span>
                    </div>
                  </div>
                </div>
              )}

            </div>
          ) : (
            /* Select a store empty panel */
            <div className="empty-chat-state flex-col">
              <Building size={48} className="text-slate-300" style={{ color: 'var(--text-tertiary)', margin: '0 auto' }} />
              <h5 className="empty-chat-title" style={{ fontSize: '18px', marginTop: '16px' }}>Select an AI Assistant</h5>
              <p className="empty-chat-subtitle" style={{ fontSize: '13px', marginTop: '4px', maxWidth: '320px' }}>
                Connect with any category-specific AI workspace instantly to coordinate appointments, catalogs, or get estimates.
              </p>
              
              {/* Search Bar for Standalone Select Panel */}
              <div style={{ position: 'relative', width: '100%', maxWidth: '280px', marginTop: '16px' }}>
                <Search size={14} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-tertiary)' }} />
                <input 
                  type="text" 
                  value={bizSearchQuery}
                  onChange={(e) => setBizSearchQuery(e.target.value)}
                  placeholder="Search AI assistants..."
                  className="input-field" 
                  style={{ paddingLeft: '34px', height: '36px', fontSize: '12.5px', borderRadius: '8px' }}
                />
              </div>

              <div className="empty-chat-list thin-scroll" style={{ marginTop: '20px', maxHeight: '280px', overflowY: 'auto', width: '100%', maxWidth: '320px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {filteredBizForSelection.length === 0 ? (
                  <span style={{ fontSize: '12px', color: 'var(--text-tertiary)', textAlign: 'center', display: 'block', padding: '16px' }}>
                    No matching AI assistants found
                  </span>
                ) : (
                  filteredBizForSelection.map((biz) => {
                    const category = CATEGORIES.find(c => c.id === biz.category);
                    return (
                      <button 
                        key={biz.id}
                        onClick={() => setCurrentBusiness(biz)}
                        className="biz-select-card"
                        style={{ display: 'flex', alignItems: 'center', width: '100%', padding: '8px 12px', borderRadius: '8px', border: '1px solid var(--border-primary)', backgroundColor: '#ffffff', cursor: 'pointer', transition: 'all 0.2s' }}
                      >
                        <img src={biz.logo} alt="" className="biz-select-logo" style={{ width: '28px', height: '28px', borderRadius: '4px', objectFit: 'cover' }} />
                        <div className="flex-1 text-left min-w-0" style={{ marginLeft: '10px' }}>
                          <span className="biz-select-name truncate" style={{ fontSize: '13px', fontWeight: 600, display: 'block' }}>{biz.name}</span>
                          <span className="biz-select-cat truncate" style={{ fontSize: '10px', color: 'var(--text-tertiary)', display: 'block' }}>{category?.name}</span>
                        </div>
                      </button>
                    );
                  })
                )}
              </div>
            </div>
          )}
        </div>

        {/* Input Footer */}
        {currentBusiness && (
          <div className="chat-input-footer" style={{ borderTop: '1px solid var(--border-light)', display: 'flex', alignItems: 'center', padding: '12px 16px', gap: '8px' }}>
            
            {/* Attachment Actions */}
            <label style={{ display: 'flex', cursor: 'pointer', color: 'var(--text-secondary)', padding: '6px' }} title="Attach prescription/docs">
              <Paperclip size={18} />
              <input type="file" onChange={handleFileUpload} accept="*/*" style={{ display: 'none' }} />
            </label>

            <input 
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder={isRecording ? "Transcribing speech..." : "Ask a query, get stock checks, calculate EMIs..."}
              disabled={isRecording}
              className="input-field"
              style={{ borderRadius: '24px', flex: 1, padding: '10px 16px' }}
            />

            {/* Voice Input Mic */}
            <button 
              type="button"
              onClick={handleVoiceInput}
              style={{
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                color: isRecording ? 'var(--color-danger)' : 'var(--text-secondary)',
                padding: '6px'
              }}
              title="Voice Speech Search"
            >
              <Mic size={18} className={isRecording ? 'animate-pulse' : ''} />
            </button>

            <button 
              onClick={() => handleSendMessage()}
              disabled={!inputText.trim() || isRecording}
              className="chat-send-btn btn-primary"
              style={{ width: '36px', height: '36px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >
              <Send size={14} />
            </button>
          </div>
        )}
      </div>

      <style>{`
        .chat-window-card {
          background-color: var(--bg-primary);
          border: 1px solid var(--border-primary);
          border-radius: var(--radius-xl);
          box-shadow: var(--shadow-lg);
          overflow: hidden;
          background-image: radial-gradient(var(--border-light) 1px, transparent 0);
          background-size: 16px 16px;
        }
        .chat-header {
          padding: 16px 20px;
          border-bottom: 1px solid var(--border-light);
          background-color: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(8px);
        }
        .chat-header-logo {
          width: 36px;
          height: 36px;
          border-radius: var(--radius-md);
          object-fit: cover;
          border: 1px solid var(--border-primary);
        }
        .chat-header-status {
          font-size: 11px;
          color: var(--color-success);
          font-weight: 500;
        }
        .online-dot {
          width: 6px;
          height: 6px;
          background-color: var(--color-success);
          border-radius: 50%;
          display: inline-block;
          box-shadow: 0 0 8px var(--color-success);
        }
        .chat-message-area {
          padding: 20px;
          overflow-y: auto;
          background-color: rgba(248, 250, 252, 0.6);
        }
        .messages-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .message-row {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 6px;
          max-width: 85%;
        }
        .message-row-user {
          align-self: flex-end;
          align-items: flex-end;
        }
        .message-bubble {
          padding: 12px 16px;
          border-radius: var(--radius-lg);
          font-size: 13.5px;
          line-height: 1.5;
          box-shadow: var(--shadow-sm);
        }
        .message-bubble-ai {
          background-color: var(--bg-primary);
          color: var(--text-primary);
          border: 1px solid var(--border-primary);
          border-top-left-radius: 2px;
        }
        .message-bubble-user {
          background-color: var(--color-primary);
          color: #ffffff;
          border-top-right-radius: 2px;
          box-shadow: var(--shadow-button-primary);
        }
        .success-bubble {
          background-color: var(--color-success-subtle);
          color: var(--color-success);
          border: 1px solid var(--color-success-light);
        }
        .quick-replies-row {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }
        .quick-reply-btn {
          background-color: var(--bg-primary);
          border: 1px solid var(--border-primary);
          color: var(--text-secondary);
          font-size: 11px;
          font-weight: 500;
          padding: 6px 12px;
          border-radius: 9999px;
          cursor: pointer;
          transition: all var(--transition-fast);
        }
        .quick-reply-btn:hover {
          border-color: var(--color-primary);
          color: var(--color-primary);
          background-color: var(--color-primary-subtle);
        }
        .catalog-row {
          display: flex;
          flex-direction: column;
          gap: 6px;
          width: 100%;
          max-width: 320px;
        }
        .catalog-card {
          background-color: var(--bg-primary);
          border: 1px solid var(--border-primary);
          border-radius: var(--radius-md);
          padding: 10px 12px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          gap: 12px;
          box-shadow: var(--shadow-sm);
        }
        .catalog-card-details {
          display: flex;
          flex-direction: column;
          min-width: 0;
        }
        .catalog-card-title {
          font-size: 13px;
          font-weight: 600;
          color: var(--text-primary);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .catalog-card-unit {
          font-size: 11px;
          color: var(--text-tertiary);
        }
        .catalog-card-price-action {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          flex-shrink: 0;
        }
        .catalog-card-price {
          font-size: 13px;
          font-weight: 700;
          color: var(--text-primary);
        }
        .catalog-card-stock {
          font-size: 10px;
          font-weight: 600;
        }
        .stock-ok { color: var(--color-success); }
        .stock-out { color: var(--color-danger); }

        .booking-form-card {
          background-color: var(--bg-primary);
          border: 1px solid var(--border-primary);
          border-radius: var(--radius-lg);
          padding: 16px;
          width: 280px;
        }
        .booking-form-title {
          font-size: 13px;
          font-weight: 600;
          color: var(--text-primary);
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .booking-slots-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 6px;
          margin-top: 6px;
        }
        .booking-slot-btn {
          font-size: 11px;
          font-weight: 500;
          padding: 6px 4px;
          border-radius: var(--radius-sm);
          border: 1px solid var(--border-primary);
          background-color: var(--bg-secondary);
          color: var(--text-secondary);
          cursor: pointer;
          transition: all var(--transition-fast);
        }
        .booking-slot-btn:hover {
          border-color: var(--color-primary);
          color: var(--color-primary);
        }
        .booking-slot-btn-active {
          background-color: var(--color-primary);
          color: #ffffff;
          border-color: var(--color-primary);
        }

        /* Typing indicators */
        .typing-indicator {
          display: flex;
          align-items: center;
          gap: 4px;
          padding: 10px 16px;
        }
        .typing-indicator span {
          width: 6px;
          height: 6px;
          background-color: var(--text-tertiary);
          border-radius: 50%;
          display: inline-block;
          animation: typing-bounce 1.4s infinite ease-in-out both;
        }
        .typing-indicator span:nth-child(1) { animation-delay: -0.32s; }
        .typing-indicator span:nth-child(2) { animation-delay: -0.16s; }
        @keyframes typing-bounce {
          0%, 80%, 100% { transform: scale(0); }
          40% { transform: scale(1.0); }
        }

        /* Soundwave animations for Recording */
        .wave-bar {
          width: 3px;
          height: 10px;
          background-color: var(--color-danger);
          display: inline-block;
          animation: sound-wave 0.8s infinite ease-in-out alternate;
        }
        .wave-bar:nth-child(2) { animation-delay: 0.15s; }
        .wave-bar:nth-child(3) { animation-delay: 0.3s; }
        @keyframes sound-wave {
          0% { height: 4px; }
          100% { height: 16px; }
        }

        /* Empty State */
        .empty-chat-state {
          display: flex;
          align-items: center;
          justify-content: center;
          height: 100%;
          padding: 32px 16px;
          text-align: center;
        }
        .empty-chat-title {
          font-size: 16px;
          font-weight: 600;
          color: var(--text-primary);
          margin-top: 12px;
        }
        .empty-chat-subtitle {
          font-size: 12.5px;
          color: var(--text-secondary);
          margin-top: 6px;
          max-width: 260px;
          line-height: 1.5;
        }
        .empty-chat-list {
          display: flex;
          flex-direction: column;
          gap: 8px;
          width: 100%;
          max-width: 280px;
          margin-top: 20px;
          max-height: 240px;
          overflow-y: auto;
        }
        .biz-select-card {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 8px 12px;
          background-color: var(--bg-primary);
          border: 1px solid var(--border-primary);
          border-radius: var(--radius-md);
          cursor: pointer;
          transition: border-color var(--transition-fast), box-shadow var(--transition-fast);
        }
        .biz-select-card:hover {
          border-color: var(--color-primary);
          box-shadow: var(--shadow-sm);
        }
        .biz-select-logo {
          width: 32px;
          height: 32px;
          border-radius: var(--radius-sm);
          object-fit: cover;
        }

        @media (max-width: 768px) {
          .chat-sidebar {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
};

export default AiChatWindow;
