import { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useProducts } from '../contexts/ProductContext';
import Navbar from './Navbar';
import Footer from './Footer';
import MobileCard from './MobileCard';
import AppWrapper from './AppWrapper';

function MobilesPageContent() {
  const { t } = useLanguage();
  const { mobiles } = useProducts();
  const [selectedBrand, setSelectedBrand] = useState<string>('all');
  const [priceRange, setPriceRange] = useState<string>('all');

  const brands = ['all', ...Array.from(new Set(mobiles.map(m => m.brand)))];

  let filteredMobiles = mobiles;

  if (selectedBrand !== 'all') {
    filteredMobiles = filteredMobiles.filter(m => m.brand === selectedBrand);
  }

  if (priceRange === 'under15k') {
    filteredMobiles = filteredMobiles.filter(m => m.price < 15000);
  } else if (priceRange === '15k-20k') {
    filteredMobiles = filteredMobiles.filter(m => m.price >= 15000 && m.price < 20000);
  } else if (priceRange === '20k-25k') {
    filteredMobiles = filteredMobiles.filter(m => m.price >= 20000 && m.price <= 25000);
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">
          {t('All Mobiles', 'सभी मोबाइल')}
        </h1>

        {/* Filters */}
        <div className="bg-white p-6 rounded-xl shadow-lg mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                {t('Brand', 'ब्रांड')}
              </label>
              <select
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">{t('All Brands', 'सभी ब्रांड')}</option>
                {brands.filter(b => b !== 'all').map(brand => (
                  <option key={brand} value={brand}>{brand}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                {t('Price Range', 'कीमत रेंज')}
              </label>
              <select
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">{t('All Prices', 'सभी कीमत')}</option>
                <option value="under15k">{t('Under ₹15,000', '₹15,000 से कम')}</option>
                <option value="15k-20k">₹15,000 - ₹20,000</option>
                <option value="20k-25k">₹20,000 - ₹25,000</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results */}
        <p className="text-gray-600 mb-6">
          {t('Showing', 'दिखा रहे हैं')} {filteredMobiles.length} {t('mobiles', 'मोबाइल')}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMobiles.map(mobile => (
            <MobileCard key={mobile.id} mobile={mobile} />
          ))}
        </div>

        {filteredMobiles.length === 0 && (
          <div className="text-center py-12">
            <p className="text-xl text-gray-500">
              {t('No mobiles found with selected filters', 'चयनित फ़िल्टर के साथ कोई मोबाइल नहीं मिला')}
            </p>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}

export default function MobilesPage() {
  return (
    <AppWrapper>
      <MobilesPageContent />
    </AppWrapper>
  );
}
