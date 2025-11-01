import { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import { useProducts } from '../contexts/ProductContext';
import Navbar from './Navbar';
import Footer from './Footer';
import AppWrapper from './AppWrapper';

function AdminPageContent() {
  const { t } = useLanguage();
  const { user } = useAuth();
  const { mobiles, cases, updateMobilePrice, updateCasePrice, updateMobile } = useProducts();
  const [editingMobile, setEditingMobile] = useState<string | null>(null);
  const [editingCase, setEditingCase] = useState<string | null>(null);
  const [tempPrice, setTempPrice] = useState<number>(0);

  useEffect(() => {
    if (!user?.isAdmin) {
      window.location.href = '/login';
    }
  }, [user]);

  if (!user?.isAdmin) {
    return null;
  }

  const handleSaveMobilePrice = (id: string) => {
    updateMobilePrice(id, tempPrice);
    setEditingMobile(null);
    alert(t('Price updated successfully!', 'कीमत सफलतापूर्वक अपडेट की गई!'));
  };

  const handleSaveCasePrice = (id: string) => {
    updateCasePrice(id, tempPrice);
    setEditingCase(null);
    alert(t('Price updated successfully!', 'कीमत सफलतापूर्वक अपडेट की गई!'));
  };

  const toggleStock = (id: string, currentStock: boolean) => {
    updateMobile(id, { inStock: !currentStock });
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-black p-6 rounded-xl mb-8">
          <h1 className="text-3xl font-bold mb-2">
            {t('Admin Panel', 'एडमिन पैनल')}
          </h1>
          <p className="text-lg">
            {t('Manage products and prices', 'उत्पाद और कीमतें प्रबंधित करें')}
          </p>
        </div>

        {/* Mobiles Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            {t('Manage Mobiles', 'मोबाइल प्रबंधित करें')}
          </h2>
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-4 py-3 text-left">{t('Mobile', 'मोबाइल')}</th>
                    <th className="px-4 py-3 text-left">{t('Brand', 'ब्रांड')}</th>
                    <th className="px-4 py-3 text-left">{t('Price', 'कीमत')}</th>
                    <th className="px-4 py-3 text-left">{t('Stock', 'स्टॉक')}</th>
                    <th className="px-4 py-3 text-left">{t('Actions', 'कार्रवाई')}</th>
                  </tr>
                </thead>
                <tbody>
                  {mobiles.map((mobile) => (
                    <tr key={mobile.id} className="border-t">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <img src={mobile.image} alt={mobile.name} className="w-12 h-12 object-cover rounded" />
                          <span className="font-semibold">{mobile.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">{mobile.brand}</td>
                      <td className="px-4 py-3">
                        {editingMobile === mobile.id ? (
                          <input
                            type="number"
                            value={tempPrice}
                            onChange={(e) => setTempPrice(Number(e.target.value))}
                            className="w-32 px-2 py-1 border border-gray-300 rounded"
                            autoFocus
                          />
                        ) : (
                          <span className="font-bold text-green-600">₹{mobile.price.toLocaleString('en-IN')}</span>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <button
                          onClick={() => toggleStock(mobile.id, mobile.inStock)}
                          className={`px-3 py-1 rounded-full text-sm font-semibold ${
                            mobile.inStock ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                          }`}
                        >
                          {mobile.inStock ? t('In Stock', 'स्टॉक में') : t('Out of Stock', 'स्टॉक में नहीं')}
                        </button>
                      </td>
                      <td className="px-4 py-3">
                        {editingMobile === mobile.id ? (
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleSaveMobilePrice(mobile.id)}
                              className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
                            >
                              {t('Save', 'सेव')}
                            </button>
                            <button
                              onClick={() => setEditingMobile(null)}
                              className="bg-gray-500 text-white px-3 py-1 rounded hover:bg-gray-600"
                            >
                              {t('Cancel', 'रद्द')}
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => {
                              setEditingMobile(mobile.id);
                              setTempPrice(mobile.price);
                            }}
                            className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                          >
                            {t('Edit Price', 'कीमत बदलें')}
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Cases Section */}
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            {t('Manage Cases', 'केस प्रबंधित करें')}
          </h2>
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-4 py-3 text-left">{t('Case', 'केस')}</th>
                    <th className="px-4 py-3 text-left">{t('Material', 'मटेरियल')}</th>
                    <th className="px-4 py-3 text-left">{t('Price', 'कीमत')}</th>
                    <th className="px-4 py-3 text-left">{t('Actions', 'कार्रवाई')}</th>
                  </tr>
                </thead>
                <tbody>
                  {cases.map((mobileCase) => (
                    <tr key={mobileCase.id} className="border-t">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <img src={mobileCase.image} alt={mobileCase.name} className="w-12 h-12 object-cover rounded" />
                          <span className="font-semibold">{mobileCase.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">{mobileCase.material}</td>
                      <td className="px-4 py-3">
                        {editingCase === mobileCase.id ? (
                          <input
                            type="number"
                            value={tempPrice}
                            onChange={(e) => setTempPrice(Number(e.target.value))}
                            className="w-32 px-2 py-1 border border-gray-300 rounded"
                            autoFocus
                          />
                        ) : (
                          <span className="font-bold text-green-600">₹{mobileCase.price}</span>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        {editingCase === mobileCase.id ? (
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleSaveCasePrice(mobileCase.id)}
                              className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
                            >
                              {t('Save', 'सेव')}
                            </button>
                            <button
                              onClick={() => setEditingCase(null)}
                              className="bg-gray-500 text-white px-3 py-1 rounded hover:bg-gray-600"
                            >
                              {t('Cancel', 'रद्द')}
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => {
                              setEditingCase(mobileCase.id);
                              setTempPrice(mobileCase.price);
                            }}
                            className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                          >
                            {t('Edit Price', 'कीमत बदलें')}
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default function AdminPage() {
  return (
    <AppWrapper>
      <AdminPageContent />
    </AppWrapper>
  );
}
