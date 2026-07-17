import React, { createContext, useContext, useState, useEffect } from 'react';

const DbContext = createContext(null);

export const CATEGORIES = [
  { id: 'restaurant', name: 'Restaurants', icon: 'Utensils', color: '#e11d48', tagline: 'Fine dining, dynamic menus & pairings', defaultImage: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800' },
  { id: 'cafe', name: 'Cafés', icon: 'Coffee', color: '#854d0e', tagline: 'Artisanal coffee, roasters & co-working', defaultImage: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&q=80&w=800' },
  { id: 'bakery', name: 'Bakeries', icon: 'Cake', color: '#d97706', tagline: 'Fresh breads, custom cakes & pastries', defaultImage: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=800' },
  { id: 'grocery', name: 'Grocery Stores', icon: 'ShoppingCart', color: '#16a34a', tagline: 'Fresh farm produce, organic foods & essentials', defaultImage: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&q=80&w=800' },
  { id: 'pharmacy', name: 'Pharmacies', icon: 'Pill', color: '#4f46e5', tagline: 'Prescriptions, OTC drugs & wellness checks', defaultImage: 'https://images.unsplash.com/photo-1585435557343-3b092031a831?auto=format&fit=crop&q=80&w=800' },
  { id: 'electronics', name: 'Electronics', icon: 'Laptop', color: '#2563eb', tagline: 'Premium smartphones, laptops & accessories', defaultImage: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&q=80&w=800' },
  { id: 'clothing', name: 'Clothing Stores', icon: 'Shirt', color: '#0d9488', tagline: 'Ethnic wear, custom designs & style boutiques', defaultImage: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&q=80&w=800' },
  { id: 'salon', name: 'Salons', icon: 'Scissors', color: '#db2777', tagline: 'Haircuts, styling, facials & spa treatments', defaultImage: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=800' },
  { id: 'gym', name: 'Gyms', icon: 'Dumbbell', color: '#7c3aed', tagline: 'Membership pass, workouts & trainer logs', defaultImage: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800' },
  { id: 'hospital', name: 'Hospitals', icon: 'HeartPulse', color: '#0ea5e9', tagline: 'Multi-specialty emergency care & OPD consults', defaultImage: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800' },
  { id: 'hotel', name: 'Hotels', icon: 'Building', color: '#475569', tagline: 'Luxury suites, stays & resort lodgings', defaultImage: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800' },
  { id: 'bookstore', name: 'Book Stores', icon: 'BookOpen', color: '#4f46e5', tagline: 'Academic books, fiction reads & member catalogs', defaultImage: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=800' },
  { id: 'garage', name: 'Auto Garages', icon: 'Wrench', color: '#ea580c', tagline: 'Car diagnostics, tuning & repairs', defaultImage: 'https://images.unsplash.com/photo-1530046339160-ce3e530c7d2f?auto=format&fit=crop&q=80&w=800' }
];

export const getBusinessImage = (business) => {
  if (business?.images && Array.isArray(business.images) && business.images.length > 0 && typeof business.images[0] === 'string' && business.images[0].trim() !== '') {
    return business.images[0];
  }
  const category = CATEGORIES.find(c => c.id === business?.category);
  if (category && category.defaultImage) {
    return category.defaultImage;
  }
  return 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=800';
};

export const CATEGORY_CONFIG = {
  restaurant: {
    itemLabel: 'Menu item',
    sections: ['Menu', 'Reservations', 'Delivery'],
    extras: ['Delivery available', 'Reservations open']
  },
  cafe: {
    itemLabel: 'Coffee / Beverage',
    sections: ['Beverages', 'Desserts', 'Bites'],
    extras: ['Free Wi-Fi', 'Outdoor seating']
  },
  bakery: {
    itemLabel: 'Baked good / Cake',
    sections: ['Baked Goods', 'Custom Cakes', 'Fresh Stock'],
    extras: ['Custom orders available', 'Fresh daily']
  },
  grocery: {
    itemLabel: 'Grocery product',
    sections: ['Products', 'Inventory', 'Offers'],
    extras: ['Delivery available', 'In-store discounts']
  },
  pharmacy: {
    itemLabel: 'Medicine / product',
    sections: ['Medicines', 'Prescription info'],
    extras: ['Delivery available', 'Prescription required']
  },
  electronics: {
    itemLabel: 'Electronic product',
    sections: ['Products', 'Warranty info', 'Repairs'],
    extras: ['Warranty included', 'Repair service available']
  },
  clothing: {
    itemLabel: 'Apparel / Fashion item',
    sections: ['Men', 'Women', 'Accessories'],
    extras: ['Fitting room active', 'Exchange available']
  },
  salon: {
    itemLabel: 'Grooming service',
    sections: ['Services', 'Hair & Skin Care', 'Stylists'],
    extras: ['Slot-based booking', 'Walk-ins welcome']
  },
  gym: {
    itemLabel: 'Membership plan / Class',
    sections: ['Memberships', 'Class schedules', 'Trainers'],
    extras: ['Free trial session', 'Diet plans included']
  },
  hospital: {
    itemLabel: 'Medical service / Specialist consult',
    sections: ['Doctors', 'Departments', 'Appointments'],
    extras: ['Emergency service', 'Insurance accepted']
  },
  hotel: {
    itemLabel: 'Room / Suite type',
    sections: ['Rooms', 'Amenities', 'Dining'],
    extras: ['Breakfast included', 'Swimming pool access']
  },
  bookstore: {
    itemLabel: 'Book / Literature',
    sections: ['Fiction', 'Non-Fiction', 'Academic'],
    extras: ['Reading lounge', 'Member discounts']
  },
  garage: {
    itemLabel: 'Repair / service',
    sections: ['Services', 'Pricing', 'Slots'],
    extras: ['Pickup & drop available', 'Warranty on repairs']
  }
};

const SEED_BUSINESSES = [
  {
    id: "starbucks",
    name: "Starbucks Coffee House",
    category: "cafe",
    tagline: "Inspiring and nurturing the human spirit — one cup and one neighborhood at a time.",
    password: "demo1234",
    rating: 4.8,
    reviews: 2450,
    address: "Road No. 36, Jubilee Hills, Hyderabad",
    phone: "+91 40 6600 4433",
    email: "orders@starbucks.com",
    logo: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&q=80&w=120&h=120",
    images: [
      "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=800"
    ],
    workingHours: [
      { day: "Mon - Sun", hours: "7:00 AM - 11:00 PM" }
    ],
    socials: { instagram: "https://instagram.com/starbucks", facebook: "https://facebook.com/starbucks", whatsapp: "" },
    deliveryAvailable: true,
    reservationsOpen: true,
    catalog: [
      { id: 1, name: "Caramel Macchiato", price: 345, available: true, availability: "Available", dishCategory: "Beverages", vegNonVeg: "veg", spiceLevel: "Mild", preparationTime: 5, description: "Signature espresso roast with sweet milk and rich caramel drizzle." },
      { id: 2, name: "Java Chip Frappuccino", price: 390, available: true, availability: "Available", dishCategory: "Beverages", vegNonVeg: "veg", spiceLevel: "Mild", preparationTime: 7, description: "Ice blended coffee drink topped with whipped cream and chocolate chips." }
    ],
    slots: ["Cozy Fireside Booth", "Standard Main Room"],
    faqs: [
      { q: "Do you offer customization?", a: "Yes, specify milk alternatives (almond, oat, soy) or extra syrup shots via our AI assistant." }
    ]
  },
  {
    id: "apollo-pharmacy",
    name: "Apollo Pharmacy",
    category: "pharmacy",
    tagline: "India's largest healthcare network, open 24/7 for you.",
    password: "demo1234",
    rating: 4.9,
    reviews: 4598,
    address: "Banjara Hills Rd No. 2, Hyderabad",
    phone: "+91 40 4999 5555",
    email: "refills@apollopharmacy.in",
    logo: "https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&q=80&w=120&h=120",
    images: [
      "https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1628771065518-0d82f1938462?auto=format&fit=crop&q=80&w=800"
    ],
    workingHours: [
      { day: "Mon - Sun", hours: "24 Hours / 7 Days" }
    ],
    socials: { instagram: "", facebook: "https://facebook.com/apollopharmacy", whatsapp: "" },
    deliveryAvailable: true,
    reservationsOpen: false,
    catalog: [
      { id: 1, name: "Paracetamol 500mg", price: 22, available: true, stockCount: 500, dosageForm: "Tablet", composition: "Paracetamol 500mg", rxRequired: "No" },
      { id: 2, name: "Dolo 650", price: 32, available: true, stockCount: 400, dosageForm: "Tablet", composition: "Paracetamol 650mg", rxRequired: "No" }
    ],
    faqs: [
      { q: "Is express delivery active now?", a: "Yes, our express dispatch delivers critical medicines in under 30 minutes." }
    ]
  }
];

const generateHyderabadBusinesses = () => {
  const result = [...SEED_BUSINESSES];
  
  const areas = [
    "Jubilee Hills, Road No. 36",
    "Hitec City Road, Madhapur",
    "Banjara Hills, Road No. 12",
    "Financial District, Gachibowli",
    "Kondapur Main Road",
    "Begumpet Main Road",
    "Somajiguda Circle",
    "Kukatpally Housing Board"
  ];

  const templates = {
    restaurant: {
      names: ["Paradise Biryani", "Chutneys Restaurant", "Minerva Coffee Shop", "Tatva Vegan Dining", "Jewel of Nizams", "Bawarchi Biryani"],
      logos: ["https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&q=80&w=120&h=120"],
      covers: ["https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800"],
      desc: "Authentic royal Hyderabadi culinary classics, spicy appetizers, and global fine dining menus.",
      tagline: "Fine Hyderabadi cuisine",
      catalog: [
        { id: 1, name: "Special Chicken Biryani", price: 390, servingSize: "Plate", vegNonVeg: "non-veg", spiceLevel: "Spicy", preparationTime: 15, description: "Fragrant rice layered with tender chicken pieces, saffron, and mint.", available: true, availability: "Available" },
        { id: 2, name: "Paneer Tikka Kabab", price: 290, servingSize: "Plate", vegNonVeg: "veg", spiceLevel: "Medium", preparationTime: 12, description: "Cottage cheese cubes marinated in yogurt and clay-oven grilled.", available: true, availability: "Available" }
      ]
    },
    cafe: {
      names: ["Roastery Coffee House", "Autumn Leaf Cafe", "Beyond Coffee", "Heart Cup Cafe", "Concu Café", "Roast 24/7"],
      logos: ["https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&q=80&w=120&h=120"],
      covers: ["https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&q=80&w=800"],
      desc: "Specialty coffee roasters, single-origin manual pour overs, cold brews, and premium bistro eats.",
      tagline: "Specialty coffee roasters & bites",
      catalog: [
        { id: 1, name: "Cold Brew Tonic", price: 240, servingSize: "Glass", available: true, availability: "Available", dishCategory: "Beverages", vegNonVeg: "veg", spiceLevel: "Mild", preparationTime: 5, description: "Signature slow-steeped cold brew poured over chilled tonic water." },
        { id: 2, name: "Avocado Sourdough Toast", price: 340, servingSize: "Piece", available: true, availability: "Available", dishCategory: "Starters", vegNonVeg: "veg", spiceLevel: "Mild", preparationTime: 8, description: "Mashed seasoned avocado spread on fresh local sourdough toast." }
      ]
    },
    bakery: {
      names: ["Karachi Bakery", "Concu Pastry Shop", "The Old Baker", "Eclair Chocolatier", "Cake Walk", "Universal Bakers"],
      logos: ["https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=120&h=120"],
      covers: ["https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=800"],
      desc: "Iconic fruit biscuits, custom designer birthday cakes, macarons, and daily fresh pastries.",
      tagline: "Gourmet cakes & fresh biscuits",
      catalog: [
        { id: 1, name: "Assorted Macaron Box", price: 650, available: true, stockCount: 50, packSize: "Box of 6", expirationDate: "Best within 3 days", isOrganic: false },
        { id: 2, name: "Signature Karachi Fruit Biscuits", price: 180, available: true, stockCount: 150, packSize: "400g pack", expirationDate: "Best before 3 months", isOrganic: false }
      ]
    },
    grocery: {
      names: ["Vijetha Supermarket", "Ratnadeep Select", "Heritage Fresh", "Ghanshyam Super Store", "Pure O Natural", "Balaji Grand Bazar"],
      logos: ["https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=120&h=120"],
      covers: ["https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=800"],
      desc: "Premium supermarkets offering local organic produce, imported pantry ingredients, and dairy.",
      tagline: "Fresh farm produce & daily essentials",
      catalog: [
        { id: 1, name: "Organic Gala Apples", price: 180, available: true, stockCount: 200, packSize: "1 kg pack", expirationDate: "Best within 10 days", isOrganic: true },
        { id: 2, name: "Fresh Farm Whole Milk", price: 75, available: true, stockCount: 80, packSize: "1 Liter bottle", expirationDate: "Expiry: 2 days", isOrganic: false }
      ]
    },
    pharmacy: {
      names: ["MedPlus Pharmacy", "Wellness Forever", "Hetero Pharmacy", "Netmeds Store", "Lifespan Pharma", "Apollo Express"],
      logos: ["https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&q=80&w=120&h=120"],
      covers: ["https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&q=80&w=800"],
      desc: "Licensed pharmacies carrying bulk healthcare formulations, OTC cough reliefs, and medical devices.",
      tagline: "Licensed prescriptions & medicines",
      catalog: [
        { id: 1, name: "Vitamin C Chewables", price: 120, available: true, stockCount: 150, dosageForm: "Tablet", composition: "Ascorbic Acid 500mg", rxRequired: "No" },
        { id: 2, name: "Amoxicillin Antibiotic", price: 140, available: true, stockCount: 60, dosageForm: "Capsule", composition: "Amoxicillin 250mg", rxRequired: "Yes" }
      ]
    },
    electronics: {
      names: ["Reliance Digital", "Croma Hitec City", "Bajaj Electronics", "Sangeetha Mobiles", "Pai International", "Unilet Store"],
      logos: ["https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=120&h=120"],
      covers: ["https://images.unsplash.com/photo-1468495244123-6c6c332eeece?auto=format&fit=crop&q=80&w=800"],
      desc: "Multi-brand consumer gadgets showroom offering top smart TVs, laptops, mobile devices, and audio hubs.",
      tagline: "Premium smart devices & accessories",
      catalog: [
        { id: 1, name: "ANC Wireless Headphones", price: 8999, available: true, brand: "Sony", modelNumber: "WH-CH720N", warrantyPeriod: "1 Year", stockCount: 30 },
        { id: 2, name: "Smart Fitness Watch", price: 3499, available: true, brand: "Noise", modelNumber: "ColorFit Pro 4", warrantyPeriod: "1 Year", stockCount: 80 }
      ]
    },
    clothing: {
      names: ["Neeru's Couture", "Fabindia Heritage", "Mebaz Wedding Wear", "Taruni Boutique", "Westside Store", "Mavericks Outfitters"],
      logos: ["https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&q=80&w=120&h=120"],
      covers: ["https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&q=80&w=800"],
      desc: "Trendy cotton ethnic wear, luxury wedding outfits, designer kurtis, and men's apparel.",
      tagline: "Designer ethnic wear & apparel",
      catalog: [
        { id: 1, name: "Premium Linen Shirt", price: 1899, available: true, brand: "Fabindia", modelNumber: "LN-M-01", warrantyPeriod: "No Warranty", stockCount: 40 },
        { id: 2, name: "Embroidered Silk Kurta", price: 4299, available: true, brand: "Neeru's", modelNumber: "SK-W-204", warrantyPeriod: "No Warranty", stockCount: 15 }
      ]
    },
    salon: {
      names: ["Mirrors Luxury Salon", "Bounce Hair & Spa", "Jawed Habib Salon", "Fringe Benefits", "Esthetic Spa Loft", "Salon 36"],
      logos: ["https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=120&h=120"],
      covers: ["https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=800"],
      desc: "Luxury haircut styling, professional cosmetic facials, hair coloring, and wellness treatments.",
      tagline: "Grooming & luxury beauty spa",
      catalog: [
        { id: 1, name: "Precision Haircut & Style", price: 800, available: true, duration: "45 mins", serviceType: "Haircut", requiredParts: "Styling Serum" },
        { id: 2, name: "Oxygen Hydrating Facial", price: 2500, available: true, duration: "60 mins", serviceType: "Detailing", requiredParts: "Hydrating Mask" }
      ]
    },
    gym: {
      names: ["Cult.fit Center", "Gold's Gym Jubilee", "Anytime Fitness", "F45 Training Studio", "Iron Society Gym", "Steel Fitness"],
      logos: ["https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=120&h=120"],
      covers: ["https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800"],
      desc: "State-of-the-art weights centers, cardio gear, group classes, and personal training plans.",
      tagline: "Premium gym fitness & workouts",
      catalog: [
        { id: 1, name: "1 Month Unlimited Elite Pass", price: 2999, available: true, duration: "30 Days", serviceType: "Maintenance" },
        { id: 2, name: "Personal Trainer (12 Sessions)", price: 7999, available: true, duration: "12 Sessions", serviceType: "Diagnostics" }
      ]
    },
    hospital: {
      names: ["Yashoda Hospital", "Care Hospital Gachibowli", "Continental Hospital", "Rainbow Children's Clinic", "AIG Hospitals", "Max Healthcare"],
      logos: ["https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=120&h=120"],
      covers: ["https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800"],
      desc: "Multi-specialty tertiary care hospitals, round-the-clock emergency desks, and specialist consultations.",
      tagline: "Multi-specialty emergency clinics & consults",
      catalog: [
        { id: 1, name: "Cardiology Specialist Consult", price: 1200, available: true, duration: "30 mins", serviceType: "Diagnostics" },
        { id: 2, name: "Full Body Diagnostic Health Check", price: 4999, available: true, duration: "3 hours", serviceType: "Maintenance" }
      ]
    },
    hotel: {
      names: ["Taj Krishna Hotel", "ITC Kohenur Luxury", "Novotel Hitec Hotel", "The Park Hyderabad", "Golkonda Resorts", "Radisson Blu Banjara"],
      logos: ["https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=120&h=120"],
      covers: ["https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800"],
      desc: "5-star luxury staycations, upscale room amenities, fine dining, and spa pool packages.",
      tagline: "Luxury 5-star hotel lodging stays",
      catalog: [
        { id: 1, name: "Premium King Bed Club Room", price: 8500, available: true, duration: "1 Day Stay", serviceType: "Maintenance" },
        { id: 2, name: "Luxury Executive Suite Lounge", price: 15000, available: true, duration: "1 Day Stay", serviceType: "Detailing" }
      ]
    },
    bookstore: {
      names: ["Crossword Bookstore", "Himalaya Book World", "Book Point Hyderabad", "Walden Book Loft", "Luna Book Lounge", "Anurag Reads"],
      logos: ["https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=120&h=120"],
      covers: ["https://images.unsplash.com/photo-1513001900722-370f803f498d?auto=format&fit=crop&q=80&w=800"],
      desc: "Cozy reading lofts, academic study books, fiction best-sellers, and custom paperbacks.",
      tagline: "Academic study books & fiction novels",
      catalog: [
        { id: 1, name: "The White Tiger (Novel)", price: 399, available: true, brand: "HarperCollins", modelNumber: "Fiction", warrantyPeriod: "No Warranty", stockCount: 15 },
        { id: 2, name: "Wings of Fire (A.P.J. Kalam)", price: 295, available: true, brand: "Universities Press", modelNumber: "Biography", warrantyPeriod: "No Warranty", stockCount: 30 }
      ]
    },
    garage: {
      names: ["Bosch Car Service", "Gearworks Garage", "Express Car Care", "Speedway Automotive", "CarZ Spa Services", "Auto Care Hitec"],
      logos: ["https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&q=80&w=120&h=120"],
      covers: ["https://images.unsplash.com/photo-1530046339160-ce3e530c7d2f?auto=format&fit=crop&q=80&w=800"],
      desc: "Licensed diagnostic repair garages, engine tuning workshops, under-car wash, and wheel alignments.",
      tagline: "Diagnostic repairs & bay servicing",
      catalog: [
        { id: 1, name: "Synthetic Engine Oil Change", price: 2499, available: true, duration: "45 mins", serviceType: "Maintenance", requiredParts: "Engine Oil, Filter" },
        { id: 2, name: "Laser Guided Wheel Alignment", price: 950, available: true, duration: "30 mins", serviceType: "Diagnostics", requiredParts: "Alignment Nodes" }
      ]
    }
  };

  CATEGORIES.forEach(cat => {
    const temp = templates[cat.id];
    if (!temp) return;
    
    const existing = result.filter(r => r.category === cat.id);
    const needed = 4 - existing.length;

    for (let i = 0; i < needed; i++) {
      const idx = i % temp.names.length;
      let name = temp.names[idx];
      // Append index to guarantee uniqueness
      if (existing.some(e => e.name === name) || result.some(r => r.name === name)) {
        name = `${name} - ${areas[(i + idx) % areas.length].split(',')[0]}`;
      }

      const generatedId = `gen-${cat.id}-${i}`;
      
      const newBiz = {
        id: generatedId,
        name: name,
        category: cat.id,
        tagline: temp.tagline,
        password: "demo1234",
        rating: parseFloat((4.2 + (i * 0.2 + idx * 0.1) % 0.8).toFixed(1)),
        reviews: 120 + (i * 180 + idx * 95),
        address: `${areas[(i + idx) % areas.length]}, Hyderabad`,
        phone: `+91 40 ${23000000 + i * 14523 + idx * 3241}`,
        email: `${name.toLowerCase().replace(/[^a-z0-9]/g, '')}@smartconnect.ai`,
        logo: temp.logos[0],
        images: [
          temp.covers[0],
          "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=300",
          "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=300",
          "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&q=80&w=300"
        ],
        workingHours: [{ day: "Mon - Sun", hours: "9:00 AM - 9:30 PM" }],
        socials: { instagram: "", facebook: "", whatsapp: "" },
        deliveryAvailable: i % 2 === 0,
        reservationsOpen: i % 2 !== 0,
        catalog: temp.catalog.map((item, itemIdx) => ({
          ...item,
          id: `gen-item-${cat.id}-${i}-${itemIdx}`
        })),
        slots: ["Standard Session A", "Premium Session B"],
        faqs: [
          { q: "Do you offer online services?", a: "Yes, coordinate booking slot structures with our custom AI coordinator." }
        ]
      };
      
      result.push(newBiz);
    }
  });

  return result;
};

export const DbProvider = ({ children }) => {
  const [businesses, setBusinesses] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem('smartconnect_businesses');
    const allBusinessesList = generateHyderabadBusinesses();

    if (stored) {
      const parsed = JSON.parse(stored);
      // Merge parsed with allBusinessesList
      const merged = [...allBusinessesList];
      parsed.forEach(p => {
        if (!merged.some(m => m.id === p.id || m.email.toLowerCase() === p.email.toLowerCase())) {
          merged.push(p);
        }
      });
      localStorage.setItem('smartconnect_businesses', JSON.stringify(merged));
      setBusinesses(merged);
    } else {
      localStorage.setItem('smartconnect_businesses', JSON.stringify(allBusinessesList));
      setBusinesses(allBusinessesList);
    }
  }, []);

  const getBusinessById = (id) => {
    return businesses.find(b => b.id === id);
  };

  const updateBusiness = (id, updatedFields) => {
    const updatedList = businesses.map(b => {
      if (b.id === id) {
        const merged = { ...b, ...updatedFields };
        return merged;
      }
      return b;
    });
    localStorage.setItem('smartconnect_businesses', JSON.stringify(updatedList));
    setBusinesses(updatedList);
  };

  const addBusiness = (business) => {
    const stored = localStorage.getItem('smartconnect_businesses');
    const activeList = stored ? JSON.parse(stored) : businesses;
    const updatedList = [...activeList, business];
    localStorage.setItem('smartconnect_businesses', JSON.stringify(updatedList));
    setBusinesses(updatedList);
  };

  return (
    <DbContext.Provider value={{ businesses, getBusinessById, updateBusiness, addBusiness }}>
      {children}
    </DbContext.Provider>
  );
};

export const useDb = () => {
  const context = useContext(DbContext);
  if (!context) {
    throw new Error('useDb must be used within a DbProvider');
  }
  return context;
};
