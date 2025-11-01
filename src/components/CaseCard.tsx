import { useLanguage } from '../contexts/LanguageContext';
import type { MobileCase } from '../data/cases';

interface CaseCardProps {
  mobileCase: MobileCase;
}

export default function CaseCard({ mobileCase }: CaseCardProps) {
  const { t } = useLanguage();

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300">
      <div className="relative">
        <img
          src={mobileCase.image}
          alt={mobileCase.name}
          className="w-full h-48 object-cover"
        />
        {!mobileCase.inStock && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <span className="bg-red-600 text-white px-4 py-2 rounded-lg font-bold">
              {t('Out of Stock', 'स्टॉक में नहीं')}
            </span>
          </div>
        )}
      </div>
      
      <div className="p-4">
        <h3 className="text-lg font-bold text-gray-800 mb-2">{mobileCase.name}</h3>
        
        <div className="space-y-1 text-sm text-gray-600 mb-3">
          <p>🛡️ {mobileCase.material}</p>
          <p>📱 {t('Compatible:', 'संगत:')} {mobileCase.compatibleWith.join(', ')}</p>
          <p>🎨 {t('Colors:', 'रंग:')} {mobileCase.colors.join(', ')}</p>
        </div>

        <div className="flex items-center justify-between">
          <p className="text-2xl font-bold text-green-600">₹{mobileCase.price}</p>
          <a
            href={`https://wa.me/918827542839?text=${encodeURIComponent(`Hi, I want to buy ${mobileCase.name}`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition flex items-center gap-2"
          >
            <span>💬</span>
            <span>{t('Order', 'ऑर्डर')}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
