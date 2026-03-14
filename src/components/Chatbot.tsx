/**
 * Chatbot Component for Snehal Food's Restaurant
 * 
 * Features:
 * - Multilingual support: English, Hindi (हिन्दी), Marathi (मराठी)
 * - Fuzzy keyword matching to handle misspellings & WhatsApp-style casual typing
 * - INR (₹) pricing for Nagpur/Pune region
 * - Covers all common restaurant queries: menu, timings, location, reservations,
 *   delivery, payments, allergies, parties, wifi, takeaway, feedback, hygiene,
 *   parking, offers, kids menu, staff, water, AC, birthday, anniversary, etc.
 */

import { useState, useRef, useEffect, type KeyboardEvent } from "react";
import { MessageCircle, X, Send } from "lucide-react";

// ─── Types ───────────────────────────────────────────────────────────────────

type Language = "en" | "hi" | "mr";

interface Message {
  text: string;
  sender: "bot" | "user";
}

// ─── UI Translations ─────────────────────────────────────────────────────────

const translations: Record<Language, {
  welcome: string;
  placeholder: string;
  title: string;
  subtitle: string;
}> = {
  en: {
    welcome: "Hello! 🙏 Welcome to Snehal Food's. How can I help you today?\n\nYou can ask about:\n• Menu & Prices\n• Timings\n• Location & Parking\n• Table Booking\n• Delivery\n• Offers & more!",
    placeholder: "Type a message...",
    title: "Snehal Assistant",
    subtitle: "Online | Happy to help 😊",
  },
  hi: {
    welcome: "नमस्ते! 🙏 स्नेहल फूड्स में आपका स्वागत है।\n\nआप पूछ सकते हैं:\n• मेनू और कीमत\n• समय\n• लोकेशन और पार्किंग\n• टेबल बुकिंग\n• डिलीवरी\n• ऑफर्स और बहुत कुछ!",
    placeholder: "मैसेज लिखें...",
    title: "स्नेहल सहायक",
    subtitle: "ऑनलाइन | मदद के लिए तैयार 😊",
  },
  mr: {
    welcome: "नमस्कार! 🙏 स्नेहल फूड्समध्ये आपले स्वागत आहे.\n\nतुम्ही विचारू शकता:\n• मेनू आणि किंमत\n• वेळ\n• लोकेशन आणि पार्किंग\n• टेबल बुकिंग\n• डिलिव्हरी\n• ऑफर्स आणि बरेच काही!",
    placeholder: "मेसेज टाइप करा...",
    title: "स्नेहल सहाय्यक",
    subtitle: "ऑनलाइन | मदतीसाठी तयार 😊",
  },
};

// ─── Response Database (INR Prices, Nagpur/Pune context) ─────────────────────
// Each category has responses in all 3 languages.
// Prices are in ₹ (Indian Rupees) appropriate for Nagpur/Pune region.

const responses: Record<Language, Record<string, string>> = {
  en: {
    // Menu & Food
    menu: "🍽️ Our Popular Menu Items:\n\n• Masala Dosa - ₹120\n• Idli Sambar (4 pcs) - ₹80\n• Butter Chicken - ₹280\n• Paneer Tikka Masala - ₹240\n• Chicken Biryani - ₹300\n• Veg Thali - ₹180\n• Non-Veg Thali - ₹250\n• Dal Makhani - ₹160\n• Roti (per pc) - ₹15\n• Naan - ₹40\n• Jeera Rice - ₹100\n• Gulab Jamun (2 pcs) - ₹60\n• Lassi - ₹50\n\nWould you like to know about any specific dish? 😊",
    
    dosa: "🥘 Masala Dosa - ₹120\nCrispy rice crepe filled with spiced potato mixture, served with sambar and coconut chutney. Our most popular breakfast item!\n\nWe also have:\n• Plain Dosa - ₹80\n• Butter Dosa - ₹100\n• Cheese Dosa - ₹140\n• Mysore Masala Dosa - ₹150",
    
    biryani: "🍚 Chicken Biryani - ₹300\nFragrant basmati rice cooked with tender chicken, herbs, and aromatic spices. Served with raita and salan.\n\nAlso available:\n• Veg Biryani - ₹200\n• Mutton Biryani - ₹350\n• Egg Biryani - ₹220\n• Paneer Biryani - ₹250",
    
    chicken: "🍗 Chicken Dishes:\n• Butter Chicken - ₹280\n• Chicken Tikka - ₹260\n• Chicken Biryani - ₹300\n• Chicken Curry - ₹240\n• Tandoori Chicken (half) - ₹280\n• Chicken 65 - ₹220\n• Chicken Lollipop - ₹240",
    
    paneer: "🧀 Paneer Dishes:\n• Paneer Tikka Masala - ₹240\n• Shahi Paneer - ₹220\n• Paneer Butter Masala - ₹230\n• Kadai Paneer - ₹220\n• Paneer Do Pyaza - ₹210\n• Paneer Biryani - ₹250",
    
    thali: "🍱 Thali Options:\n• Veg Thali - ₹180 (Includes: 2 sabzi, dal, rice, 3 roti, raita, papad, sweet)\n• Non-Veg Thali - ₹250 (Includes: 1 non-veg curry, 1 sabzi, dal, rice, 3 roti, raita, papad, sweet)\n• Special Thali - ₹320 (Premium items with extra variety)\n\nUnlimited roti and rice with all thalis! 🎉",
    
    breakfast: "🌅 Breakfast Menu (8 AM - 11 AM):\n• Masala Dosa - ₹120\n• Idli Sambar - ₹80\n• Medu Vada - ₹70\n• Poha - ₹60\n• Upma - ₹60\n• Sabudana Khichdi - ₹80\n• Aloo Paratha - ₹90\n• Chole Bhature - ₹120\n• Misal Pav - ₹100",
    
    dessert: "🍮 Desserts:\n• Gulab Jamun (2 pcs) - ₹60\n• Rasmalai (2 pcs) - ₹80\n• Ice Cream - ₹70\n• Gajar Ka Halwa - ₹90\n• Shrikhand - ₹80\n• Jalebi (per plate) - ₹60\n• Kulfi - ₹60",
    
    drinks: "🥤 Beverages:\n• Lassi (Sweet/Salt) - ₹50\n• Mango Lassi - ₹70\n• Buttermilk (Chaas) - ₹30\n• Fresh Lime Soda - ₹40\n• Cold Coffee - ₹80\n• Masala Chai - ₹20\n• Filter Coffee - ₹30\n• Fresh Juice - ₹60-90\n• Soft Drinks - ₹40",
    
    roti: "🫓 Breads:\n• Roti - ₹15\n• Butter Roti - ₹20\n• Naan - ₹40\n• Butter Naan - ₹50\n• Garlic Naan - ₹60\n• Tandoori Roti - ₹25\n• Paratha - ₹40\n• Laccha Paratha - ₹50\n• Rumali Roti - ₹30",
    
    rice: "🍚 Rice Items:\n• Steamed Rice - ₹80\n• Jeera Rice - ₹100\n• Veg Biryani - ₹200\n• Chicken Biryani - ₹300\n• Mutton Biryani - ₹350\n• Veg Pulao - ₹120\n• Curd Rice - ₹90",
    
    price: "💰 Our prices are very affordable! Starting from:\n• Chai - ₹20\n• Breakfast items from ₹60\n• Lunch/Dinner from ₹120\n• Thali from ₹180\n• Biryani from ₹200\n\nAll prices are inclusive of taxes. We also have combo offers! Ask about today's special offers. 😊",

    // Timings
    timing: "⏰ Our Timings:\n• Monday to Sunday: 8:00 AM - 11:00 PM\n• Breakfast: 8:00 AM - 11:00 AM\n• Lunch: 12:00 PM - 3:30 PM\n• Dinner: 7:00 PM - 11:00 PM\n• Last Order: 10:30 PM\n\nWe are open all 7 days including holidays! 🎉",

    // Location & Directions
    location: "📍 Location: Main Street, Downtown\n(Near Nagpur/Pune)\n\nHow to reach:\n• By Auto/Rickshaw: Ask for 'Snehal Food's, Main Street'\n• By Bus: Nearest bus stop - Downtown Stop (2 min walk)\n• Google Maps: Search 'Snehal Foods'\n\n🅿️ Free parking available for 2-wheelers and 4-wheelers!\n\nCall us: +91 98765 43210",

    // Table Booking / Reservation
    reservation: "📞 Table Booking:\n\nYou can book a table by:\n1️⃣ Call: +91 98765 43210\n2️⃣ WhatsApp: +91 98765 43210\n3️⃣ Walk-in (subject to availability)\n\n✅ Advance booking recommended for:\n• Weekend dinners\n• Groups of 5+\n• Special occasions\n\nNo booking charges! Free cancellation up to 2 hours before. 😊",

    // Vegetarian
    veg: "🥬 Vegetarian Options:\nWe have a huge veg menu!\n\n• Paneer Tikka Masala - ₹240\n• Shahi Paneer - ₹220\n• Dal Makhani - ₹160\n• Veg Biryani - ₹200\n• Masala Dosa - ₹120\n• Veg Thali - ₹180\n• Chole Bhature - ₹120\n• Palak Paneer - ₹210\n\n✅ Pure veg section available with separate kitchen area.\n🟢 All veg items marked with green dot on menu.",

    // Spice Level
    spicy: "🌶️ Spice Levels:\nWe customize spice as per your taste!\n\n• Mild (Kam teekha)\n• Medium (Normal)\n• Spicy (Teekha)\n• Extra Spicy (Bahut teekha)\n\nJust tell your waiter or mention in your order. We also have Jain food options (no onion, no garlic). 😊",

    // Delivery
    delivery: "🛵 Home Delivery:\n\n• Delivery radius: 10 km\n• Delivery time: 30-45 minutes\n• Minimum order: ₹200\n• Delivery charge: FREE above ₹500, else ₹30\n\nOrder through:\n📱 Call: +91 98765 43210\n📱 WhatsApp: +91 98765 43210\n📱 Swiggy & Zomato: Search 'Snehal Foods'\n\nCash on Delivery & Online Payment both accepted!",

    // Payment
    payment: "💳 Payment Options:\n\n✅ Cash\n✅ UPI (Google Pay, PhonePe, Paytm, BHIM)\n✅ Credit/Debit Cards\n✅ Net Banking\n✅ Sodexo/Meal Cards\n\n📱 Just scan our QR code at the table!\nNo minimum for card/UPI payment.",

    // Today's Special / Offers
    special: "🌟 Today's Specials:\n\n• Chef's Special Thali - ₹220 (Regular ₹280)\n• Hyderabadi Biryani - ₹280\n• Buy 1 Get 1 on Lassi!\n\n🎉 Running Offers:\n• 10% off on orders above ₹500\n• Free dessert on orders above ₹800\n• Weekend Family Pack - ₹999 (serves 4)\n• Student discount: 15% off with valid ID",
    
    offer: "🎉 Current Offers & Discounts:\n\n• 10% off on orders above ₹500\n• Free dessert on orders above ₹800\n• Weekend Family Pack - ₹999 (serves 4)\n• Student discount: 15% off with valid ID\n• Birthday special: Free cake with party booking of 10+\n• Zomato/Swiggy: Use app coupons for extra savings!\n\nOffers cannot be combined. T&C apply.",

    // Allergy
    allergy: "⚠️ Allergy Information:\n\nWe take allergies very seriously!\n• Please inform your waiter about any allergies\n• Common allergens labeled on menu (nuts, dairy, gluten)\n• Jain food available (no onion/garlic)\n• We can prepare dishes without specific ingredients\n\n🔒 Separate cooking area for special dietary needs.\nYour safety is our priority! 🙏",

    // Party & Events
    party: "🎉 Party & Event Booking:\n\n• Private dining area: Up to 50 guests\n• Full restaurant booking: Up to 150 guests\n• Outdoor catering also available!\n\nParty Packages:\n• Veg Package: ₹400/person\n• Non-Veg Package: ₹500/person\n• Premium Package: ₹700/person\n(Minimum 20 persons)\n\nIncludes: Starters + Main Course + Dessert + Drinks\n\n📞 Call: +91 98765 43210 for custom packages!",

    // Birthday
    birthday: "🎂 Birthday Celebrations:\n\n• Free birthday cake (with 10+ guests booking)\n• Special decoration - ₹500\n• DJ/Music arrangement available\n• Customized birthday menu\n• Photography service - ₹1000\n\nBook 3 days in advance for best arrangements!\n📞 Call: +91 98765 43210",

    // Anniversary
    anniversary: "💝 Anniversary Specials:\n\n• Couple dinner package - ₹1500 (includes candle light setup, 3-course meal)\n• Special decoration - ₹500\n• Complimentary dessert\n• Window/corner table priority\n\nBook in advance for best experience!\n📞 Call: +91 98765 43210",

    // WiFi
    wifi: "📶 Free WiFi available for all dine-in guests!\n\n🔑 Ask your waiter for the password.\nSpeed: High-speed internet for smooth browsing.",

    // Takeaway / Parcel
    takeaway: "📦 Takeaway/Parcel:\n\n✅ All items available for takeaway\n✅ Packed in food-grade containers\n✅ 5% discount on takeaway orders above ₹300\n✅ Ready in 15-20 minutes\n\nCall ahead to avoid waiting:\n📞 +91 98765 43210",

    // Feedback
    feedback: "📝 We value your feedback!\n\nShare your experience:\n📱 Google Review: Search 'Snehal Foods'\n📱 WhatsApp: +91 98765 43210\n📧 Email: info@snehalfoods.com\n📋 Feedback form available at the counter\n\nWe read every review and constantly improve! 🙏",

    // Hygiene & Cleanliness
    hygiene: "🧹 Hygiene & Safety:\n\n✅ FSSAI Certified Restaurant\n✅ Daily kitchen sanitization\n✅ Staff health checkups every month\n✅ RO water used for cooking & drinking\n✅ Fresh ingredients sourced daily\n✅ Temperature-controlled storage\n✅ Regular pest control\n\nYour health is our priority! 💪",

    // Parking
    parking: "🅿️ Parking Facility:\n\n• Free 2-wheeler parking\n• Free 4-wheeler parking (limited spots)\n• Valet parking on weekends\n• Well-lit & CCTV monitored\n\nParking area is right next to the restaurant entrance.",

    // Kids
    kids: "👶 Kids Menu & Facilities:\n\n• Kids Meal Combo - ₹120 (Mini thali with fun items)\n• French Fries - ₹80\n• Mini Pizza - ₹100\n• Ice Cream Sundae - ₹90\n\n✅ High chairs available\n✅ Kids-friendly cutlery\n✅ Small play area\n✅ No spicy options clearly marked",

    // AC / Seating
    ac: "❄️ Seating Options:\n\n• AC Indoor Dining (Ground Floor)\n• AC Indoor Dining (First Floor)\n• Non-AC Outdoor Seating (Garden area)\n• Private Dining Room (for parties)\n\nAll areas are clean, comfortable & well-maintained.\nTotal capacity: 150 seats",

    // Water
    water: "💧 We provide:\n\n• RO purified drinking water - FREE\n• Packaged water bottles available\n• Bisleri 500ml - ₹20\n• Bisleri 1L - ₹30",

    // Staff / Waiter
    staff: "👨‍🍳 Our Team:\n\n• Experienced chefs with 10+ years expertise\n• Trained & courteous waitstaff\n• Quick service - food served within 15-20 min\n• Hindi, Marathi & English speaking staff\n\nNeed a waiter? Just raise your hand or press the table bell! 🔔",

    // Phone / Contact
    contact: "📞 Contact Us:\n\n📱 Phone: +91 98765 43210\n📱 WhatsApp: +91 98765 43210\n📧 Email: info@snehalfoods.com\n📍 Address: Main Street, Downtown\n\n🕐 We're available 8 AM - 11 PM for calls.\nWhatsApp messages answered within 30 minutes!",

    // Jain Food
    jain: "🟢 Jain Food Available!\n\n• No onion, no garlic preparation\n• Separate cooking vessels used\n• Multiple Jain-friendly options:\n  - Jain Pulao - ₹140\n  - Jain Dal - ₹120\n  - Jain Paneer dishes available\n\nJust mention 'Jain' while ordering!",

    // Online Order
    online: "📱 Order Online:\n\n• Swiggy: Search 'Snehal Foods'\n• Zomato: Search 'Snehal Foods'\n• Direct: Call/WhatsApp +91 98765 43210\n\n💡 Tip: Order directly for better prices!\nApp orders may have platform charges.",

    // Complaints
    complaint: "😔 We're sorry for the inconvenience!\n\nPlease share your complaint:\n📱 WhatsApp: +91 98765 43210\n📞 Call Manager: +91 98765 43210\n📧 Email: info@snehalfoods.com\n\nWe will resolve your issue within 24 hours.\nYour satisfaction matters most to us! 🙏",

    // Thank you / Greeting
    greeting: "Thank you! 🙏 We appreciate you choosing Snehal Food's.\n\nIs there anything else I can help you with? 😊",

    // Job / Career
    job: "💼 Careers at Snehal Food's:\n\nWe're always looking for passionate people!\nCurrent openings:\n• Chef / Cook\n• Waiter / Waitress\n• Delivery Boy\n• Kitchen Helper\n\n📧 Send resume to: info@snehalfoods.com\n📞 Or call: +91 98765 43210",

    // Default fallback
    default: "🙏 Thank you for your message! I can help you with:\n\n• 🍽️ Menu & Prices - 'menu'\n• ⏰ Timings - 'timing'\n• 📍 Location - 'location'\n• 📞 Table Booking - 'book table'\n• 🛵 Delivery - 'delivery'\n• 💳 Payment - 'payment'\n• 🎉 Party/Events - 'party'\n• 🎁 Offers - 'offers'\n\nOr just type your question! 😊",
  },

  hi: {
    menu: "🍽️ हमारा मेनू:\n\n• मसाला डोसा - ₹120\n• इडली सांभर (4 पीस) - ₹80\n• बटर चिकन - ₹280\n• पनीर टिक्का मसाला - ₹240\n• चिकन बिरयानी - ₹300\n• वेज थाली - ₹180\n• नॉन-वेज थाली - ₹250\n• दाल मखनी - ₹160\n• रोटी - ₹15\n• नान - ₹40\n• जीरा राइस - ₹100\n• गुलाब जामुन (2 पीस) - ₹60\n• लस्सी - ₹50\n\nकिसी डिश के बारे में और जानना है? 😊",
    
    dosa: "🥘 मसाला डोसा - ₹120\nक्रिस्पी डोसा आलू की भरावन के साथ, सांभर और चटनी के साथ सर्व किया जाता है।\n\n• प्लेन डोसा - ₹80\n• बटर डोसा - ₹100\n• चीज़ डोसा - ₹140\n• मैसूर मसाला डोसा - ₹150",
    
    biryani: "🍚 चिकन बिरयानी - ₹300\nबासमती चावल, चिकन और मसालों के साथ बनाई गई। रायता और सालन के साथ।\n\n• वेज बिरयानी - ₹200\n• मटन बिरयानी - ₹350\n• एग बिरयानी - ₹220\n• पनीर बिरयानी - ₹250",
    
    chicken: "🍗 चिकन डिशेज़:\n• बटर चिकन - ₹280\n• चिकन टिक्का - ₹260\n• चिकन बिरयानी - ₹300\n• चिकन करी - ₹240\n• तंदूरी चिकन (हाफ) - ₹280\n• चिकन 65 - ₹220\n• चिकन लॉलीपॉप - ₹240",
    
    paneer: "🧀 पनीर डिशेज़:\n• पनीर टिक्का मसाला - ₹240\n• शाही पनीर - ₹220\n• पनीर बटर मसाला - ₹230\n• कड़ाई पनीर - ₹220\n• पनीर दो प्याज़ा - ₹210\n• पनीर बिरयानी - ₹250",
    
    thali: "🍱 थाली:\n• वेज थाली - ₹180 (2 सब्ज़ी, दाल, चावल, 3 रोटी, रायता, पापड़, मिठाई)\n• नॉन-वेज थाली - ₹250\n• स्पेशल थाली - ₹320\n\nसभी थाली में रोटी और चावल अनलिमिटेड! 🎉",
    
    breakfast: "🌅 ब्रेकफास्ट मेनू (8 AM - 11 AM):\n• मसाला डोसा - ₹120\n• इडली सांभर - ₹80\n• मेदू वड़ा - ₹70\n• पोहा - ₹60\n• उपमा - ₹60\n• साबूदाना खिचड़ी - ₹80\n• आलू पराठा - ₹90\n• छोले भटूरे - ₹120\n• मिसल पाव - ₹100",
    
    dessert: "🍮 मिठाई:\n• गुलाब जामुन (2 पीस) - ₹60\n• रसमलाई (2 पीस) - ₹80\n• आइसक्रीम - ₹70\n• गाजर का हलवा - ₹90\n• श्रीखंड - ₹80\n• जलेबी (प्लेट) - ₹60\n• कुल्फी - ₹60",
    
    drinks: "🥤 पेय पदार्थ:\n• लस्सी (मीठी/नमकीन) - ₹50\n• मैंगो लस्सी - ₹70\n• छाछ - ₹30\n• लाइम सोडा - ₹40\n• कोल्ड कॉफी - ₹80\n• मसाला चाय - ₹20\n• फ्रेश जूस - ₹60-90\n• सॉफ्ट ड्रिंक - ₹40",
    
    roti: "🫓 रोटी/ब्रेड:\n• रोटी - ₹15\n• बटर रोटी - ₹20\n• नान - ₹40\n• बटर नान - ₹50\n• गार्लिक नान - ₹60\n• तंदूरी रोटी - ₹25\n• पराठा - ₹40",
    
    rice: "🍚 चावल:\n• स्टीम्ड राइस - ₹80\n• जीरा राइस - ₹100\n• वेज बिरयानी - ₹200\n• चिकन बिरयानी - ₹300\n• वेज पुलाव - ₹120",
    
    price: "💰 हमारे दाम बहुत वाजिब हैं!\n• चाय - ₹20 से\n• ब्रेकफास्ट - ₹60 से\n• लंच/डिनर - ₹120 से\n• थाली - ₹180 से\n• बिरयानी - ₹200 से\n\nसभी प्राइस टैक्स सहित हैं। कॉम्बो ऑफर भी हैं! 😊",

    timing: "⏰ हमारा समय:\n• सोमवार से रविवार: सुबह 8:00 - रात 11:00\n• ब्रेकफास्ट: सुबह 8:00 - 11:00\n• लंच: दोपहर 12:00 - 3:30\n• डिनर: शाम 7:00 - रात 11:00\n• लास्ट ऑर्डर: रात 10:30\n\nसातों दिन खुला है, छुट्टियों में भी! 🎉",

    location: "📍 पता: मेन स्ट्रीट, डाउनटाउन\n(नागपुर/पुणे के पास)\n\nकैसे पहुँचें:\n• ऑटो/रिक्शा: 'स्नेहल फूड्स, मेन स्ट्रीट' बोलें\n• बस: डाउनटाउन स्टॉप (2 मिनट पैदल)\n• Google Maps: 'Snehal Foods' सर्च करें\n\n🅿️ फ्री पार्किंग उपलब्ध!\n📞 फोन: +91 98765 43210",

    reservation: "📞 टेबल बुकिंग:\n\n1️⃣ फोन: +91 98765 43210\n2️⃣ WhatsApp: +91 98765 43210\n3️⃣ सीधे आइए (जगह मिलने पर)\n\n✅ एडवांस बुकिंग ज़रूरी:\n• वीकेंड डिनर\n• 5+ लोगों का ग्रुप\n• स्पेशल मौके\n\nकोई बुकिंग चार्ज नहीं! 😊",

    veg: "🥬 शाकाहारी मेनू:\n• पनीर टिक्का मसाला - ₹240\n• शाही पनीर - ₹220\n• दाल मखनी - ₹160\n• वेज बिरयानी - ₹200\n• मसाला डोसा - ₹120\n• वेज थाली - ₹180\n• छोले भटूरे - ₹120\n• पालक पनीर - ₹210\n\n✅ अलग वेज किचन एरिया है।\n🟢 सभी वेज आइटम पर हरा मार्क है।",

    spicy: "🌶️ मसाला लेवल:\nआपकी पसंद के अनुसार!\n\n• हल्का (Mild)\n• नॉर्मल (Medium)\n• तीखा (Spicy)\n• बहुत तीखा (Extra Spicy)\n\nवेटर को बताइए। जैन फूड भी मिलता है! 😊",

    delivery: "🛵 होम डिलीवरी:\n\n• 10 किमी तक\n• समय: 30-45 मिनट\n• मिनिमम ऑर्डर: ₹200\n• ₹500 से ऊपर फ्री डिलीवरी, नहीं तो ₹30\n\n📱 कॉल: +91 98765 43210\n📱 WhatsApp: +91 98765 43210\n📱 Swiggy/Zomato पर भी मिलेंगे!\n\nCOD और ऑनलाइन दोनों चलेगा!",

    payment: "💳 पेमेंट:\n\n✅ कैश\n✅ UPI (Google Pay, PhonePe, Paytm)\n✅ क्रेडिट/डेबिट कार्ड\n✅ मील कार्ड (Sodexo)\n\n📱 QR कोड टेबल पर है!",

    special: "🌟 आज का स्पेशल:\n\n• शेफ स्पेशल थाली - ₹220\n• हैदराबादी बिरयानी - ₹280\n• लस्सी पर Buy 1 Get 1!\n\n🎉 ऑफर:\n• ₹500 से ऊपर 10% छूट\n• ₹800 से ऊपर फ्री मिठाई\n• वीकेंड फैमिली पैक - ₹999\n• स्टूडेंट 15% छूट (ID दिखाएं)",
    
    offer: "🎉 ऑफर:\n• ₹500 से ऊपर 10% छूट\n• ₹800 से ऊपर फ्री डेज़र्ट\n• वीकेंड फैमिली पैक - ₹999 (4 लोगों के लिए)\n• स्टूडेंट 15% छूट\n• बर्थडे: 10+ लोगों की बुकिंग पर फ्री केक",

    allergy: "⚠️ एलर्जी जानकारी:\n• वेटर को ज़रूर बताएं\n• मेनू पर एलर्जन मार्क किया है\n• जैन फूड उपलब्ध\n• बिना किसी सामग्री के भी बना सकते हैं\n\nआपकी सेहत हमारी प्राथमिकता! 🙏",

    party: "🎉 पार्टी बुकिंग:\n\n• प्राइवेट एरिया: 50 लोगों तक\n• पूरा रेस्टोरेंट: 150 लोगों तक\n• आउटडोर केटरिंग भी!\n\nपैकेज:\n• वेज - ₹400/व्यक्ति\n• नॉन-वेज - ₹500/व्यक्ति\n• प्रीमियम - ₹700/व्यक्ति\n(मिनिमम 20 लोग)\n\n📞 +91 98765 43210",

    birthday: "🎂 बर्थडे:\n• 10+ मेहमानों पर फ्री केक\n• डेकोरेशन - ₹500\n• DJ/म्यूज़िक\n• कस्टम मेनू\n• फोटोग्राफी - ₹1000\n\n3 दिन पहले बुक करें!\n📞 +91 98765 43210",

    anniversary: "💝 एनिवर्सरी:\n• कपल डिनर - ₹1500 (कैंडल लाइट + 3-कोर्स मील)\n• डेकोरेशन - ₹500\n• फ्री डेज़र्ट\n\n📞 +91 98765 43210",

    wifi: "📶 फ्री WiFi! वेटर से पासवर्ड लें। 🔑",

    takeaway: "📦 पार्सल/टेकअवे:\n✅ सभी आइटम\n✅ ₹300 से ऊपर 5% छूट\n✅ 15-20 मिनट में तैयार\n📞 +91 98765 43210",

    feedback: "📝 फीडबैक:\n📱 Google Review\n📱 WhatsApp: +91 98765 43210\n📧 info@snehalfoods.com\n\nहम हर रिव्यू पढ़ते हैं! 🙏",

    hygiene: "🧹 स्वच्छता:\n✅ FSSAI प्रमाणित\n✅ रोज़ सफाई\n✅ स्टाफ हेल्थ चेकअप\n✅ RO पानी\n✅ ताज़ी सामग्री\n\nआपकी सेहत हमारी ज़िम्मेदारी! 💪",

    parking: "🅿️ पार्किंग:\n• फ्री 2-व्हीलर पार्किंग\n• फ्री 4-व्हीलर पार्किंग\n• वीकेंड पर वैलेट\n• CCTV से सुरक्षित",

    kids: "👶 बच्चों का मेनू:\n• किड्स मील - ₹120\n• फ्रेंच फ्राइज़ - ₹80\n• मिनी पिज़्ज़ा - ₹100\n• आइसक्रीम - ₹90\n\n✅ हाई चेयर उपलब्ध\n✅ प्ले एरिया",

    ac: "❄️ बैठक:\n• AC इंडोर (ग्राउंड + फर्स्ट फ्लोर)\n• नॉन-AC आउटडोर (गार्डन)\n• प्राइवेट रूम (पार्टी के लिए)\n\nकुल 150 सीट",

    water: "💧 RO प्यूरीफाइड पानी फ्री!\n• बिसलेरी 500ml - ₹20\n• बिसलेरी 1L - ₹30",

    staff: "👨‍🍳 हमारी टीम:\n• अनुभवी शेफ (10+ साल)\n• ट्रेंड वेटर\n• 15-20 मिनट में खाना\n• हिंदी, मराठी, इंग्लिश बोलते हैं\n\nवेटर बुलाने के लिए हाथ उठाएं या बेल दबाएं! 🔔",

    contact: "📞 संपर्क:\n📱 फोन: +91 98765 43210\n📱 WhatsApp: +91 98765 43210\n📧 info@snehalfoods.com\n📍 मेन स्ट्रीट, डाउनटाउन\n\n🕐 सुबह 8 - रात 11 बजे तक कॉल करें।",

    jain: "🟢 जैन फूड:\n• बिना प्याज़-लहसुन\n• अलग बर्तन\n• जैन पुलाव - ₹140\n• जैन दाल - ₹120\n• जैन पनीर डिशेज़\n\nऑर्डर करते वक्त 'जैन' बोलें!",

    online: "📱 ऑनलाइन ऑर्डर:\n• Swiggy: 'Snehal Foods' सर्च करें\n• Zomato: 'Snehal Foods' सर्च करें\n• डायरेक्ट: +91 98765 43210\n\n💡 डायरेक्ट ऑर्डर सस्ता पड़ता है!",

    complaint: "😔 असुविधा के लिए माफी!\n📱 WhatsApp: +91 98765 43210\n📞 मैनेजर: +91 98765 43210\n\n24 घंटे में समाधान! 🙏",

    greeting: "धन्यवाद! 🙏 स्नेहल फूड्स चुनने के लिए शुक्रिया।\nऔर कुछ मदद चाहिए? 😊",

    job: "💼 नौकरी:\n• शेफ / कुक\n• वेटर\n• डिलीवरी बॉय\n• किचन हेल्पर\n\n📧 info@snehalfoods.com\n📞 +91 98765 43210",

    default: "🙏 धन्यवाद! मैं इनमें मदद कर सकता हूँ:\n\n• 🍽️ मेनू - 'मेनू'\n• ⏰ समय - 'टाइम'\n• 📍 पता - 'कहाँ'\n• 📞 बुकिंग - 'टेबल बुक'\n• 🛵 डिलीवरी - 'डिलीवरी'\n• 🎉 पार्टी - 'पार्टी'\n• 🎁 ऑफर - 'ऑफर'\n\nया बस अपना सवाल लिखें! 😊",
  },

  mr: {
    menu: "🍽️ आमचा मेनू:\n\n• मसाला डोसा - ₹120\n• इडली सांबार (4 पीस) - ₹80\n• बटर चिकन - ₹280\n• पनीर टिक्का मसाला - ₹240\n• चिकन बिर्याणी - ₹300\n• वेज थाळी - ₹180\n• नॉन-वेज थाळी - ₹250\n• दाल मखनी - ₹160\n• रोटी - ₹15\n• नान - ₹40\n• जिरा राइस - ₹100\n• गुलाब जामुन (2 पीस) - ₹60\n• लस्सी - ₹50\n\nकोणत्या पदार्थाबद्दल जाणून घ्यायचे आहे? 😊",
    
    dosa: "🥘 मसाला डोसा - ₹120\nक्रिस्पी डोसा बटाट्याच्या भरणासह, सांबार आणि चटणीसह.\n\n• प्लेन डोसा - ₹80\n• बटर डोसा - ₹100\n• चीज डोसा - ₹140\n• म्हैसूर मसाला डोसा - ₹150",
    
    biryani: "🍚 चिकन बिर्याणी - ₹300\nबासमती तांदूळ, चिकन आणि मसाल्यांसह. रायता आणि सालनसह.\n\n• वेज बिर्याणी - ₹200\n• मटण बिर्याणी - ₹350\n• एग बिर्याणी - ₹220\n• पनीर बिर्याणी - ₹250",
    
    chicken: "🍗 चिकन:\n• बटर चिकन - ₹280\n• चिकन टिक्का - ₹260\n• चिकन बिर्याणी - ₹300\n• चिकन करी - ₹240\n• तंदूरी चिकन (हाफ) - ₹280\n• चिकन 65 - ₹220\n• चिकन लॉलीपॉप - ₹240",
    
    paneer: "🧀 पनीर:\n• पनीर टिक्का मसाला - ₹240\n• शाही पनीर - ₹220\n• पनीर बटर मसाला - ₹230\n• कडाई पनीर - ₹220\n• पनीर बिर्याणी - ₹250",
    
    thali: "🍱 थाळी:\n• वेज थाळी - ₹180 (2 भाजी, दाल, भात, 3 रोटी, रायता, पापड, गोड)\n• नॉन-वेज थाळी - ₹250\n• स्पेशल थाळी - ₹320\n\nसर्व थाळींमध्ये रोटी आणि भात अनलिमिटेड! 🎉",
    
    breakfast: "🌅 ब्रेकफास्ट (8 AM - 11 AM):\n• मसाला डोसा - ₹120\n• इडली सांबार - ₹80\n• मेदू वडा - ₹70\n• पोहे - ₹60\n• उपमा - ₹60\n• साबुदाणा खिचडी - ₹80\n• आलू पराठा - ₹90\n• छोले भटुरे - ₹120\n• मिसळ पाव - ₹100",
    
    dessert: "🍮 गोड पदार्थ:\n• गुलाब जामुन (2 पीस) - ₹60\n• रसमलाई (2 पीस) - ₹80\n• आइसक्रीम - ₹70\n• गाजर हलवा - ₹90\n• श्रीखंड - ₹80\n• जिलबी (प्लेट) - ₹60\n• कुल्फी - ₹60",
    
    drinks: "🥤 पेये:\n• लस्सी (गोड/खारी) - ₹50\n• मँगो लस्सी - ₹70\n• ताक - ₹30\n• लाइम सोडा - ₹40\n• कोल्ड कॉफी - ₹80\n• मसाला चहा - ₹20\n• ताजा रस - ₹60-90\n• सॉफ्ट ड्रिंक - ₹40",
    
    roti: "🫓 रोटी/ब्रेड:\n• रोटी - ₹15\n• बटर रोटी - ₹20\n• नान - ₹40\n• बटर नान - ₹50\n• गार्लिक नान - ₹60\n• तंदूरी रोटी - ₹25\n• पराठा - ₹40",
    
    rice: "🍚 भात:\n• वाफवलेला भात - ₹80\n• जिरा राइस - ₹100\n• वेज बिर्याणी - ₹200\n• चिकन बिर्याणी - ₹300\n• वेज पुलाव - ₹120",
    
    price: "💰 आमच्या किमती अगदी वाजवी आहेत!\n• चहा - ₹20 पासून\n• ब्रेकफास्ट - ₹60 पासून\n• लंच/डिनर - ₹120 पासून\n• थाळी - ₹180 पासून\n• बिर्याणी - ₹200 पासून\n\nसर्व किमती टॅक्ससह! 😊",

    timing: "⏰ आमची वेळ:\n• सोमवार ते रविवार: सकाळी 8:00 - रात्री 11:00\n• ब्रेकफास्ट: 8:00 - 11:00\n• लंच: 12:00 - 3:30\n• डिनर: 7:00 - 11:00\n• शेवटचा ऑर्डर: 10:30\n\nसर्व 7 दिवस उघडे, सुट्टीच्या दिवशीही! 🎉",

    location: "📍 पत्ता: मेन स्ट्रीट, डाउनटाउन\n(नागपूर/पुणे जवळ)\n\nकसे पोहोचाल:\n• ऑटो/रिक्षा: 'स्नेहल फूड्स, मेन स्ट्रीट' सांगा\n• बस: डाउनटाउन स्टॉप (2 मिनिटे चालत)\n• Google Maps: 'Snehal Foods' शोधा\n\n🅿️ मोफत पार्किंग!\n📞 +91 98765 43210",

    reservation: "📞 टेबल बुकिंग:\n\n1️⃣ फोन: +91 98765 43210\n2️⃣ WhatsApp: +91 98765 43210\n3️⃣ थेट या (जागा मिळाल्यास)\n\n✅ आगाऊ बुकिंग:\n• वीकेंड डिनर\n• 5+ लोकांचा गट\n• विशेष प्रसंग\n\nबुकिंग चार्ज नाही! 😊",

    veg: "🥬 शाकाहारी:\n• पनीर टिक्का मसाला - ₹240\n• शाही पनीर - ₹220\n• दाल मखनी - ₹160\n• वेज बिर्याणी - ₹200\n• मसाला डोसा - ₹120\n• वेज थाळी - ₹180\n\n✅ वेगळा वेज किचन एरिया\n🟢 सर्व वेज आयटमवर हिरवा मार्क",

    spicy: "🌶️ मसाला लेवल:\n• सौम्य (Mild)\n• नॉर्मल (Medium)\n• तिखट (Spicy)\n• खूप तिखट (Extra Spicy)\n\nवेटरला सांगा. जैन फूडही मिळते! 😊",

    delivery: "🛵 होम डिलिव्हरी:\n• 10 किमी पर्यंत\n• वेळ: 30-45 मिनिटे\n• मिनिमम ऑर्डर: ₹200\n• ₹500 वर मोफत, नाहीतर ₹30\n\n📱 कॉल: +91 98765 43210\n📱 WhatsApp: +91 98765 43210\n📱 Swiggy/Zomato वर शोधा!\n\nCOD आणि ऑनलाइन दोन्ही चालेल!",

    payment: "💳 पेमेंट:\n✅ रोख\n✅ UPI (Google Pay, PhonePe, Paytm)\n✅ क्रेडिट/डेबिट कार्ड\n✅ मील कार्ड (Sodexo)\n\n📱 टेबलवर QR कोड आहे!",

    special: "🌟 आजचे स्पेशल:\n• शेफ स्पेशल थाळी - ₹220\n• हैदराबादी बिर्याणी - ₹280\n• लस्सी Buy 1 Get 1!\n\n🎉 ऑफर:\n• ₹500 वर 10% सूट\n• ₹800 वर मोफत गोड पदार्थ\n• वीकेंड फॅमिली पॅक - ₹999\n• विद्यार्थी 15% सूट (ID दाखवा)",
    
    offer: "🎉 ऑफर:\n• ₹500 वर 10% सूट\n• ₹800 वर मोफत डेझर्ट\n• वीकेंड फॅमिली पॅक - ₹999\n• विद्यार्थी 15% सूट\n• वाढदिवस: 10+ लोकांच्या बुकिंगवर मोफत केक",

    allergy: "⚠️ ॲलर्जी:\n• वेटरला नक्की सांगा\n• मेनूवर ॲलर्जन मार्क आहे\n• जैन फूड उपलब्ध\n\nतुमचे आरोग्य आमची प्राथमिकता! 🙏",

    party: "🎉 पार्टी बुकिंग:\n• प्रायव्हेट एरिया: 50 लोकांपर्यंत\n• पूर्ण रेस्टॉरंट: 150 लोकांपर्यंत\n• आउटडोर केटरिंग!\n\nपॅकेज:\n• वेज - ₹400/व्यक्ती\n• नॉन-वेज - ₹500/व्यक्ती\n• प्रीमियम - ₹700/व्यक्ती\n(मिनिमम 20 लोक)\n\n📞 +91 98765 43210",

    birthday: "🎂 वाढदिवस:\n• 10+ पाहुण्यांवर मोफत केक\n• डेकोरेशन - ₹500\n• DJ/म्युझिक\n• कस्टम मेनू\n• फोटोग्राफी - ₹1000\n\n3 दिवस आधी बुक करा!\n📞 +91 98765 43210",

    anniversary: "💝 ॲनिव्हर्सरी:\n• कपल डिनर - ₹1500 (कँडल लाइट + 3-कोर्स मील)\n• डेकोरेशन - ₹500\n• मोफत डेझर्ट\n\n📞 +91 98765 43210",

    wifi: "📶 मोफत WiFi! वेटरकडून पासवर्ड घ्या. 🔑",

    takeaway: "📦 पार्सल/टेकअवे:\n✅ सर्व आयटम\n✅ ₹300 वर 5% सूट\n✅ 15-20 मिनिटांत तयार\n📞 +91 98765 43210",

    feedback: "📝 फीडबॅक:\n📱 Google Review\n📱 WhatsApp: +91 98765 43210\n📧 info@snehalfoods.com\n\nआम्ही प्रत्येक रिव्ह्यू वाचतो! 🙏",

    hygiene: "🧹 स्वच्छता:\n✅ FSSAI प्रमाणित\n✅ रोज स्वच्छता\n✅ स्टाफ हेल्थ चेकअप\n✅ RO पाणी\n✅ ताजे साहित्य\n\nतुमचे आरोग्य आमची जबाबदारी! 💪",

    parking: "🅿️ पार्किंग:\n• मोफत 2-व्हीलर\n• मोफत 4-व्हीलर\n• वीकेंडला वॅलेट\n• CCTV सुरक्षित",

    kids: "👶 मुलांचा मेनू:\n• किड्स मील - ₹120\n• फ्रेंच फ्राइज - ₹80\n• मिनी पिझ्झा - ₹100\n• आइसक्रीम - ₹90\n\n✅ हाय चेअर\n✅ प्ले एरिया",

    ac: "❄️ बसण्याची व्यवस्था:\n• AC इनडोअर (ग्राउंड + फर्स्ट फ्लोर)\n• नॉन-AC आउटडोअर (गार्डन)\n• प्रायव्हेट रूम (पार्टीसाठी)\n\nएकूण 150 सीट",

    water: "💧 RO प्युरिफाइड पाणी मोफत!\n• बिसलेरी 500ml - ₹20\n• बिसलेरी 1L - ₹30",

    staff: "👨‍🍳 आमची टीम:\n• अनुभवी शेफ (10+ वर्षे)\n• प्रशिक्षित वेटर\n• 15-20 मिनिटांत जेवण\n• हिंदी, मराठी, इंग्रजी बोलतात\n\nवेटर बोलवायला हात वर करा किंवा बेल वाजवा! 🔔",

    contact: "📞 संपर्क:\n📱 फोन: +91 98765 43210\n📱 WhatsApp: +91 98765 43210\n📧 info@snehalfoods.com\n📍 मेन स्ट्रीट, डाउनटाउन\n\n🕐 सकाळी 8 - रात्री 11 कॉल करा.",

    jain: "🟢 जैन फूड:\n• कांदा-लसूण नाही\n• वेगळी भांडी\n• जैन पुलाव - ₹140\n• जैन दाल - ₹120\n\nऑर्डर करताना 'जैन' सांगा!",

    online: "📱 ऑनलाइन ऑर्डर:\n• Swiggy: 'Snehal Foods' शोधा\n• Zomato: 'Snehal Foods' शोधा\n• डायरेक्ट: +91 98765 43210\n\n💡 डायरेक्ट ऑर्डर स्वस्त!",

    complaint: "😔 गैरसोयीबद्दल माफी!\n📱 WhatsApp: +91 98765 43210\n📞 मॅनेजर: +91 98765 43210\n\n24 तासांत निराकरण! 🙏",

    greeting: "धन्यवाद! 🙏 स्नेहल फूड्स निवडल्याबद्दल आभार.\nआणखी काही मदत हवी? 😊",

    job: "💼 नोकरी:\n• शेफ / कुक\n• वेटर\n• डिलिव्हरी बॉय\n• किचन हेल्पर\n\n📧 info@snehalfoods.com\n📞 +91 98765 43210",

    default: "🙏 धन्यवाद! मी यात मदत करू शकतो:\n\n• 🍽️ मेनू - 'मेनू'\n• ⏰ वेळ - 'टाइम'\n• 📍 पत्ता - 'कुठे'\n• 📞 बुकिंग - 'टेबल बुक'\n• 🛵 डिलिव्हरी - 'डिलिव्हरी'\n• 🎉 पार्टी - 'पार्टी'\n• 🎁 ऑफर - 'ऑफर'\n\nकिंवा तुमचा प्रश्न लिहा! 😊",
  },
};

// ─── Fuzzy Keyword Matching ──────────────────────────────────────────────────
// Handles WhatsApp-style casual typing, misspellings, and common variations.
// Each keyword list includes correct spellings AND common misspellings/variations.

const keywordMap: Record<Language, Record<string, string[]>> = {
  en: {
    menu: ["menu", "manu", "menue", "food", "fod", "foood", "dish", "dishes", "eat", "khana", "order", "ordr", "what do you serve", "what u serve", "items", "item", "list", "show menu", "full menu", "wat food"],
    dosa: ["dosa", "dosai", "dose", "masala dosa", "plain dosa"],
    biryani: ["biryani", "biriyani", "briyani", "birani", "biryanee", "dum biryani"],
    chicken: ["chicken", "chiken", "chikn", "chickan", "non veg", "nonveg", "non-veg", "meat"],
    paneer: ["paneer", "paner", "panir", "cottage cheese", "tofu"],
    thali: ["thali", "thalli", "thaali", "plate", "full meal", "combo"],
    breakfast: ["breakfast", "brekfast", "morning", "subah", "nashta", "snacks", "nasta"],
    dessert: ["dessert", "desert", "sweet", "sweets", "mithai", "meetha", "ice cream", "icecream", "gulab jamun", "kulfi", "halwa"],
    drinks: ["drink", "drinks", "beverage", "juice", "lassi", "chai", "tea", "coffee", "cold drink", "paani", "water bottle", "soda", "chaas", "buttermilk"],
    roti: ["roti", "chapati", "chapathi", "naan", "nan", "bread", "paratha", "parantha", "rumali"],
    rice: ["rice", "chawal", "pulao", "pulav"],
    price: ["price", "cost", "rate", "rates", "kitna", "how much", "charge", "charges", "expensive", "cheap", "sasta", "mehenga", "budget", "affordable", "daam", "kimat"],
    timing: ["time", "timing", "timings", "hour", "hours", "open", "close", "closed", "when", "schedule", "kab", "kitne baje", "band", "khula", "working hours", "holiday", "sunday", "saturday"],
    location: ["where", "location", "loction", "locaton", "address", "adress", "direction", "directions", "map", "maps", "find", "reach", "kaha", "kahan", "kidhar", "rasta", "route", "gps", "navigate"],
    reservation: ["book", "booking", "boking", "reserve", "reservation", "table", "tabel", "seat", "seats", "table book", "book table", "book karo", "table chahiye", "table milega", "seat milegi", "available table", "kaise book", "table kase"],
    veg: ["veg", "vegetarian", "vegeterian", "vegan", "no meat", "plant", "shakahari", "pure veg", "only veg", "without nonveg"],
    spicy: ["spicy", "spice", "hot", "mild", "chili", "chilli", "heat", "teekha", "tikha", "mirchi", "kam masala", "jyada masala", "less spicy", "more spicy", "not spicy"],
    delivery: ["deliver", "delivery", "delivary", "deliveri", "home delivery", "ghar pe", "ghar par", "order online", "ship", "online order", "zomato", "swiggy", "food delivery", "ghar bhejo"],
    payment: ["pay", "payment", "paymnt", "card", "upi", "cash", "wallet", "gpay", "google pay", "phonepe", "paytm", "bhim", "sodexo", "online payment", "qr code", "qr", "paise kaise", "card chalega"],
    special: ["special", "spcial", "today", "recommend", "best", "popular", "signature", "chef special", "aaj ka", "trending", "famous", "must try"],
    offer: ["offer", "offr", "discount", "discont", "coupon", "deal", "deals", "sale", "promo", "promotion", "save", "saving", "cashback", "free", "scheme"],
    allergy: ["allergy", "allergic", "alergy", "alergi", "gluten", "nut", "nuts", "dairy", "intolerance", "lactose"],
    party: ["party", "parti", "group", "catering", "catring", "event", "events", "celebration", "private dining", "function", "get together"],
    birthday: ["birthday", "bday", "b'day", "bithday", "janamdin", "janmdin"],
    anniversary: ["anniversary", "anniversry", "aniversary", "wedding anniversary", "marriage anniversary"],
    wifi: ["wifi", "wi-fi", "wi fi", "internet", "net"],
    takeaway: ["takeaway", "take away", "parcel", "parcl", "pack", "to go", "bta do"],
    feedback: ["feedback", "review", "revew", "complain", "complaint", "suggestion", "rating", "rate"],
    hygiene: ["hygiene", "hyegene", "clean", "cleanliness", "safe", "safety", "fssai", "sanitize", "health"],
    parking: ["parking", "parkng", "park", "gaadi", "gadi", "bike", "car", "vehicle"],
    kids: ["kids", "children", "child", "baby", "baccha", "bachha", "bachche", "kid menu", "small portion"],
    ac: ["ac", "air condition", "fan", "seating", "seat", "sit", "indoor", "outdoor", "garden"],
    water: ["water", "pani", "paani", "mineral water", "bisleri"],
    staff: ["staff", "waiter", "waitress", "server", "service", "slow service", "fast service", "manager", "chef"],
    contact: ["contact", "phone", "call", "number", "whatsapp", "email", "reach"],
    jain: ["jain", "jaina", "no onion", "no garlic", "no pyaz", "bina lahsun"],
    online: ["online", "app", "swiggy", "zomato", "website", "order online"],
    complaint: ["complaint", "complain", "problem", "issue", "bad", "worst", "terrible", "poor", "not good", "kharab"],
    greeting: ["thank", "thanks", "thanku", "thnk", "thnks", "thx", "ok", "okay", "bye", "good", "nice", "great", "awesome", "perfect", "wonderful", "hello", "hi", "hey", "namaste", "namaskar", "hii", "hiii"],
    job: ["job", "jobs", "career", "vacancy", "hiring", "work", "naukri", "kaam", "employment"],
  },
  hi: {
    menu: ["मेनू", "मेनु", "खाना", "खाने", "व्यंजन", "लिस्ट", "क्या मिलता", "क्या मिलेगा", "क्या है", "कया है", "कोनसा खाना", "कौनसा खाना", "sab kya milta", "menu dikhao", "kya milta", "kya milega", "khana dikhao"],
    dosa: ["डोसा", "दोसा", "मसाला डोसा", "dosa"],
    biryani: ["बिरयानी", "बिर्यानी", "biryani", "biriyani", "briyani"],
    chicken: ["चिकन", "चिकेन", "मटन", "नॉनवेज", "नॉन वेज", "मांसाहारी", "chicken", "nonveg", "non veg"],
    paneer: ["पनीर", "पनिर", "paneer", "paner"],
    thali: ["थाली", "थालि", "thali", "thaali", "प्लेट"],
    breakfast: ["नाश्ता", "ब्रेकफास्ट", "सुबह का खाना", "nashta", "breakfast", "subah"],
    dessert: ["मिठाई", "मीठा", "गुलाब जामुन", "हलवा", "आइसक्रीम", "meetha", "sweet", "dessert"],
    drinks: ["पीने", "ड्रिंक", "लस्सी", "चाय", "कॉफी", "जूस", "छाछ", "drink", "lassi", "chai"],
    roti: ["रोटी", "नान", "पराठा", "चपाती", "roti", "naan", "paratha"],
    rice: ["चावल", "राइस", "पुलाव", "rice", "chawal"],
    price: ["कीमत", "दाम", "रेट", "कितना", "कितने", "कितने का", "kitna", "kitne", "kitne ka", "price", "cost", "rate", "mehnga", "sasta", "paisa", "paise"],
    timing: ["समय", "टाइम", "कब", "कितने बजे", "खुला", "बंद", "कब खुलता", "कब बंद", "time", "timing", "kab", "kitne baje", "band", "khula", "chhuti"],
    location: ["कहाँ", "कहां", "कहा", "पता", "स्थान", "एड्रेस", "दिशा", "रास्ता", "पार्किंग", "kaha", "kahan", "address", "kidhar", "rasta", "location", "jagah"],
    reservation: ["बुक", "बुकिंग", "रिज़र्व", "रिजर्व", "टेबल", "टेबल बुक", "आरक्षण", "table book", "book karo", "table chahiye", "table milega", "booking", "tabel book", "table kaise book", "book krna", "table book krna", "table book karna", "seat chahiye"],
    veg: ["शाकाहारी", "वेज", "बिना मांस", "प्योर वेज", "सिर्फ वेज", "veg", "vegetarian", "shakahari", "pure veg"],
    spicy: ["मसाला", "तीखा", "मिर्च", "हल्का", "कम तीखा", "ज्यादा तीखा", "teekha", "tikha", "mirchi", "masala"],
    delivery: ["डिलीवरी", "डिलिवरी", "घर", "घर पे", "घर पर", "ऑनलाइन", "ऑर्डर", "delivery", "ghar pe", "ghar par", "home delivery", "online order"],
    payment: ["भुगतान", "पेमेंट", "कार्ड", "नकद", "यूपीआई", "गूगल पे", "फोन पे", "पेटीएम", "payment", "card", "upi", "cash", "paise kaise de", "card chalega", "online payment"],
    special: ["स्पेशल", "विशेष", "आज", "बेस्ट", "ट्रेंडिंग", "special", "aaj ka", "best", "trending", "famous"],
    offer: ["ऑफर", "डिस्काउंट", "छूट", "कूपन", "फ्री", "offer", "discount", "free", "scheme"],
    allergy: ["एलर्जी", "अलर्जी", "allergy", "allergic"],
    party: ["पार्टी", "समूह", "केटरिंग", "उत्सव", "इवेंट", "फंक्शन", "party", "group", "catering", "event", "function"],
    birthday: ["जन्मदिन", "बर्थडे", "बिर्थडे", "birthday", "bday", "janamdin"],
    anniversary: ["एनिवर्सरी", "सालगिरह", "शादी की सालगिरह", "anniversary"],
    wifi: ["वाईफाई", "वाइफाइ", "इंटरनेट", "wifi", "internet", "net"],
    takeaway: ["पार्सल", "टेकअवे", "पैक", "parcel", "takeaway", "pack"],
    feedback: ["फीडबैक", "रिव्यू", "शिकायत", "सुझाव", "feedback", "review", "complaint"],
    hygiene: ["सफाई", "साफ", "स्वच्छता", "हाइजीन", "hygiene", "clean", "safe", "safai"],
    parking: ["पार्किंग", "गाड़ी", "बाइक", "कार", "parking", "gaadi", "bike", "car"],
    kids: ["बच्चे", "बच्चा", "बच्चों", "किड्स", "छोटा", "kids", "children", "bachha", "bachche", "baccho"],
    ac: ["एसी", "एयर कंडीशन", "बैठक", "इंडोर", "आउटडोर", "गार्डन", "ac", "seating", "indoor", "outdoor"],
    water: ["पानी", "मिनरल वॉटर", "बिसलेरी", "water", "pani", "paani"],
    staff: ["वेटर", "सर्वर", "सर्विस", "मैनेजर", "शेफ", "waiter", "service", "manager", "staff", "chef"],
    contact: ["फोन", "कॉल", "नंबर", "व्हाट्सएप", "ईमेल", "संपर्क", "phone", "call", "number", "whatsapp", "contact"],
    jain: ["जैन", "बिना प्याज़", "बिना लहसुन", "jain", "no onion", "no garlic"],
    online: ["ऑनलाइन", "ऐप", "स्विगी", "जोमैटो", "online", "swiggy", "zomato", "app"],
    complaint: ["शिकायत", "प्रॉब्लम", "खराब", "बुरा", "complaint", "problem", "kharab", "bura"],
    greeting: ["धन्यवाद", "शुक्रिया", "ठीक", "ओके", "बाय", "अच्छा", "बहुत अच्छा", "thanks", "ok", "bye", "hello", "hi", "namaste", "नमस्ते", "हेलो", "हाय", "हैलो"],
    job: ["नौकरी", "जॉब", "काम", "वैकेंसी", "भर्ती", "job", "naukri", "kaam", "vacancy"],
  },
  mr: {
    menu: ["मेनू", "मेनु", "जेवण", "खाणे", "खाण्याचे", "पदार्थ", "लिस्ट", "काय मिळतं", "काय मिळेल", "menu", "kya milta", "kay milta", "kay milel"],
    dosa: ["डोसा", "मसाला डोसा", "dosa"],
    biryani: ["बिर्याणी", "बिरयानी", "biryani", "biriyani"],
    chicken: ["चिकन", "चिकेन", "मटण", "नॉनवेज", "मांसाहारी", "chicken", "nonveg", "mutton"],
    paneer: ["पनीर", "पनिर", "paneer"],
    thali: ["थाळी", "थालि", "thali", "thaali", "प्लेट"],
    breakfast: ["नाश्ता", "ब्रेकफास्ट", "सकाळचे", "nashta", "breakfast"],
    dessert: ["गोड", "मिठाई", "गुलाब जामुन", "हलवा", "आइसक्रीम", "sweet", "dessert", "meetha"],
    drinks: ["पेय", "ड्रिंक", "लस्सी", "चहा", "कॉफी", "रस", "ताक", "drink", "lassi", "chai", "cha"],
    roti: ["रोटी", "नान", "पराठा", "चपाती", "roti", "naan", "paratha"],
    rice: ["भात", "तांदूळ", "राइस", "पुलाव", "rice", "bhat"],
    price: ["किंमत", "किमत", "रेट", "किती", "किती रुपये", "kiti", "kiti rupaye", "price", "cost", "rate", "mahag", "swasta"],
    timing: ["वेळ", "टाइम", "कधी", "कधी उघडते", "कधी बंद", "time", "timing", "kadhi", "band", "ughade"],
    location: ["कुठे", "पत्ता", "ठिकाण", "दिशा", "पार्किंग", "kuthe", "patta", "thikan", "location", "address", "kidhar"],
    reservation: ["बुक", "बुकिंग", "रिझर्व्ह", "टेबल", "आरक्षण", "table book", "book kara", "table pahije", "booking", "table kase book", "table milel ka"],
    veg: ["शाकाहारी", "वेज", "pure veg", "veg", "vegetarian"],
    spicy: ["मसाला", "तिखट", "मिरची", "सौम्य", "कमी तिखट", "जास्त तिखट", "tikhat", "mirchi", "masala"],
    delivery: ["डिलिव्हरी", "घरपोच", "ऑनलाइन", "ऑर्डर", "delivery", "ghar", "online order"],
    payment: ["पेमेंट", "कार्ड", "रोख", "यूपीआई", "payment", "card", "upi", "cash", "paise kase"],
    special: ["स्पेशल", "विशेष", "आज", "बेस्ट", "special", "aaj", "best", "famous"],
    offer: ["ऑफर", "सूट", "डिस्काउंट", "फ्री", "offer", "discount", "free", "sut"],
    allergy: ["ॲलर्जी", "ऍलर्जी", "allergy", "allergic"],
    party: ["पार्टी", "गट", "केटरिंग", "उत्सव", "इव्हेंट", "फंक्शन", "party", "group", "catering", "event"],
    birthday: ["वाढदिवस", "बर्थडे", "birthday", "bday", "vadhdiws"],
    anniversary: ["ॲनिव्हर्सरी", "लग्नाचा वाढदिवस", "anniversary"],
    wifi: ["वायफाय", "इंटरनेट", "wifi", "internet"],
    takeaway: ["पार्सल", "टेकअवे", "पॅक", "parcel", "takeaway", "pack"],
    feedback: ["फीडबॅक", "रिव्ह्यू", "तक्रार", "सूचना", "feedback", "review"],
    hygiene: ["स्वच्छता", "साफ", "हायजीन", "hygiene", "clean", "swachhata"],
    parking: ["पार्किंग", "गाडी", "बाइक", "कार", "parking", "gaadi", "bike", "car"],
    kids: ["मुलं", "मुलांचा", "मुले", "लहान", "किड्स", "kids", "children", "mule"],
    ac: ["एसी", "बसण्याची", "इनडोअर", "आउटडोअर", "गार्डन", "ac", "seating", "indoor", "outdoor"],
    water: ["पाणी", "मिनरल वॉटर", "बिसलेरी", "water", "pani", "paani"],
    staff: ["वेटर", "सर्व्हर", "सर्व्हिस", "मॅनेजर", "शेफ", "waiter", "service", "manager", "staff"],
    contact: ["फोन", "कॉल", "नंबर", "व्हॉट्सॲप", "ईमेल", "संपर्क", "phone", "call", "number", "whatsapp", "contact"],
    jain: ["जैन", "कांदा नाही", "लसूण नाही", "jain", "no onion", "no garlic"],
    online: ["ऑनलाइन", "ॲप", "स्विगी", "झोमॅटो", "online", "swiggy", "zomato", "app"],
    complaint: ["तक्रार", "प्रॉब्लेम", "वाईट", "complaint", "problem", "vait"],
    greeting: ["धन्यवाद", "आभार", "ठीक", "ओके", "बाय", "छान", "thanks", "ok", "bye", "hello", "hi", "नमस्कार", "हॅलो"],
    job: ["नोकरी", "जॉब", "काम", "व्हेकन्सी", "job", "nokri", "kaam"],
  },
};

// ─── Language Detection ──────────────────────────────────────────────────────
// Detects if user is typing in Hindi/Marathi script (Devanagari) or
// using Hinglish/Marathlish (transliterated text)

/**
 * Attempts to auto-detect language from user input.
 * Checks for Devanagari script first, then checks common Hinglish words.
 * Falls back to the currently selected language.
 */
function detectLanguage(text: string, currentLang: Language): Language {
  // Check for Devanagari script (Hindi/Marathi characters)
  const devanagariRegex = /[\u0900-\u097F]/;
  if (devanagariRegex.test(text)) {
    // If current lang is already Marathi, keep it; otherwise default to Hindi for Devanagari
    return currentLang === "mr" ? "mr" : "hi";
  }
  return currentLang;
}

// ─── Response Matching Logic ─────────────────────────────────────────────────

/**
 * Matches user input against keyword database.
 * Uses lowercase comparison and substring matching for fuzzy tolerance.
 * Handles misspellings by including common variations in keyword lists.
 */
function getResponse(text: string, lang: Language): string {
  const lower = text.toLowerCase().trim();
  const detectedLang = detectLanguage(text, lang);
  const keywords = keywordMap[detectedLang];
  const langResponses = responses[detectedLang];

  // Priority matching: more specific categories first
  const priorityOrder = [
    "birthday", "anniversary", "jain", "dosa", "biryani", "chicken", "paneer",
    "thali", "breakfast", "dessert", "drinks", "roti", "rice",
    "menu", "price", "timing", "location", "reservation", "veg", "spicy",
    "delivery", "payment", "special", "offer", "allergy", "party",
    "wifi", "takeaway", "feedback", "hygiene", "parking", "kids", "ac",
    "water", "staff", "contact", "online", "complaint", "job", "greeting"
  ];

  for (const category of priorityOrder) {
    const words = keywords[category];
    if (words && words.some((w) => lower.includes(w.toLowerCase()))) {
      return langResponses[category] || langResponses.default;
    }
  }
  return langResponses.default;
}

// ─── Language Selector Labels ────────────────────────────────────────────────

const langLabels: { code: Language; label: string }[] = [
  { code: "en", label: "English" },
  { code: "hi", label: "हिन्दी" },
  { code: "mr", label: "मराठी" },
];

// ─── Chatbot Component ──────────────────────────────────────────────────────

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [lang, setLang] = useState<Language>("en");
  const [messages, setMessages] = useState<Message[]>([
    { text: translations.en.welcome, sender: "bot" },
  ]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  /** Switch language and show welcome message in new language */
  const switchLang = (newLang: Language) => {
    setLang(newLang);
    setMessages((prev) => [
      ...prev,
      { text: translations[newLang].welcome, sender: "bot" },
    ]);
  };

  /** Send user message and get bot response with simulated typing delay */
  const sendMessage = () => {
    const text = input.trim();
    if (!text) return;

    const userMsg: Message = { text, sender: "user" };

    // Detect language from input for response
    const detectedLang = detectLanguage(text, lang);
    const botResponse = getResponse(text, detectedLang);
    const botMsg: Message = { text: botResponse, sender: "bot" };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    // Simulate typing delay (500ms)
    setTimeout(() => {
      setMessages((prev) => [...prev, botMsg]);
    }, 500);
  };

  const handleKeyPress = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") sendMessage();
  };

  return (
    <div className="fixed bottom-8 right-8 z-50">
      {/* Chat Window */}
      {isOpen && (
        <div className="absolute bottom-20 right-0 w-[380px] max-w-[calc(100vw-40px)] h-[550px] bg-card rounded-lg shadow-card-hover border border-border flex flex-col overflow-hidden animate-slide-in-right">
          {/* Header */}
          <div className="bg-primary p-5 flex justify-between items-center">
            <div>
              <h3 className="font-bold text-primary-foreground text-lg">
                {translations[lang].title}
              </h3>
              <p className="text-primary-foreground/80 text-xs">
                {translations[lang].subtitle}
              </p>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
              aria-label="Close chat"
            >
              <X size={20} />
            </button>
          </div>

          {/* Language Selector */}
          <div className="grid grid-cols-3 gap-2 p-3 bg-card border-b border-border">
            {langLabels.map((l) => (
              <button
                key={l.code}
                onClick={() => switchLang(l.code)}
                className={`py-2 px-3 rounded-md text-xs font-semibold transition-all border ${
                  lang === l.code
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-card text-foreground border-border hover:bg-primary hover:text-primary-foreground hover:border-primary"
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 bg-surface space-y-3">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`max-w-[85%] px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                  msg.sender === "bot"
                    ? "bg-card text-foreground rounded-2xl rounded-bl-sm shadow-card"
                    : "bg-primary text-primary-foreground rounded-2xl rounded-br-sm ml-auto"
                }`}
              >
                {msg.text}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-3 border-t border-border flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder={translations[lang].placeholder}
              className="flex-1 px-4 py-2.5 rounded-md border border-border bg-card text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
            <button
              onClick={sendMessage}
              className="bg-primary text-primary-foreground p-2.5 rounded-md hover:opacity-90 transition-colors"
              aria-label="Send"
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      )}

      {/* Floating Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 bg-primary text-primary-foreground rounded-[20px] flex items-center justify-center shadow-card-hover hover:scale-105 transition-all"
        aria-label="Open chat"
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
      </button>
    </div>
  );
};

export default Chatbot;
