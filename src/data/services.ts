export interface RepairService {
  id: string;
  name: string;
  nameHi: string;
  description: string;
  descriptionHi: string;
  priceRange: string;
  icon: string;
}

export const repairServices: RepairService[] = [
  {
    id: "s1",
    name: "Screen Replacement",
    nameHi: "स्क्रीन बदलना",
    description: "Cracked or broken screen? We replace it with original quality displays.",
    descriptionHi: "टूटी हुई स्क्रीन? हम इसे ओरिजिनल क्वालिटी डिस्प्ले से बदलते हैं।",
    priceRange: "₹800 - ₹5000",
    icon: "📱"
  },
  {
    id: "s2",
    name: "Battery Replacement",
    nameHi: "बैटरी बदलना",
    description: "Battery draining fast? Get a new battery installed.",
    descriptionHi: "बैटरी जल्दी खत्म हो रही है? नई बैटरी लगवाएं।",
    priceRange: "₹500 - ₹2000",
    icon: "🔋"
  },
  {
    id: "s3",
    name: "Charging Port Repair",
    nameHi: "चार्जिंग पोर्ट रिपेयर",
    description: "Phone not charging? We fix or replace charging ports.",
    descriptionHi: "फोन चार्ज नहीं हो रहा? हम चार्जिंग पोर्ट ठीक करते हैं।",
    priceRange: "₹300 - ₹1000",
    icon: "🔌"
  },
  {
    id: "s4",
    name: "Camera Repair",
    nameHi: "कैमरा रिपेयर",
    description: "Camera not working? We repair or replace front/back cameras.",
    descriptionHi: "कैमरा काम नहीं कर रहा? हम फ्रंट/बैक कैमरा ठीक करते हैं।",
    priceRange: "₹500 - ₹3000",
    icon: "📷"
  },
  {
    id: "s5",
    name: "Water Damage Repair",
    nameHi: "पानी से खराब फोन रिपेयर",
    description: "Phone got wet? We clean and repair water damaged phones.",
    descriptionHi: "फोन गीला हो गया? हम पानी से खराब फोन को ठीक करते हैं।",
    priceRange: "₹500 - ₹2500",
    icon: "💧"
  },
  {
    id: "s6",
    name: "Software Issues",
    nameHi: "सॉफ्टवेयर समस्या",
    description: "Phone hanging or software problems? We fix all software issues.",
    descriptionHi: "फोन हैंग हो रहा है? हम सभी सॉफ्टवेयर समस्याओं को ठीक करते हैं।",
    priceRange: "₹200 - ₹800",
    icon: "⚙️"
  }
];
