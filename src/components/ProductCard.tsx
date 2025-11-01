import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import type { Product } from '../data/products';

interface ProductCardProps {
  product: Product;
  onEdit?: (product: Product) => void;
  onDelete?: (id: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onEdit, onDelete }) => {
  const { language, t } = useLanguage();
  const { isAdmin } = useAuth();

  const name = language === 'hi' ? product.nameHi : product.name;
  const specs = language === 'hi' ? product.specsHi : product.specs;

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow">
      <div className="aspect-square overflow-hidden bg-gray-100">
        <img
          src={product.image}
          alt={name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-lg mb-2 line-clamp-2">{name}</h3>
        {specs && (
          <ul className="text-sm text-gray-600 mb-3 space-y-1">
            {specs.map((spec, idx) => (
              <li key={idx}>• {spec}</li>
            ))}
          </ul>
        )}
        <div className="flex items-center justify-between mb-3">
          <span className="text-2xl font-bold text-green-600">₹{product.price.toLocaleString('en-IN')}</span>
        </div>
        <div className="flex gap-2">
          <button className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors">
            {t('buyNow')}
          </button>
          {isAdmin && onEdit && (
            <button
              onClick={() => onEdit(product)}
              className="px-4 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition-colors"
            >
              ✏️
            </button>
          )}
          {isAdmin && onDelete && (
            <button
              onClick={() => onDelete(product.id)}
              className="px-4 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
            >
              🗑️
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
