import { useLanguage } from '../contexts/LanguageContext';
import { shopInfo } from '../data/shopInfo';
import { repairServices } from '../data/services';
import Navbar from './Navbar';
import Footer from './Footer';
import AppWrapper from './AppWrapper';

function RepairPageContent() {
  const { language, t } = useLanguage();

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <div className="bg-gradient-to-r from-green-500 to-green-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            {t('Mobile Repair Services', 'मोबाइल रिपेयर सेवाएं')}
          </h1>
          <p className="text-xl">
            {t('Expert repair services for all mobile brands', 'सभी मोबाइल ब्रांड के लिए विशेषज्ञ रिपेयर सेवाएं')}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {repairServices.map(service => (
            <div key={service.id} className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition">
              <div className="text-5xl mb-4">{service.icon}</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">
                {language === 'hi' ? service.nameHi : service.name}
              </h3>
              <p className="text-gray-600 mb-4">
                {language === 'hi' ? service.descriptionHi : service.description}
              </p>
              <p className="text-2xl font-bold text-green-600 mb-4">{service.priceRange}</p>
              <a
                href={`https://wa.me/91${shopInfo.whatsapp}?text=${encodeURIComponent(`Hi, I need ${service.name} service`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full bg-green-500 text-white text-center px-4 py-3 rounded-lg hover:bg-green-600 transition font-semibold"
              >
                💬 {t('Book Service', 'सेवा बुक करें')}
              </a>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-blue-50 p-8 rounded-xl">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            {t('Why Choose Us?', 'हमें क्यों चुनें?')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700">
            <div className="flex items-start gap-3">
              <span className="text-2xl">✅</span>
              <div>
                <h3 className="font-semibold">{t('Expert Technicians', 'विशेषज्ञ तकनीशियन')}</h3>
                <p>{t('Experienced professionals', 'अनुभवी पेशेवर')}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-2xl">✅</span>
              <div>
                <h3 className="font-semibold">{t('Quality Parts', 'क्वालिटी पार्ट्स')}</h3>
                <p>{t('Original quality components', 'ओरिजिनल क्वालिटी कंपोनेंट')}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-2xl">✅</span>
              <div>
                <h3 className="font-semibold">{t('Quick Service', 'तेज सेवा')}</h3>
                <p>{t('Fast turnaround time', 'तेज़ सेवा समय')}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-2xl">✅</span>
              <div>
                <h3 className="font-semibold">{t('Warranty', 'वारंटी')}</h3>
                <p>{t('Service warranty provided', 'सेवा वारंटी प्रदान की जाती है')}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">
            {t('Visit Our Store or Contact Us', 'हमारे स्टोर पर आएं या संपर्क करें')}
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href={`https://wa.me/91${shopInfo.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-500 text-white px-8 py-3 rounded-lg font-bold text-lg hover:bg-green-600 transition"
            >
              💬 {t('WhatsApp', 'व्हाट्सएप')}
            </a>
            <a
              href={`tel:${shopInfo.phones[0]}`}
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-bold text-lg hover:bg-blue-700 transition"
            >
              📞 {t('Call Now', 'अभी कॉल करें')}
            </a>
            <a
              href={shopInfo.mapLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gray-800 text-white px-8 py-3 rounded-lg font-bold text-lg hover:bg-gray-900 transition"
            >
              📍 {t('Get Directions', 'दिशा निर्देश')}
            </a>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default function RepairPage() {
  return (
    <AppWrapper>
      <RepairPageContent />
    </AppWrapper>
  );
}
