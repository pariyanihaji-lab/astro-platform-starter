export interface Mobile {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  image: string;
  specs: {
    ram: string;
    storage: string;
    camera: string;
    battery: string;
    display: string;
  };
  colors: string[];
  inStock: boolean;
}

export const mobiles: Mobile[] = [
  {
    id: "m1",
    name: "Redmi Note 13",
    brand: "Xiaomi",
    price: 15999,
    originalPrice: 18999,
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500&h=500&fit=crop",
    specs: {
      ram: "6GB",
      storage: "128GB",
      camera: "108MP + 8MP + 2MP",
      battery: "5000mAh",
      display: "6.67\" AMOLED"
    },
    colors: ["Black", "Blue", "White"],
    inStock: true
  },
  {
    id: "m2",
    name: "Realme 11 Pro",
    brand: "Realme",
    price: 21999,
    originalPrice: 24999,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&h=500&fit=crop",
    specs: {
      ram: "8GB",
      storage: "128GB",
      camera: "100MP + 2MP",
      battery: "5000mAh",
      display: "6.7\" AMOLED"
    },
    colors: ["Sunrise Beige", "Oasis Green"],
    inStock: true
  },
  {
    id: "m3",
    name: "Samsung Galaxy M34",
    brand: "Samsung",
    price: 18999,
    originalPrice: 21999,
    image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=500&h=500&fit=crop",
    specs: {
      ram: "6GB",
      storage: "128GB",
      camera: "50MP + 8MP + 2MP",
      battery: "6000mAh",
      display: "6.5\" Super AMOLED"
    },
    colors: ["Midnight Blue", "Prism Silver"],
    inStock: true
  },
  {
    id: "m4",
    name: "Poco X6",
    brand: "Poco",
    price: 19999,
    originalPrice: 22999,
    image: "https://images.unsplash.com/photo-1592286927505-b0501739c110?w=500&h=500&fit=crop",
    specs: {
      ram: "8GB",
      storage: "256GB",
      camera: "64MP + 8MP + 2MP",
      battery: "5100mAh",
      display: "6.67\" AMOLED"
    },
    colors: ["Mirror Black", "Snowstorm White"],
    inStock: true
  },
  {
    id: "m5",
    name: "Vivo T2 Pro",
    brand: "Vivo",
    price: 23999,
    originalPrice: 26999,
    image: "https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=500&h=500&fit=crop",
    specs: {
      ram: "8GB",
      storage: "128GB",
      camera: "64MP + 2MP",
      battery: "4600mAh",
      display: "6.78\" AMOLED"
    },
    colors: ["Dune Gold", "New Moon Black"],
    inStock: true
  },
  {
    id: "m6",
    name: "Motorola Edge 40 Neo",
    brand: "Motorola",
    price: 22999,
    originalPrice: 25999,
    image: "https://images.unsplash.com/photo-1580910051074-3eb694886505?w=500&h=500&fit=crop",
    specs: {
      ram: "8GB",
      storage: "128GB",
      camera: "50MP + 13MP",
      battery: "5000mAh",
      display: "6.55\" pOLED"
    },
    colors: ["Caneel Bay", "Soothing Sea"],
    inStock: true
  },
  {
    id: "m7",
    name: "OnePlus Nord CE 3",
    brand: "OnePlus",
    price: 24999,
    image: "https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=500&h=500&fit=crop",
    specs: {
      ram: "8GB",
      storage: "128GB",
      camera: "50MP + 8MP + 2MP",
      battery: "5000mAh",
      display: "6.7\" AMOLED"
    },
    colors: ["Aqua Surge", "Grey Shimmer"],
    inStock: true
  },
  {
    id: "m8",
    name: "iQOO Z7 Pro",
    brand: "iQOO",
    price: 20999,
    originalPrice: 23999,
    image: "https://images.unsplash.com/photo-1567581935884-3349723552ca?w=500&h=500&fit=crop",
    specs: {
      ram: "8GB",
      storage: "128GB",
      camera: "64MP + 2MP",
      battery: "4600mAh",
      display: "6.78\" AMOLED"
    },
    colors: ["Blue Lagoon", "Graphene Black"],
    inStock: true
  },
  {
    id: "m9",
    name: "Oppo Reno 10",
    brand: "Oppo",
    price: 24999,
    image: "https://images.unsplash.com/photo-1556656793-08538906a9f8?w=500&h=500&fit=crop",
    specs: {
      ram: "8GB",
      storage: "256GB",
      camera: "64MP + 32MP + 8MP",
      battery: "5000mAh",
      display: "6.7\" AMOLED"
    },
    colors: ["Ice Blue", "Silvery Grey"],
    inStock: true
  },
  {
    id: "m10",
    name: "Nothing Phone 2a",
    brand: "Nothing",
    price: 23999,
    image: "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=500&h=500&fit=crop",
    specs: {
      ram: "8GB",
      storage: "128GB",
      camera: "50MP + 50MP",
      battery: "5000mAh",
      display: "6.7\" AMOLED"
    },
    colors: ["Black", "White"],
    inStock: true
  }
];
