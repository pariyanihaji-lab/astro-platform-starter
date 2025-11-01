# Bilal Traders - Mobile Shop Website

## 🎉 Website Features

### ✅ Complete Features Implemented:

1. **📱 Mobile Listings**
   - 10 mobiles under ₹25,000 with images
   - Detailed specifications (RAM, Storage, Camera, Battery, Display)
   - Price with discount badges
   - Color variants display
   - Stock status
   - WhatsApp integration for inquiries

2. **📦 Mobile Cases**
   - 6 different case types (₹100-150)
   - Material information
   - Compatibility details
   - Color options
   - Direct WhatsApp ordering

3. **🔧 Repair Services**
   - 6 repair services with pricing
   - Screen replacement
   - Battery replacement
   - Charging port repair
   - Camera repair
   - Water damage repair
   - Software issues
   - WhatsApp booking

4. **🌐 Multi-Language Support**
   - Hindi (Default)
   - English
   - Toggle button in navbar
   - All content translated

5. **🔐 OTP-Based Login**
   - Mobile number authentication
   - 4-digit OTP verification
   - Simulated OTP (displayed in alert for demo)
   - Session persistence with localStorage

6. **👨‍💼 Admin Panel** (Only for 8827542839)
   - Edit mobile prices
   - Edit case prices
   - Toggle stock status
   - Real-time updates
   - Changes saved to localStorage

7. **📍 Shop Information**
   - Name: Bilal Traders (बिलाल ट्रेडर्स)
   - Address: Tukaithad (तुकैथड)
   - Phone: 8827542839, 7772999786
   - Google Maps integration
   - WhatsApp contact

8. **🎨 Modern UI/UX**
   - Responsive design (mobile, tablet, desktop)
   - Gradient backgrounds
   - Smooth transitions
   - Card-based layouts
   - Professional color scheme

## 🚀 How to Run

### Development Mode:
```bash
npm install
npm run dev
```

### Production Build:
```bash
npm run build
npm run preview
```

## 📱 Pages

1. **Home (/)** - Hero section, featured mobiles, services overview
2. **Mobiles (/mobiles)** - All mobiles with filters (brand, price range)
3. **Cases (/cases)** - All mobile cases
4. **Repair (/repair)** - Repair services details
5. **Contact (/contact)** - Shop information, map, contact details
6. **Login (/login)** - OTP-based authentication
7. **Admin (/admin)** - Admin panel (requires login with 8827542839)

## 🔑 Admin Access

To access the admin panel:
1. Go to `/login`
2. Enter mobile number: **8827542839**
3. Click "Send OTP"
4. An alert will show the OTP (4-digit code)
5. Enter the OTP and login
6. You'll see "Admin" button in navbar
7. Click to access admin panel

## 💾 Data Storage

- Products data stored in `src/data/` folder
- User authentication state in localStorage
- Product price changes saved to localStorage
- Language preference saved to localStorage

## 🎯 Key Features for Admin (8827542839)

When logged in with admin number:
- ✅ Edit prices for all mobiles
- ✅ Edit prices for all cases
- ✅ Toggle stock status (In Stock / Out of Stock)
- ✅ Changes persist across sessions
- ✅ Admin badge in navbar

## 📞 Contact Integration

- **WhatsApp**: Direct links to WhatsApp for product inquiries
- **Phone Calls**: Click-to-call functionality
- **Google Maps**: Direct link to shop location
- **Multiple Contact Numbers**: 8827542839, 7772999786

## 🌍 Language Support

Toggle between:
- **Hindi (हिंदी)** - Default language
- **English** - Secondary language

All UI elements, product descriptions, and navigation are translated.

## 🎨 Design Highlights

- Modern gradient backgrounds
- Card-based product displays
- Responsive navigation with mobile menu
- Professional color scheme (Blue, Green, Purple)
- Smooth hover effects and transitions
- Mobile-first responsive design

## 📦 Technology Stack

- **Framework**: Astro 5
- **UI Library**: React 19
- **Styling**: Tailwind CSS 4
- **Deployment**: Netlify
- **Language**: TypeScript

## 🔄 Future Enhancements (Optional)

- Real SMS OTP integration
- Payment gateway integration
- Order management system
- Customer reviews and ratings
- Product search functionality
- Shopping cart
- Email notifications

## 📝 Notes

- OTP is simulated for demo purposes (shown in alert)
- In production, integrate with SMS gateway (Twilio, MSG91, etc.)
- Product images use Unsplash placeholders
- Replace with actual product images
- Google Maps iframe uses placeholder - update with actual location coordinates

---

**Developed for Bilal Traders, Tukaithad**
**Contact: 8827542839, 7772999786**
