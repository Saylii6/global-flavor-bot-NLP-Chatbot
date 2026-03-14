# Snehal Food's - Restaurant Website with Multilingual Chatbot



## Overview

A modern restaurant website for **Snehal Food's** featuring an AI-powered multilingual chatbot that handles customer queries in **English**, **Hindi (हिन्दी)**, and **Marathi (मराठी)**.

The chatbot is designed for real-world Indian restaurant customers from Nagpur/Pune region, handling:
- WhatsApp-style casual typing
- Misspellings and typos
- Hinglish/Marathlish (transliterated text)
- Questions from users who may not be fully literate

All prices are in **₹ (Indian Rupees)** appropriate for Nagpur/Pune city pricing.

---

## Technologies Used

- **Vite** - Build tool
- **TypeScript** - Type safety
- **React** - UI framework
- **shadcn-ui** - Component library
- **Tailwind CSS** - Styling

---

## Chatbot Features

### Languages Supported
| Language | Script | Transliteration |
|----------|--------|-----------------|
| English  | Latin  | ✅ Supported    |
| Hindi    | Devanagari + Hinglish | ✅ Supported |
| Marathi  | Devanagari + Marathlish | ✅ Supported |

### Auto-Detection
- Devanagari script (Hindi/Marathi) is auto-detected
- Transliterated text (e.g., "table book karo") works in all languages

### Fuzzy Matching
The chatbot handles common misspellings:
- "manu" → menu
- "delivary" → delivery
- "tabel" → table
- "chiken" → chicken
- "biriyani" → biryani
- "parkng" → parking
- And many more...

---

## 📋 Complete Chatbot Q&A Reference

### 1. 🍽️ Menu & Food Items

**Sample Questions (English):**
- "Show me the menu"
- "What food do you have?"
- "What items are available?"
- "Menu dikhao"

**Sample Questions (Hindi):**
- "मेनू दिखाओ"
- "क्या मिलता है?"
- "खाने में क्या है?"

**Sample Questions (Marathi):**
- "मेनू दाखवा"
- "काय मिळतं?"
- "जेवणात काय आहे?"

**Bot Response:** Full menu with prices in ₹ (Masala Dosa ₹120, Butter Chicken ₹280, etc.)

---

### 2. 🥘 Specific Dish: Dosa

**Questions:** "dosa", "masala dosa", "डोसा", "dose"

**Response:** Dosa varieties with prices (Plain ₹80, Masala ₹120, Cheese ₹140, Mysore ₹150)

---

### 3. 🍚 Specific Dish: Biryani

**Questions:** "biryani", "biriyani", "briyani", "बिरयानी", "बिर्याणी"

**Response:** Biryani varieties (Veg ₹200, Chicken ₹300, Mutton ₹350, Egg ₹220)

---

### 4. 🍗 Chicken / Non-Veg

**Questions:** "chicken", "chiken", "non veg", "nonveg", "चिकन", "मटन"

**Response:** All chicken dishes with prices

---

### 5. 🧀 Paneer

**Questions:** "paneer", "paner", "पनीर"

**Response:** Paneer varieties (Tikka Masala ₹240, Shahi ₹220, Butter Masala ₹230, etc.)

---

### 6. 🍱 Thali

**Questions:** "thali", "thaali", "थाली", "full meal", "combo"

**Response:** Veg Thali ₹180, Non-Veg ₹250, Special ₹320 with details

---

### 7. 🌅 Breakfast Menu

**Questions:** "breakfast", "nashta", "morning food", "नाश्ता", "सुबह का खाना"

**Response:** Full breakfast menu (Poha ₹60, Idli ₹80, Dosa ₹120, Misal Pav ₹100, etc.)

---

### 8. 🍮 Desserts

**Questions:** "dessert", "sweet", "meetha", "मिठाई", "गोड"

**Response:** Dessert menu (Gulab Jamun ₹60, Rasmalai ₹80, Kulfi ₹60, etc.)

---

### 9. 🥤 Drinks / Beverages

**Questions:** "drinks", "lassi", "chai", "coffee", "juice", "पीने को", "चहा"

**Response:** Full beverage list (Chai ₹20, Lassi ₹50, Coffee ₹80, etc.)

---

### 10. 🫓 Roti / Breads

**Questions:** "roti", "naan", "paratha", "रोटी", "नान"

**Response:** Bread varieties (Roti ₹15, Naan ₹40, Garlic Naan ₹60, etc.)

---

### 11. 🍚 Rice Items

**Questions:** "rice", "chawal", "pulao", "भात", "तांदूळ"

**Response:** Rice dishes (Steamed ₹80, Jeera ₹100, Biryani from ₹200)

---

### 12. 💰 Prices / Cost

**Questions:** "kitna hai?", "price kya hai?", "कीमत", "किंमत", "how much", "rate"

**Response:** Price ranges starting from ₹20 (chai) to ₹350 (mutton biryani)

---

### 13. ⏰ Timings

**Questions:**
- "kab khulta hai?" / "what time open?"
- "timing kya hai?" / "कब खुलता है?"
- "sunday open hai?" / "रविवार को खुला है?"
- "kitne baje band hota?" / "कधी बंद होतं?"

**Response:** 8 AM - 11 PM daily, Breakfast 8-11 AM, Lunch 12-3:30 PM, Dinner 7-11 PM

---

### 14. 📍 Location / Address

**Questions:**
- "kaha hai?" / "where is the restaurant?"
- "address kya hai?" / "पता क्या है?"
- "kaise pahunche?" / "कसे पोहोचायचे?"
- "Google Maps pe milega?"

**Response:** Main Street, Downtown (near Nagpur/Pune) with directions

---

### 15. 📞 Table Booking / Reservation

**Questions:**
- "table book karna hai" / "table book krna"
- "table kaise book karu?" / "टेबल बुक करना है"
- "seat milegi?" / "table milega?"
- "booking kaise hoti?" / "table chahiye"
- "table kasab karushaku" (misspelling handled)
- "table kase book karayche?" (Marathi)

**Response:** Call/WhatsApp +91 98765 43210, walk-in available, no booking charges

---

### 16. 🥬 Vegetarian Options

**Questions:** "veg khana", "शाकाहारी", "pure veg milega?", "only veg"

**Response:** Full veg menu with separate kitchen area info

---

### 17. 🌶️ Spice Level

**Questions:** "kam teekha", "zyada masala", "mild chahiye", "कम तीखा", "तिखट नको"

**Response:** 4 spice levels available (Mild, Medium, Spicy, Extra Spicy) + Jain food

---

### 18. 🛵 Home Delivery

**Questions:**
- "delivery hoti hai?" / "ghar pe milega?"
- "online order kaise karu?" / "Swiggy pe hai?"
- "डिलीवरी होती है?"
- "kitna time lagta delivery mein?"

**Response:** 10 km radius, 30-45 min, ₹200 minimum, free delivery above ₹500

---

### 19. 💳 Payment Options

**Questions:**
- "card chalega?" / "UPI se de sakta hu?"
- "cash chalega?" / "online payment hota?"
- "Google Pay chalega?" / "PhonePe se?"
- "कार्ड चालेगा?"

**Response:** Cash, UPI (GPay, PhonePe, Paytm), Cards, Sodexo accepted

---

### 20. 🌟 Today's Special / Recommendations

**Questions:** "aaj ka special", "best dish", "क्या खाऊं?", "recommend karo"

**Response:** Chef's Special Thali, trending items, must-try dishes

---

### 21. 🎁 Offers & Discounts

**Questions:**
- "koi offer hai?" / "discount milega?"
- "coupon hai?" / "kuch free?"
- "student discount?" / "ऑफर"

**Response:** 10% off on ₹500+, free dessert on ₹800+, student 15% off, weekend family pack ₹999

---

### 22. ⚠️ Allergy Information

**Questions:** "allergy hai mujhe", "gluten free?", "nut allergy", "एलर्जी"

**Response:** Allergens labeled, customization available, separate cooking area

---

### 23. 🎉 Party / Event Booking

**Questions:**
- "party book karna hai" / "group booking"
- "catering karte ho?" / "पार्टी"
- "kitne log aa sakte?" / "private dining?"

**Response:** Up to 150 guests, packages from ₹400/person, outdoor catering available

---

### 24. 🎂 Birthday Celebration

**Questions:** "birthday celebrate", "bday", "जन्मदिन", "वाढदिवस"

**Response:** Free cake with 10+ guests, decoration ₹500, DJ available, photography ₹1000

---

### 25. 💝 Anniversary

**Questions:** "anniversary dinner", "सालगिरह", "लग्नाचा वाढदिवस"

**Response:** Couple dinner package ₹1500 with candle light setup

---

### 26. 📶 WiFi

**Questions:** "wifi hai?", "internet milega?", "वाईफाई"

**Response:** Free WiFi for dine-in guests, ask waiter for password

---

### 27. 📦 Takeaway / Parcel

**Questions:** "parcel chahiye", "pack kar do", "takeaway", "पार्सल"

**Response:** All items available, 5% off on ₹300+ takeaway, ready in 15-20 min

---

### 28. 📝 Feedback / Review

**Questions:** "feedback dena hai", "review kaise du?", "complaint", "फीडबैक"

**Response:** Google Review, WhatsApp, email options

---

### 29. 🧹 Hygiene & Safety

**Questions:** "saaf hai?", "hygiene kaisa?", "FSSAI?", "clean hai?"

**Response:** FSSAI certified, daily sanitization, RO water, fresh ingredients

---

### 30. 🅿️ Parking

**Questions:** "parking hai?", "gaadi kahan lagau?", "bike parking?", "पार्किंग"

**Response:** Free 2-wheeler & 4-wheeler parking, CCTV monitored, valet on weekends

---

### 31. 👶 Kids Menu

**Questions:** "bachcho ke liye?", "kids menu?", "बच्चों का खाना", "मुलांसाठी"

**Response:** Kids Meal ₹120, French Fries ₹80, high chairs available, play area

---

### 32. ❄️ AC / Seating

**Questions:** "AC hai?", "outdoor seating?", "garden?", "एसी"

**Response:** AC indoor (2 floors), outdoor garden, private room, 150 total seats

---

### 33. 💧 Water

**Questions:** "pani milega?", "mineral water?", "पानी"

**Response:** Free RO water, Bisleri available (500ml ₹20, 1L ₹30)

---

### 34. 👨‍🍳 Staff / Service

**Questions:** "waiter ko bulao", "slow service", "manager se baat karo"

**Response:** Trained staff, 15-20 min service, Hindi/Marathi/English speaking

---

### 35. 📞 Contact Information

**Questions:** "phone number?", "WhatsApp?", "contact kaise?", "फोन नंबर"

**Response:** Phone/WhatsApp: +91 98765 43210, Email: info@snehalfoods.com

---

### 36. 🟢 Jain Food

**Questions:** "jain khana milega?", "no onion garlic", "bina pyaz", "जैन"

**Response:** Jain food with separate vessels, multiple options available

---

### 37. 📱 Online Ordering

**Questions:** "Swiggy pe order?", "Zomato?", "online order kaise?"

**Response:** Available on Swiggy, Zomato + direct ordering via call/WhatsApp

---

### 38. 😔 Complaints

**Questions:** "complaint hai", "kharab khana", "problem hai", "शिकायत"

**Response:** Contact manager, 24-hour resolution promise

---

### 39. 👋 Greetings / Thanks

**Questions:** "hello", "hi", "thanks", "bye", "namaste", "धन्यवाद"

**Response:** Warm greeting/thank you message

---

### 40. 💼 Jobs / Careers

**Questions:** "job chahiye", "vacancy hai?", "hiring?", "नौकरी"

**Response:** Current openings (Chef, Waiter, Delivery Boy, Kitchen Helper)

---

## Common Misspelling Examples Handled

| User Types | Chatbot Understands |
|-----------|-------------------|
| manu, menue | menu |
| delivary, deliveri | delivery |
| tabel, table book krna | table booking |
| chiken, chickan | chicken |
| biriyani, briyani | biryani |
| parkng | parking |
| offr, discont | offers/discount |
| paymnt | payment |
| brekfast | breakfast |
| thanku, thnks, thx | thanks/greeting |
| alergy, alergi | allergy |
| revew | review |
| bithday | birthday |
| anniversry | anniversary |
| locaton, loction | location |
| adress | address |

---

## How to Run

```sh
# Install dependencies
npm i

# Start development server
npm run dev
```

---

## Project Structure

```
src/
├── components/
│   ├── Chatbot.tsx          # Multilingual chatbot (main logic)
│   ├── Header.tsx           # Navigation header
│   ├── HeroSection.tsx      # Hero banner
│   ├── AboutSection.tsx     # About the restaurant
│   ├── MenuSection.tsx      # Food menu display
│   ├── TestimonialsSection.tsx # Customer reviews
│   ├── ContactSection.tsx   # Contact form & info
│   ├── Footer.tsx           # Footer
│   └── ui/                  # shadcn UI components
├── pages/
│   └── Index.tsx            # Main page
├── assets/                  # Images
└── index.css                # Global styles & design tokens
```

---

## Customization

- **Add more Q&A**: Edit the `responses` and `keywordMap` objects in `src/components/Chatbot.tsx`
- **Change prices**: Update price values in the `responses` object
- **Add languages**: Add new language code to the `Language` type and add entries to all objects
- **Change restaurant info**: Update phone numbers, addresses, etc. in response strings

---

## License

Private project for Snehal Food's restaurant.
