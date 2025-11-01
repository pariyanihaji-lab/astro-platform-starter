import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import { LoginModal } from './LoginModal';

export const Header: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();
  const { isAuthenticated, isAdmin, logout, user } = useAuth();
  const [showLoginModal, setShowLoginModal] = useState(false);

  return (
    <>
      <header className="bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-lg sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold">{t('shopName')}</h1>
              <p className="text-sm text-blue-100">{t('shopAddress')}</p>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
                className="px-4 py-2 bg-white text-blue-600 rounded-lg hover:bg-blue-50 transition-colors font-medium"
              >
                {language === 'en' ? 'हिंदी' : 'English'}
              </button>
              {isAuthenticated ? (
                <div className="flex items-center gap-2">
                  <span className="text-sm hidden md:inline">📱 {user?.phone}</span>
                  <button
                    onClick={logout}
                    className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                  >
                    {t('logout')}
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setShowLoginModal(true)}
                  className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
                >
                  {t('login')}
                </button>
              )}
            </div>
          </div>
          
          <nav className="flex flex-wrap gap-4">
            <a href="#mobiles" className="hover:text-blue-200 transition-colors">{t('mobiles')}</a>
            <a href="#cases" className="hover:text-blue-200 transition-colors">{t('cases')}</a>
            <a href="#repair" className="hover:text-blue-200 transition-colors">{t('repair')}</a>
            <a href="#contact" className="hover:text-blue-200 transition-colors">{t('contact')}</a>
            {isAdmin && (
              <a href="#admin" className="bg-yellow-500 px-3 py-1 rounded hover:bg-yellow-600 transition-colors">
                {t('admin')}
              </a>
            )}
          </nav>
        </div>
      </header>
      
      <LoginModal isOpen={showLoginModal} onClose={() => setShowLoginModal(false)} />
    </>
  );
};
