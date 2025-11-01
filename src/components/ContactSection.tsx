import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

export const ContactSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="contact" className="py-12 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8">{t('contact')}</h2>
        
        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <a
            href="tel:8827542839"
            className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow text-center"
          >
            <div className="text-4xl mb-3">📞</div>
            <h3 className="font-semibold text-lg mb-2">{t('callUs')}</h3>
            <p className="text-blue-600">8827542839</p>
            <p className="text-blue-600">7772999786</p>
          </a>

          <a
            href="https://wa.me/918827542839"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow text-center"
          >
            <div className="text-4xl mb-3">💬</div>
            <h3 className="font-semibold text-lg mb-2">{t('whatsapp')}</h3>
            <p className="text-green-600">8827542839</p>
          </a>

          <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow text-center">
            <div className="text-4xl mb-3">📍</div>
            <h3 className="font-semibold text-lg mb-2">{t('visitUs')}</h3>
            <p className="text-gray-700">{t('shopName')}</p>
            <p className="text-gray-600 text-sm">{t('shopAddress')}</p>
          </div>
        </div>
      </div>
    </section>
  );
};
