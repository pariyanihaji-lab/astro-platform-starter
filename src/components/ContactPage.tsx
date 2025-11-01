import { useLanguage } from '../contexts/LanguageContext';
import { shopInfo } from '../data/shopInfo';
import Navbar from './Navbar';
import Footer from './Footer';
import AppWrapper from './AppWrapper';

function ContactPageContent() {
  const { language, t } = useLanguage();

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">
          {t('Contact Us', 'संपर्क करें')}
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Contact Information */}
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              {t('Get in Touch', 'संपर्क में रहें')}
            </h2>

            <div className="space-y-6">
              <div>
                <h3 className="font-semibold text-gray-700 mb-2 flex items-center gap-2">
                  <span className="text-2xl">🏪</span>
                  {t('Shop Name', 'दुकान का नाम')}
                </h3>
                <p className="text-gray-600 ml-8">{language === 'hi' ? shopInfo.nameHi : shopInfo.name}</p>
              </div>

              <div>
                <h3 className="font-semibold text-gray-700 mb-2 flex items-center gap-2">
                  <span className="text-2xl">📍</span>
                  {t('Address', 'पता')}
                </h3>
                <p className="text-gray-600 ml-8">{language === 'hi' ? shopInfo.addressHi : shopInfo.address}</p>
                <a
                  href={shopInfo.mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-800 ml-8 inline-block mt-2"
                >
                  {t('View on Google Maps →', 'गूगल मैप पर देखें →')}
                </a>
              </div>

              <div>
                <h3 className="font-semibold text-gray-700 mb-2 flex items-center gap-2">
                  <span className="text-2xl">📞</span>
                  {t('Phone Numbers', 'फोन नंबर')}
                </h3>
                <div className="ml-8 space-y-2">
                  {shopInfo.phones.map((phone, idx) => (
                    <p key={idx}>
                      <a href={`tel:${phone}`} className="text-blue-600 hover:text-blue-800">
                        {phone}
                      </a>
                    </p>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-gray-700 mb-2 flex items-center gap-2">
                  <span className="text-2xl">💬</span>
                  {t('WhatsApp', 'व्हाट्सएप')}
                </h3>
                <a
                  href={`https://wa.me/91${shopInfo.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-green-600 hover:text-green-800 ml-8"
                >
                  {shopInfo.whatsapp}
                </a>
              </div>

              <div>
                <h3 className="font-semibold text-gray-700 mb-2 flex items-center gap-2">
                  <span className="text-2xl">🕒</span>
                  {t('Opening Hours', 'खुलने का समय')}
                </h3>
                <div className="ml-8">
                  <p className="text-gray-600">{language === 'hi' ? shopInfo.daysOpenHi : shopInfo.daysOpen}</p>
                  <p className="text-gray-600">{language === 'hi' ? shopInfo.timingsHi : shopInfo.timings}</p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={`https://wa.me/91${shopInfo.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 bg-green-500 text-white px-6 py-3 rounded-lg font-bold hover:bg-green-600 transition text-center"
              >
                💬 {t('WhatsApp', 'व्हाट्सएप')}
              </a>
              <a
                href={`tel:${shopInfo.phones[0]}`}
                className="flex-1 bg-blue-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-blue-700 transition text-center"
              >
                📞 {t('Call', 'कॉल')}
              </a>
            </div>
          </div>

          {/* Map */}
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              {t('Find Us', 'हमें खोजें')}
            </h2>
            <div className="aspect-video bg-gray-200 rounded-lg overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.0977203145677!2d-122.41941548468186!3d37.77492977975903!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zM3zCsDQ2JzI5LjciTiAxMjLCsDI1JzA0LjEiVw!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Shop Location"
              ></iframe>
            </div>
            <a
              href={shopInfo.mapLink}
              target="_blank"
              rel="noopener noreferrer"
              className="block mt-4 bg-gray-800 text-white px-6 py-3 rounded-lg font-bold hover:bg-gray-900 transition text-center"
            >
              📍 {t('Open in Google Maps', 'गूगल मैप में खोलें')}
            </a>

            <div className="mt-8 bg-blue-50 p-6 rounded-lg">
              <h3 className="font-bold text-gray-800 mb-3">
                {t('Visit Our Store', 'हमारे स्टोर पर आएं')}
              </h3>
              <p className="text-gray-600">
                {t(
                  'Come visit us at our store to see our latest collection of mobiles, cases, and get expert repair services.',
                  'हमारे स्टोर पर आएं और मोबाइल, केस का नवीनतम संग्रह देखें और विशेषज्ञ रिपेयर सेवाएं प्राप्त करें।'
                )}
              </p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default function ContactPage() {
  return (
    <AppWrapper>
      <ContactPageContent />
    </AppWrapper>
  );
}
