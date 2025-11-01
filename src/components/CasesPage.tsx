import { useLanguage } from '../contexts/LanguageContext';
import { useProducts } from '../contexts/ProductContext';
import Navbar from './Navbar';
import Footer from './Footer';
import CaseCard from './CaseCard';
import AppWrapper from './AppWrapper';

function CasesPageContent() {
  const { t } = useLanguage();
  const { cases } = useProducts();

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          {t('Mobile Cases', 'मोबाइल केस')}
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          {t('Protect your phone with quality cases at ₹100-150', 'अपने फोन को ₹100-150 में क्वालिटी केस से सुरक्षित रखें')}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cases.map(mobileCase => (
            <CaseCard key={mobileCase.id} mobileCase={mobileCase} />
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default function CasesPage() {
  return (
    <AppWrapper>
      <CasesPageContent />
    </AppWrapper>
  );
}
