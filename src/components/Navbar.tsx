import { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import { shopInfo } from '../data/shopInfo';

export default function Navbar() {
  const { language, setLanguage, t } = useLanguage();
  const { user, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <a href="/" className="flex items-center space-x-2">
              <span className="text-2xl">📱</span>
              <div>
                <h1 className="text-xl font-bold">{language === 'hi' ? shopInfo.nameHi : shopInfo.name}</h1>
                <p className="text-xs opacity-90">{language === 'hi' ? shopInfo.addressHi : shopInfo.address}</p>
              </div>
            </a>
          </div>

          <div className="hidden md:flex items-center space-x-6">
            <a href="/" className="hover:text-blue-200 transition">{t('Home', 'होम')}</a>
            <a href="/mobiles" className="hover:text-blue-200 transition">{t('Mobiles', 'मोबाइल')}</a>
            <a href="/cases" className="hover:text-blue-200 transition">{t('Cases', 'केस')}</a>
            <a href="/repair" className="hover:text-blue-200 transition">{t('Repair', 'रिपेयर')}</a>
            <a href="/contact" className="hover:text-blue-200 transition">{t('Contact', 'संपर्क')}</a>
            
            {user?.isAdmin && (
              <a href="/admin" className="bg-yellow-500 text-black px-3 py-1 rounded-lg hover:bg-yellow-400 transition font-semibold">
                {t('Admin', 'एडमिन')}
              </a>
            )}
            
            {user ? (
              <button
                onClick={logout}
                className="bg-red-500 px-4 py-2 rounded-lg hover:bg-red-600 transition"
              >
                {t('Logout', 'लॉगआउट')}
              </button>
            ) : (
              <a href="/login" className="bg-green-500 px-4 py-2 rounded-lg hover:bg-green-600 transition">
                {t('Login', 'लॉगिन')}
              </a>
            )}

            <button
              onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
              className="bg-white text-blue-600 px-3 py-1 rounded-lg hover:bg-blue-50 transition font-semibold"
            >
              {language === 'en' ? 'हिं' : 'EN'}
            </button>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-blue-700 px-4 py-4 space-y-3">
          <a href="/" className="block hover:text-blue-200">{t('Home', 'होम')}</a>
          <a href="/mobiles" className="block hover:text-blue-200">{t('Mobiles', 'मोबाइल')}</a>
          <a href="/cases" className="block hover:text-blue-200">{t('Cases', 'केस')}</a>
          <a href="/repair" className="block hover:text-blue-200">{t('Repair', 'रिपेयर')}</a>
          <a href="/contact" className="block hover:text-blue-200">{t('Contact', 'संपर्क')}</a>
          
          {user?.isAdmin && (
            <a href="/admin" className="block bg-yellow-500 text-black px-3 py-2 rounded-lg text-center">
              {t('Admin', 'एडमिन')}
            </a>
          )}
          
          {user ? (
            <button onClick={logout} className="w-full bg-red-500 px-4 py-2 rounded-lg">
              {t('Logout', 'लॉगआउट')}
            </button>
          ) : (
            <a href="/login" className="block bg-green-500 px-4 py-2 rounded-lg text-center">
              {t('Login', 'लॉगिन')}
            </a>
          )}

          <button
            onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
            className="w-full bg-white text-blue-600 px-3 py-2 rounded-lg font-semibold"
          >
            {language === 'en' ? 'हिंदी' : 'English'}
          </button>
        </div>
      )}
    </nav>
  );
}
