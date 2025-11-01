import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'en' | 'hi';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  en: {
    // Navigation
    home: 'Home',
    mobiles: 'Mobiles',
    cases: 'Cases',
    repair: 'Repair',
    contact: 'Contact',
    login: 'Login',
    logout: 'Logout',
    admin: 'Admin Panel',
    
    // Shop Info
    shopName: 'Bilal Traders',
    shopAddress: 'Tukaithad, Pincode: 450332',
    
    // Products
    under25k: 'Mobiles Under ₹25,000',
    mobileCases: 'Mobile Cases',
    price: 'Price',
    buyNow: 'Buy Now',
    addToCart: 'Add to Cart',
    
    // Repair Services
    repairTitle: 'Mobile Repairing Services',
    repairDesc: 'We provide professional mobile repair services for all brands',
    screenRepair: 'Screen Replacement',
    batteryReplacement: 'Battery Replacement',
    softwareIssues: 'Software Issues',
    waterDamage: 'Water Damage Repair',
    
    // Auth
    loginWithOTP: 'Login with OTP',
    enterMobile: 'Enter Mobile Number',
    sendOTP: 'Send OTP',
    enterOTP: 'Enter OTP',
    verify: 'Verify',
    resendOTP: 'Resend OTP',
    
    // Admin
    editProduct: 'Edit Product',
    addProduct: 'Add Product',
    deleteProduct: 'Delete Product',
    productName: 'Product Name',
    productPrice: 'Product Price',
    productImage: 'Product Image URL',
    save: 'Save',
    cancel: 'Cancel',
    
    // Contact
    callUs: 'Call Us',
    whatsapp: 'WhatsApp',
    visitUs: 'Visit Us',
  },
  hi: {
    // Navigation
    home: 'होम',
    mobiles: 'मोबाइल',
    cases: 'केस',
    repair: 'रिपेयर',
    contact: 'संपर्क',
    login: 'लॉगिन',
    logout: 'लॉगआउट',
    admin: 'एडमिन पैनल',
    
    // Shop Info
    shopName: 'बिलाल ट्रेडर्स',
    shopAddress: 'तुकईथड, पिनकोड: 450332',
    
    // Products
    under25k: '₹25,000 के अंदर मोबाइल',
    mobileCases: 'मोबाइल केस',
    price: 'कीमत',
    buyNow: 'अभी खरीदें',
    addToCart: 'कार्ट में डालें',
    
    // Repair Services
    repairTitle: 'मोबाइल रिपेयरिंग सेवाएं',
    repairDesc: 'हम सभी ब्रांड के लिए प्रोफेशनल मोबाइल रिपेयर सेवाएं प्रदान करते हैं',
    screenRepair: 'स्क्रीन बदलना',
    batteryReplacement: 'बैटरी बदलना',
    softwareIssues: 'सॉफ्टवेयर समस्याएं',
    waterDamage: 'पानी से खराब मोबाइल की मरम्मत',
    
    // Auth
    loginWithOTP: 'OTP से लॉगिन करें',
    enterMobile: 'मोबाइल नंबर डालें',
    sendOTP: 'OTP भेजें',
    enterOTP: 'OTP डालें',
    verify: 'वेरीफाई करें',
    resendOTP: 'OTP फिर से भेजें',
    
    // Admin
    editProduct: 'प्रोडक्ट एडिट करें',
    addProduct: 'प्रोडक्ट जोड़ें',
    deleteProduct: 'प्रोडक्ट डिलीट करें',
    productName: 'प्रोडक्ट का नाम',
    productPrice: 'प्रोडक्ट की कीमत',
    productImage: 'प्रोडक्ट इमेज URL',
    save: 'सेव करें',
    cancel: 'कैंसल करें',
    
    // Contact
    callUs: 'हमें कॉल करें',
    whatsapp: 'व्हाट्सएप',
    visitUs: 'हमसे मिलें',
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('hi');

  useEffect(() => {
    const saved = localStorage.getItem('language') as Language;
    if (saved && (saved === 'en' || saved === 'hi')) {
      setLanguage(saved);
    }
  }, []);

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem('language', lang);
  };

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations['en']] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
};
