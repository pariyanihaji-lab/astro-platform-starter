import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { mobiles as initialMobiles, type Mobile } from '../data/mobiles';
import { mobileCases as initialCases, type MobileCase } from '../data/cases';

interface ProductContextType {
  mobiles: Mobile[];
  cases: MobileCase[];
  updateMobilePrice: (id: string, price: number) => void;
  updateCasePrice: (id: string, price: number) => void;
  updateMobile: (id: string, mobile: Partial<Mobile>) => void;
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

export function ProductProvider({ children }: { children: ReactNode }) {
  const [mobiles, setMobiles] = useState<Mobile[]>(initialMobiles);
  const [cases, setCases] = useState<MobileCase[]>(initialCases);

  useEffect(() => {
    const savedMobiles = localStorage.getItem('mobiles');
    const savedCases = localStorage.getItem('cases');
    
    if (savedMobiles) {
      setMobiles(JSON.parse(savedMobiles));
    }
    if (savedCases) {
      setCases(JSON.parse(savedCases));
    }
  }, []);

  const updateMobilePrice = (id: string, price: number) => {
    setMobiles(prev => {
      const updated = prev.map(m => m.id === id ? { ...m, price } : m);
      localStorage.setItem('mobiles', JSON.stringify(updated));
      return updated;
    });
  };

  const updateCasePrice = (id: string, price: number) => {
    setCases(prev => {
      const updated = prev.map(c => c.id === id ? { ...c, price } : c);
      localStorage.setItem('cases', JSON.stringify(updated));
      return updated;
    });
  };

  const updateMobile = (id: string, mobile: Partial<Mobile>) => {
    setMobiles(prev => {
      const updated = prev.map(m => m.id === id ? { ...m, ...mobile } : m);
      localStorage.setItem('mobiles', JSON.stringify(updated));
      return updated;
    });
  };

  return (
    <ProductContext.Provider value={{ mobiles, cases, updateMobilePrice, updateCasePrice, updateMobile }}>
      {children}
    </ProductContext.Provider>
  );
}

export function useProducts() {
  const context = useContext(ProductContext);
  if (context === undefined) {
    throw new Error('useProducts must be used within a ProductProvider');
  }
  return context;
}
