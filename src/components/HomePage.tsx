import { useLanguage } from '../contexts/LanguageContext';
import { useProducts } from '../contexts/ProductContext';
import { shopInfo } from '../data/shopInfo';
import { repairServices } from '../data/services';
import Navbar from './Navbar';
import Footer from './Footer';
import MobileCard from './MobileCard';
import AppWrapper from './AppWrapper';

function HomePageContent() {
  const { language, t } = useLanguage();
  const { mobiles } = useProducts();

  const featuredMobiles = mobiles.slice(0, 6);

  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            {t('Welcome to', 'स्वागत है')} {language === 'hi' ? shopInfo.nameHi : shopInfo.name}
          </h1>
          <p className="text-xl md:text-2xl mb-8">
            {t('Best Mobile Deals Under ₹25,000', '₹25,000 से कम में बेहतरीन मोबाइल')}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="/mobiles"
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-bold text-lg hover:bg-gray-100 transition"
            >
              {t('Browse Mobiles', 'मोबाइल देखें')}
            </a>
            <a
              href={`https://wa.me/91${shopInfo.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-500 text-white px-8 py-3 rounded-lg font-bold text-lg hover:bg-green-600 transition"
            >
              💬 {t('WhatsApp Us', 'व्हाट्सएप करें')}
            </a>
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
          {t('Our Services', 'हमारी सेवाएं')}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <a
            href="/mobiles"
            className="bg-gradient-to-br from-blue-500 to-blue-700 text-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-1"
          >
            <div className="text-5xl mb-4">📱</div>
            <h3 className="text-2xl font-bold mb-2">{t('Mobiles', 'मोबाइल')}</h3>
            <p className="text-blue-100">{t('Latest smartphones under ₹25,000', '₹25,000 से कम में नए स्मार्टफोन')}</p>
          </a>

          <a
            href="/cases"
            className="bg-gradient-to-br from-purple-500 to-purple-700 text-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-1"
          >
            <div className="text-5xl mb-4">📦</div>
            <h3 className="text-2xl font-bold mb-2">{t('Mobile Cases', 'मोबाइल केस')}</h3>
            <p className="text-purple-100">{t('Protective cases ₹100-150', 'सुरक्षात्मक केस ₹100-150')}</p>
          </a>

          <a
            href="/repair"
            className="bg-gradient-to-br from-green-500 to-green-700 text-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-1"
          >
            <div className="text-5xl mb-4">🔧</div>
            <h3 className="text-2xl font-bold mb-2">{t('Repair Services', 'रिपेयर सेवाएं')}</h3>
            <p className="text-green-100">{t('Expert mobile repair', 'विशेषज्ञ मोबाइल रिपेयर')}</p>
          </a>
        </div>
      </div>

      {/* Featured Mobiles */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800">
            {t('Featured Mobiles', 'फीचर्ड मोबाइल')}
          </h2>
          <a href="/mobiles" className="text-blue-600 hover:text-blue-800 font-semibold">
            {t('View All →', 'सभी देखें →')}
          </a>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredMobiles.map(mobile => (
            <MobileCard key={mobile.id} mobile={mobile} />
          ))}
        </div>
      </div>

      {/* Repair Services Preview */}
      <div className="bg-gray-100 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
            {t('Repair Services', 'रिपेयर सेवाएं')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {repairServices.map(service => (
              <div key={service.id} className="bg-white p-6 rounded-xl shadow-lg">
                <div className="text-4xl mb-3">{service.icon}</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  {language === 'hi' ? service.nameHi : service.name}
                </h3>
                <p className="text-gray-600 mb-3">
                  {language === 'hi' ? service.descriptionHi : service.description}
                </p>
                <p className="text-green-600 font-bold">{service.priceRange}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <a
              href="/repair"
              className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-blue-700 transition"
            >
              {t('Learn More', 'और जानें')}
            </a>
          </div>
        </div>
      </div>

      {/* Contact CTA */}
      <div className="bg-gradient-to-r from-green-500 to-green-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            {t('Have Questions?', 'कोई सवाल है?')}
          </h2>
          <p className="text-xl mb-6">
            {t('Contact us on WhatsApp or visit our store', 'व्हाट्सएप पर संपर्क करें या हमारे स्टोर पर आएं')}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href={`https://wa.me/91${shopInfo.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-green-600 px-8 py-3 rounded-lg font-bold text-lg hover:bg-gray-100 transition"
            >
              💬 {t('WhatsApp', 'व्हाट्सएप')}
            </a>
            <a
              href={`tel:${shopInfo.phones[0]}`}
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-bold text-lg hover:bg-blue-700 transition"
            >
              📞 {t('Call Now', 'अभी कॉल करें')}
            </a>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default function HomePage() {
  return (
    <AppWrapper>
      <HomePageContent />
    </AppWrapper>
  );
}
