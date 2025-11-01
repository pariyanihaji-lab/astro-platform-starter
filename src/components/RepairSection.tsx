import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

export const RepairSection: React.FC = () => {
  const { t } = useLanguage();

  const services = [
    { icon: '📱', key: 'screenRepair' },
    { icon: '🔋', key: 'batteryReplacement' },
    { icon: '⚙️', key: 'softwareIssues' },
    { icon: '💧', key: 'waterDamage' }
  ];

  return (
    <section id="repair" className="py-12 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-4">{t('repairTitle')}</h2>
        <p className="text-center text-gray-600 mb-8 max-w-2xl mx-auto">{t('repairDesc')}</p>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          {services.map((service) => (
            <div
              key={service.key}
              className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-lg text-center hover:shadow-lg transition-shadow"
            >
              <div className="text-5xl mb-3">{service.icon}</div>
              <h3 className="font-semibold">{t(service.key)}</h3>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <a
            href="tel:8827542839"
            className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
          >
            {t('callUs')} - 8827542839
          </a>
        </div>
      </div>
    </section>
  );
};
