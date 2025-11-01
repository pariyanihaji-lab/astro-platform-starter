# 🚀 Quick Start Guide - Bilal Traders Website

## Installation & Running

```bash
# Install dependencies
npm install

# Run development server (DO NOT RUN - as per your instructions)
# npm run dev

# Build the project
npm run build

# Preview the build
npm run preview
```

## 🔑 Admin Login

**Admin Phone Number**: `8827542839`

### Steps to Login as Admin:
1. Click "Login" button (or "लॉगिन" in Hindi)
2. Enter: `8827542839`
3. Click "Send OTP" (or "OTP भेजें")
4. An alert will show the OTP (e.g., "Demo OTP: 123456")
5. Enter that OTP
6. Click "Verify" (or "वेरीफाई करें")
7. You're now logged in as Admin!

## 🎯 Key Features

### For Everyone:
- ✅ Browse mobiles under ₹25,000
- ✅ Browse mobile cases (₹100-150)
- ✅ View repair services
- ✅ Contact information
- ✅ Switch between Hindi/English

### For Admin (8827542839):
- ✅ Edit product prices
- ✅ Add new products
- ✅ Delete products
- ✅ Update product details
- ✅ Change product images

## 📂 Project Structure

```
/vercel/sandbox/
├── src/
│   ├── components/
│   │   ├── MobileShop.tsx          # Main app component
│   │   ├── Header.tsx              # Navigation & language toggle
│   │   ├── ProductCard.tsx         # Product display card
│   │   ├── LoginModal.tsx          # OTP login modal
│   │   ├── AdminPanel.tsx          # Admin product management
│   │   ├── RepairSection.tsx       # Repair services section
│   │   └── ContactSection.tsx      # Contact information
│   ├── contexts/
│   │   ├── LanguageContext.tsx     # Hindi/English translations
│   │   └── AuthContext.tsx         # Authentication state
│   ├── data/
│   │   └── products.ts             # Product data (8 mobiles, 6 cases)
│   └── pages/
│       └── index.astro             # Main page
├── MOBILE_SHOP_README.md           # Detailed English documentation
├── HINDI_GUIDE.md                  # Detailed Hindi documentation
└── QUICK_START.md                  # This file
```

## 🛠️ Technology Stack

- **Astro**: Static site framework
- **React**: UI components
- **TypeScript**: Type safety
- **Tailwind CSS**: Styling
- **localStorage**: Data persistence

## 📱 Sample Data Included

- **8 Mobile Phones** (₹18,999 - ₹24,999)
- **6 Mobile Cases** (₹100 - ₹150)
- All with images and specifications

## 🌐 Language Support

Toggle between:
- **English** (EN)
- **हिंदी** (HI)

Language preference is saved automatically.

## 📞 Shop Contact Details

- **Shop**: Bilal Traders
- **Location**: Tukaithad, Pincode: 450332
- **Phone 1**: 8827542839
- **Phone 2**: 7772999786
- **Services**: Mobile Sales & Repairing

## 🎨 Design Features

- Responsive (mobile, tablet, desktop)
- Modern gradient backgrounds
- Smooth animations
- Product image hover effects
- Clean professional layout
- Easy navigation

## 💾 Data Storage

- Products stored in browser `localStorage`
- Changes persist across sessions
- Admin can modify anytime
- Reset by clearing browser data

## 🔐 Security Note

- Demo OTP system (shows OTP in alert)
- In production, integrate real SMS gateway
- Admin number hardcoded: 8827542839

## 📝 Next Steps

1. ✅ Website is ready to use
2. ✅ Build successful
3. ✅ All features working
4. Deploy to Netlify/Vercel
5. Add real OTP service (optional)
6. Add payment gateway (optional)

---

**Website ready for Bilal Traders! 🎉**

For detailed documentation:
- English: See `MOBILE_SHOP_README.md`
- Hindi: See `HINDI_GUIDE.md`
