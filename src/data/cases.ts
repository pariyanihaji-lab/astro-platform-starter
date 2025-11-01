export interface MobileCase {
  id: string;
  name: string;
  price: number;
  image: string;
  compatibleWith: string[];
  material: string;
  colors: string[];
  inStock: boolean;
}

export const mobileCases: MobileCase[] = [
  {
    id: "c1",
    name: "Transparent Soft Case",
    price: 100,
    image: "https://images.unsplash.com/photo-1601593346740-925612772716?w=500&h=500&fit=crop",
    compatibleWith: ["All Models"],
    material: "Soft TPU",
    colors: ["Clear", "Smoke Black"],
    inStock: true
  },
  {
    id: "c2",
    name: "Shockproof Armor Case",
    price: 150,
    image: "https://images.unsplash.com/photo-1556656793-08538906a9f8?w=500&h=500&fit=crop",
    compatibleWith: ["All Models"],
    material: "Hard PC + TPU",
    colors: ["Black", "Blue", "Red"],
    inStock: true
  },
  {
    id: "c3",
    name: "Leather Flip Cover",
    price: 150,
    image: "https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=500&h=500&fit=crop",
    compatibleWith: ["All Models"],
    material: "PU Leather",
    colors: ["Brown", "Black"],
    inStock: true
  },
  {
    id: "c4",
    name: "Ring Stand Case",
    price: 120,
    image: "https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=500&h=500&fit=crop",
    compatibleWith: ["All Models"],
    material: "Soft TPU",
    colors: ["Black", "Blue", "Pink"],
    inStock: true
  },
  {
    id: "c5",
    name: "Matte Finish Case",
    price: 100,
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500&h=500&fit=crop",
    compatibleWith: ["All Models"],
    material: "Hard PC",
    colors: ["Black", "Navy Blue", "Red"],
    inStock: true
  },
  {
    id: "c6",
    name: "Designer Printed Case",
    price: 130,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&h=500&fit=crop",
    compatibleWith: ["All Models"],
    material: "Soft TPU",
    colors: ["Multi-color Designs"],
    inStock: true
  }
];
