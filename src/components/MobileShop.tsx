import React, { useState, useEffect } from 'react';
import { LanguageProvider } from '../contexts/LanguageContext';
import { AuthProvider } from '../contexts/AuthContext';
import { Header } from './Header';
import { ProductCard } from './ProductCard';
import { RepairSection } from './RepairSection';
import { ContactSection } from './ContactSection';
import { AdminPanel } from './AdminPanel';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import { initialProducts, type Product } from '../data/products';

const MobileShopContent: React.FC = () => {
  const { t } = useLanguage();
  const { isAdmin } = useAuth();
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('products');
    if (saved) {
      setProducts(JSON.parse(saved));
    } else {
      setProducts(initialProducts);
      localStorage.setItem('products', JSON.stringify(initialProducts));
    }
  }, []);

  const saveProducts = (newProducts: Product[]) => {
    setProducts(newProducts);
    localStorage.setItem('products', JSON.stringify(newProducts));
  };

  const handleUpdateProduct = (updatedProduct: Product) => {
    const newProducts = products.map(p => 
      p.id === updatedProduct.id ? updatedProduct : p
    );
    saveProducts(newProducts);
  };

  const handleAddProduct = (newProduct: Product) => {
    saveProducts([...products, newProduct]);
  };

  const handleDeleteProduct = (id: string) => {
    saveProducts(products.filter(p => p.id !== id));
  };

  const mobiles = products.filter(p => p.category === 'mobile');
  const cases = products.filter(p => p.category === 'case');

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-500 to-purple-600 text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            {t('shopName')}
          </h2>
          <p className="text-xl mb-6">{t('under25k')}</p>
          <div className="flex flex-wrap justify-center gap-4 text-lg">
            <span>📱 {t('mobiles')}</span>
            <span>•</span>
            <span>🛡️ {t('cases')}</span>
            <span>•</span>
            <span>🔧 {t('repair')}</span>
          </div>
        </div>
      </section>

      {/* Mobiles Section */}
      <section id="mobiles" className="py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8">{t('under25k')}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {mobiles.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onEdit={isAdmin ? handleUpdateProduct : undefined}
                onDelete={isAdmin ? handleDeleteProduct : undefined}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Cases Section */}
      <section id="cases" className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8">{t('mobileCases')}</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
            {cases.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onEdit={isAdmin ? handleUpdateProduct : undefined}
                onDelete={isAdmin ? handleDeleteProduct : undefined}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Repair Section */}
      <RepairSection />

      {/* Contact Section */}
      <ContactSection />

      {/* Admin Panel */}
      {isAdmin && (
        <AdminPanel
          products={products}
          onUpdateProduct={handleUpdateProduct}
          onAddProduct={handleAddProduct}
          onDeleteProduct={handleDeleteProduct}
        />
      )}

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-xl font-bold mb-2">{t('shopName')}</h3>
          <p className="text-gray-400 mb-4">{t('shopAddress')}</p>
          <div className="flex justify-center gap-6 mb-4">
            <a href="tel:8827542839" className="hover:text-blue-400">📞 8827542839</a>
            <a href="tel:7772999786" className="hover:text-blue-400">📞 7772999786</a>
          </div>
          <p className="text-gray-500 text-sm">© 2025 Bilal Traders. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

const MobileShop: React.FC = () => {
  return (
    <AuthProvider>
      <LanguageProvider>
        <MobileShopContent />
      </LanguageProvider>
    </AuthProvider>
  );
};

export default MobileShop;
