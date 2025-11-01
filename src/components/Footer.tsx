import { useLanguage } from '../contexts/LanguageContext';
import { shopInfo } from '../data/shopInfo';

export default function Footer() {
  const { language, t } = useLanguage();

  return (
    <footer className="bg-gray-900 text-white py-8 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">{language === 'hi' ? shopInfo.nameHi : shopInfo.name}</h3>
            <p className="text-gray-400 mb-2">{language === 'hi' ? shopInfo.addressHi : shopInfo.address}</p>
            <a
              href={shopInfo.mapLink}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:text-blue-300 flex items-center gap-2"
            >
              <span>📍</span>
              <span>{t('View on Map', 'मैप पर देखें')}</span>
            </a>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">{t('Contact Us', 'संपर्क करें')}</h3>
            <div className="space-y-2 text-gray-400">
              {shopInfo.phones.map((phone, idx) => (
                <p key={idx}>
                  <a href={`tel:${phone}`} className="hover:text-white">📞 {phone}</a>
                </p>
              ))}
              <p>
                <a
                  href={`https://wa.me/91${shopInfo.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white flex items-center gap-2"
                >
                  <span>💬</span>
                  <span>WhatsApp: {shopInfo.whatsapp}</span>
                </a>
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">{t('Opening Hours', 'खुलने का समय')}</h3>
            <p className="text-gray-400">{language === 'hi' ? shopInfo.daysOpenHi : shopInfo.daysOpen}</p>
            <p className="text-gray-400">{language === 'hi' ? shopInfo.timingsHi : shopInfo.timings}</p>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-6 text-center text-gray-400">
          <p>&copy; 2025 {shopInfo.name}. {t('All rights reserved.', 'सर्वाधिकार सुरक्षित।')}</p>
        </div>
      </div>
    </footer>
  );
}
