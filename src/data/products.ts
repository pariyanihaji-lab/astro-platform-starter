export interface Product {
  id: string;
  name: string;
  nameHi: string;
  price: number;
  image: string;
  category: 'mobile' | 'case';
  specs?: string[];
  specsHi?: string[];
}

export const initialProducts: Product[] = [
  // Mobiles under 25000
  {
    id: 'm1',
    name: 'Redmi Note 13 Pro',
    nameHi: 'रेडमी नोट 13 प्रो',
    price: 23999,
    image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400&h=400&fit=crop',
    category: 'mobile',
    specs: ['8GB RAM', '128GB Storage', '108MP Camera', '5000mAh Battery'],
    specsHi: ['8GB रैम', '128GB स्टोरेज', '108MP कैमरा', '5000mAh बैटरी']
  },
  {
    id: 'm2',
    name: 'Samsung Galaxy M34',
    nameHi: 'सैमसंग गैलेक्सी M34',
    price: 18999,
    image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400&h=400&fit=crop',
    category: 'mobile',
    specs: ['6GB RAM', '128GB Storage', '50MP Camera', '6000mAh Battery'],
    specsHi: ['6GB रैम', '128GB स्टोरेज', '50MP कैमरा', '6000mAh बैटरी']
  },
  {
    id: 'm3',
    name: 'Realme 11 Pro',
    nameHi: 'रियलमी 11 प्रो',
    price: 21999,
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=400&fit=crop',
    category: 'mobile',
    specs: ['8GB RAM', '256GB Storage', '100MP Camera', '5000mAh Battery'],
    specsHi: ['8GB रैम', '256GB स्टोरेज', '100MP कैमरा', '5000mAh बैटरी']
  },
  {
    id: 'm4',
    name: 'Vivo T2 Pro',
    nameHi: 'विवो T2 प्रो',
    price: 22999,
    image: 'https://images.unsplash.com/photo-1592286927505-b0501739c110?w=400&h=400&fit=crop',
    category: 'mobile',
    specs: ['8GB RAM', '128GB Storage', '64MP Camera', '4600mAh Battery'],
    specsHi: ['8GB रैम', '128GB स्टोरेज', '64MP कैमरा', '4600mAh बैटरी']
  },
  {
    id: 'm5',
    name: 'Poco X6 Pro',
    nameHi: 'पोको X6 प्रो',
    price: 24999,
    image: 'https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=400&h=400&fit=crop',
    category: 'mobile',
    specs: ['12GB RAM', '256GB Storage', '64MP Camera', '5000mAh Battery'],
    specsHi: ['12GB रैम', '256GB स्टोरेज', '64MP कैमरा', '5000mAh बैटरी']
  },
  {
    id: 'm6',
    name: 'Motorola Edge 40',
    nameHi: 'मोटोरोला एज 40',
    price: 24999,
    image: 'https://images.unsplash.com/photo-1605236453806-6ff36851218e?w=400&h=400&fit=crop',
    category: 'mobile',
    specs: ['8GB RAM', '256GB Storage', '50MP Camera', '4400mAh Battery'],
    specsHi: ['8GB रैम', '256GB स्टोरेज', '50MP कैमरा', '4400mAh बैटरी']
  },
  {
    id: 'm7',
    name: 'OnePlus Nord CE 3',
    nameHi: 'वनप्लस नॉर्ड CE 3',
    price: 22999,
    image: 'https://images.unsplash.com/photo-1580910051074-3eb694886505?w=400&h=400&fit=crop',
    category: 'mobile',
    specs: ['8GB RAM', '128GB Storage', '50MP Camera', '5000mAh Battery'],
    specsHi: ['8GB रैम', '128GB स्टोरेज', '50MP कैमरा', '5000mAh बैटरी']
  },
  {
    id: 'm8',
    name: 'iQOO Z7 Pro',
    nameHi: 'iQOO Z7 प्रो',
    price: 23999,
    image: 'https://images.unsplash.com/photo-1567581935884-3349723552ca?w=400&h=400&fit=crop',
    category: 'mobile',
    specs: ['8GB RAM', '128GB Storage', '64MP Camera', '4600mAh Battery'],
    specsHi: ['8GB रैम', '128GB स्टोरेज', '64MP कैमरा', '4600mAh बैटरी']
  },
  
  // Mobile Cases (100-150)
  {
    id: 'c1',
    name: 'Transparent Back Cover',
    nameHi: 'ट्रांसपेरेंट बैक कवर',
    price: 120,
    image: 'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=400&h=400&fit=crop',
    category: 'case',
    specs: ['Shockproof', 'Anti-Scratch', 'All Models Available'],
    specsHi: ['शॉकप्रूफ', 'एंटी-स्क्रैच', 'सभी मॉडल उपलब्ध']
  },
  {
    id: 'c2',
    name: 'Leather Flip Cover',
    nameHi: 'लेदर फ्लिप कवर',
    price: 150,
    image: 'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=400&h=400&fit=crop',
    category: 'case',
    specs: ['Premium Quality', 'Card Slots', 'Multiple Colors'],
    specsHi: ['प्रीमियम क्वालिटी', 'कार्ड स्लॉट', 'कई रंग']
  },
  {
    id: 'c3',
    name: 'Silicone Soft Case',
    nameHi: 'सिलिकॉन सॉफ्ट केस',
    price: 100,
    image: 'https://images.unsplash.com/photo-1585338107529-13afc5f02586?w=400&h=400&fit=crop',
    category: 'case',
    specs: ['Soft Touch', 'Flexible', 'Dust Resistant'],
    specsHi: ['सॉफ्ट टच', 'फ्लेक्सिबल', 'डस्ट रेसिस्टेंट']
  },
  {
    id: 'c4',
    name: 'Rugged Armor Case',
    nameHi: 'रग्ड आर्मर केस',
    price: 140,
    image: 'https://images.unsplash.com/photo-1591337676887-a217a6970a8a?w=400&h=400&fit=crop',
    category: 'case',
    specs: ['Military Grade', 'Drop Protection', 'Raised Edges'],
    specsHi: ['मिलिट्री ग्रेड', 'ड्रॉप प्रोटेक्शन', 'रेज्ड एजेस']
  },
  {
    id: 'c5',
    name: 'Designer Printed Case',
    nameHi: 'डिज़ाइनर प्रिंटेड केस',
    price: 130,
    image: 'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=400&h=400&fit=crop',
    category: 'case',
    specs: ['HD Print', 'Scratch Proof', '100+ Designs'],
    specsHi: ['HD प्रिंट', 'स्क्रैच प्रूफ', '100+ डिज़ाइन']
  },
  {
    id: 'c6',
    name: 'Ring Holder Case',
    nameHi: 'रिंग होल्डर केस',
    price: 145,
    image: 'https://images.unsplash.com/photo-1585338107529-13afc5f02586?w=400&h=400&fit=crop',
    category: 'case',
    specs: ['360° Ring', 'Magnetic', 'Stand Feature'],
    specsHi: ['360° रिंग', 'मैग्नेटिक', 'स्टैंड फीचर']
  }
];
