import { useLanguage } from '../contexts/LanguageContext';
import type { Mobile } from '../data/mobiles';

interface MobileCardProps {
  mobile: Mobile;
}

export default function MobileCard({ mobile }: MobileCardProps) {
  const { t } = useLanguage();

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300">
      <div className="relative">
        <img
          src={mobile.image}
          alt={mobile.name}
          className="w-full h-64 object-cover"
        />
        {mobile.originalPrice && (
          <div className="absolute top-2 right-2 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
            {Math.round(((mobile.originalPrice - mobile.price) / mobile.originalPrice) * 100)}% {t('OFF', 'छूट')}
          </div>
        )}
        {!mobile.inStock && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <span className="bg-red-600 text-white px-4 py-2 rounded-lg font-bold">
              {t('Out of Stock', 'स्टॉक में नहीं')}
            </span>
          </div>
        )}
      </div>
      
      <div className="p-4">
        <h3 className="text-xl font-bold text-gray-800 mb-1">{mobile.name}</h3>
        <p className="text-sm text-gray-500 mb-3">{mobile.brand}</p>
        
        <div className="space-y-1 text-sm text-gray-600 mb-3">
          <p>📱 {mobile.specs.display}</p>
          <p>💾 {mobile.specs.ram} + {mobile.specs.storage}</p>
          <p>📷 {mobile.specs.camera}</p>
          <p>🔋 {mobile.specs.battery}</p>
        </div>

        <div className="flex items-center gap-2 mb-3">
          {mobile.colors.map((color, idx) => (
            <div
              key={idx}
              className="w-6 h-6 rounded-full border-2 border-gray-300"
              style={{
                backgroundColor: color.toLowerCase().includes('black') ? '#000' :
                               color.toLowerCase().includes('white') ? '#fff' :
                               color.toLowerCase().includes('blue') ? '#3b82f6' :
                               color.toLowerCase().includes('red') ? '#ef4444' :
                               color.toLowerCase().includes('green') ? '#10b981' :
                               color.toLowerCase().includes('gold') || color.toLowerCase().includes('beige') ? '#f59e0b' :
                               '#6b7280'
              }}
              title={color}
            />
          ))}
        </div>

        <div className="flex items-center justify-between">
          <div>
            <p className="text-2xl font-bold text-green-600">₹{mobile.price.toLocaleString('en-IN')}</p>
            {mobile.originalPrice && (
              <p className="text-sm text-gray-400 line-through">₹{mobile.originalPrice.toLocaleString('en-IN')}</p>
            )}
          </div>
          <a
            href={`https://wa.me/${mobile.inStock ? '918827542839' : '918827542839'}?text=${encodeURIComponent(`Hi, I'm interested in ${mobile.name}`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition flex items-center gap-2"
          >
            <span>💬</span>
            <span>{t('WhatsApp', 'व्हाट्सएप')}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
