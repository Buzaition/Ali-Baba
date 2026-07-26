export type ProductUnit =
  | "كيلو"
  | "قطعة"
  | "قطعة كاملة"
  | "مثلث"
  | "علبة دائرية";

export type ProductCategory =
  | "kahk-and-biscuits"
  | "western-sweets"
  | "eastern-sweets";

export interface Product {
  id: string;
  slug: string;
  nameAr: string;
  nameEn: string;
  descriptionAr: string | null;
  descriptionEn: string | null;
  category: ProductCategory;
  price: number;
  currency: "EGP";
  unitAr: ProductUnit;
  unitEn: string;
  images: string[];
  featured: boolean;
  available: boolean;
  ingredients: string[] | null;
  allergens: string[] | null;
  tags: string[];
}

export const products: Product[] = [
  // CATEGORY 1: كحك وبسكوت (Kahk and Biscuits)
  {
    id: "kb-1",
    slug: "plain-kahk",
    nameAr: "كحك سادة",
    nameEn: "Plain Kahk",
    descriptionAr: null,
    descriptionEn: null,
    category: "kahk-and-biscuits",
    price: 290.00,
    currency: "EGP",
    unitAr: "كيلو",
    unitEn: "kg",
    images: ["/assets/gallery/store-dessert-counter.png"], // Placeholder
    featured: false,
    available: true,
    ingredients: null,
    allergens: null,
    tags: []
  },
  {
    id: "kb-2",
    slug: "malban-kahk",
    nameAr: "كحك ملبن",
    nameEn: "Malban Kahk",
    descriptionAr: null,
    descriptionEn: null,
    category: "kahk-and-biscuits",
    price: 320.00,
    currency: "EGP",
    unitAr: "كيلو",
    unitEn: "kg",
    images: ["/assets/gallery/store-dessert-counter.png"],
    featured: false,
    available: true,
    ingredients: null,
    allergens: null,
    tags: []
  },
  {
    id: "kb-3",
    slug: "walnut-kahk",
    nameAr: "كحك عين جمل",
    nameEn: "Walnut Kahk",
    descriptionAr: null,
    descriptionEn: null,
    category: "kahk-and-biscuits",
    price: 490.00,
    currency: "EGP",
    unitAr: "كيلو",
    unitEn: "kg",
    images: ["/assets/products/walnut_kahk.jpg"],
    featured: true,
    available: true,
    ingredients: null,
    allergens: null,
    tags: []
  },
  {
    id: "kb-4",
    slug: "plain-ammonia-biscuits",
    nameAr: "بسكويت نشادر سادة",
    nameEn: "Plain Ammonia Biscuits",
    descriptionAr: null,
    descriptionEn: null,
    category: "kahk-and-biscuits",
    price: 290.00,
    currency: "EGP",
    unitAr: "كيلو",
    unitEn: "kg",
    images: ["/assets/gallery/store-dessert-counter.png"],
    featured: false,
    available: true,
    ingredients: null,
    allergens: null,
    tags: []
  },
  {
    id: "kb-5",
    slug: "orange-biscuits",
    nameAr: "بسكويت برتقال",
    nameEn: "Orange Biscuits",
    descriptionAr: null,
    descriptionEn: null,
    category: "kahk-and-biscuits",
    price: 320.00,
    currency: "EGP",
    unitAr: "كيلو",
    unitEn: "kg",
    images: ["/assets/gallery/store-dessert-counter.png"],
    featured: false,
    available: true,
    ingredients: null,
    allergens: null,
    tags: []
  },
  {
    id: "kb-6",
    slug: "premium-plain-petit-four",
    nameAr: "بيتي فور ممتاز سادة",
    nameEn: "Premium Plain Petit Four",
    descriptionAr: null,
    descriptionEn: null,
    category: "kahk-and-biscuits",
    price: 310.00,
    currency: "EGP",
    unitAr: "كيلو",
    unitEn: "kg",
    images: ["/assets/products/petit_four.jpg"],
    featured: true,
    available: true,
    ingredients: null,
    allergens: null,
    tags: []
  },

  // CATEGORY 2: حلويات غربية (Western Sweets)
  {
    id: "ws-1",
    slug: "special-chocolate-cake",
    nameAr: "تورتة شوكليت كيك سبيشيال",
    nameEn: "Special Chocolate Cake",
    descriptionAr: null,
    descriptionEn: null,
    category: "western-sweets",
    price: 450.00,
    currency: "EGP",
    unitAr: "قطعة كاملة",
    unitEn: "whole cake",
    images: ["/assets/products/chocolate_cake.jpg"],
    featured: true,
    available: true,
    ingredients: null,
    allergens: null,
    tags: []
  },
  {
    id: "ws-2",
    slug: "round-black-forest-cake",
    nameAr: "تورتة بلاك فورست دائرية",
    nameEn: "Round Black Forest Cake",
    descriptionAr: null,
    descriptionEn: null,
    category: "western-sweets",
    price: 380.00,
    currency: "EGP",
    unitAr: "قطعة كاملة",
    unitEn: "whole cake",
    images: ["/assets/products/black_forest.jpg"],
    featured: true,
    available: true,
    ingredients: null,
    allergens: null,
    tags: []
  },
  {
    id: "ws-3",
    slug: "strawberry-cheesecake",
    nameAr: "تشيز كيك فراولة",
    nameEn: "Strawberry Cheesecake",
    descriptionAr: null,
    descriptionEn: null,
    category: "western-sweets",
    price: 75.00,
    currency: "EGP",
    unitAr: "مثلث",
    unitEn: "slice",
    images: ["/assets/gallery/store-dessert-counter.png"],
    featured: true,
    available: true,
    ingredients: null,
    allergens: null,
    tags: []
  },
  {
    id: "ws-4",
    slug: "chocolate-swiss-roll-gateau",
    nameAr: "قطع جاتوه سويسرول شوكولاتة",
    nameEn: "Chocolate Swiss Roll Gateau",
    descriptionAr: null,
    descriptionEn: null,
    category: "western-sweets",
    price: 40.00,
    currency: "EGP",
    unitAr: "قطعة",
    unitEn: "piece",
    images: ["/assets/offers/offer-gateau-lux.png"],
    featured: false,
    available: true,
    ingredients: null,
    allergens: null,
    tags: []
  },
  {
    id: "ws-5",
    slug: "jam-mille-feuille",
    nameAr: "قطع جاتوه ميل فوي مربى",
    nameEn: "Jam Mille-Feuille",
    descriptionAr: null,
    descriptionEn: null,
    category: "western-sweets",
    price: 42.00,
    currency: "EGP",
    unitAr: "قطعة",
    unitEn: "piece",
    images: ["/assets/products/strawberry_cheesecake.jpg"],
    featured: false,
    available: true,
    ingredients: null,
    allergens: null,
    tags: []
  },
  {
    id: "ws-6",
    slug: "classic-chocolate-eclair",
    nameAr: "إكلير شوكولاتة كلاسيك",
    nameEn: "Classic Chocolate Éclair",
    descriptionAr: null,
    descriptionEn: null,
    category: "western-sweets",
    price: 38.00,
    currency: "EGP",
    unitAr: "قطعة",
    unitEn: "piece",
    images: ["/assets/gallery/store-dessert-counter.png"],
    featured: false,
    available: true,
    ingredients: null,
    allergens: null,
    tags: []
  },

  // CATEGORY 3: حلويات شرقية (Eastern Sweets)
  {
    id: "es-1",
    slug: "plain-basbousa",
    nameAr: "بسبوسة سادة",
    nameEn: "Plain Basbousa",
    descriptionAr: null,
    descriptionEn: null,
    category: "eastern-sweets",
    price: 170.00,
    currency: "EGP",
    unitAr: "كيلو",
    unitEn: "kg",
    images: ["/assets/products/hazelnut_basbousa.jpg"],
    featured: false,
    available: true,
    ingredients: null,
    allergens: null,
    tags: []
  },
  {
    id: "es-2",
    slug: "hazelnut-basbousa",
    nameAr: "بسبوسة بندق",
    nameEn: "Hazelnut Basbousa",
    descriptionAr: null,
    descriptionEn: null,
    category: "eastern-sweets",
    price: 220.00,
    currency: "EGP",
    unitAr: "كيلو",
    unitEn: "kg",
    images: ["/assets/gallery/store-dessert-counter.png"],
    featured: true,
    available: true,
    ingredients: null,
    allergens: null,
    tags: []
  },
  {
    id: "es-3",
    slug: "cream-kunafa",
    nameAr: "كنافة كريمة",
    nameEn: "Cream Kunafa",
    descriptionAr: null,
    descriptionEn: null,
    category: "eastern-sweets",
    price: 180.00,
    currency: "EGP",
    unitAr: "كيلو",
    unitEn: "kg",
    images: ["/assets/products/cream_kunafa.jpg"],
    featured: true,
    available: true,
    ingredients: null,
    allergens: null,
    tags: []
  },
  {
    id: "es-4",
    slug: "romoush-el-set",
    nameAr: "رموش الست",
    nameEn: "Romoush El Set",
    descriptionAr: null,
    descriptionEn: null,
    category: "eastern-sweets",
    price: 205.00,
    currency: "EGP",
    unitAr: "كيلو",
    unitEn: "kg",
    images: ["/assets/gallery/store-dessert-counter.png"],
    featured: false,
    available: true,
    ingredients: null,
    allergens: null,
    tags: []
  },
  {
    id: "es-5",
    slug: "mixed-nut-baklava",
    nameAr: "بقلاوة مشكلة مكسرات",
    nameEn: "Mixed Nut Baklava",
    descriptionAr: null,
    descriptionEn: null,
    category: "eastern-sweets",
    price: 360.00,
    currency: "EGP",
    unitAr: "كيلو",
    unitEn: "kg",
    images: ["/assets/products/mixed_baklava.jpg"],
    featured: true,
    available: true,
    ingredients: null,
    allergens: null,
    tags: []
  },
  {
    id: "es-6",
    slug: "mixed-eastern-sweets-platter",
    nameAr: "طبق حلويات شرقية مشكل",
    nameEn: "Mixed Eastern Sweets Platter",
    descriptionAr: null,
    descriptionEn: null,
    category: "eastern-sweets",
    price: 450.00,
    currency: "EGP",
    unitAr: "علبة دائرية",
    unitEn: "round box",
    images: ["/assets/gallery/store-dessert-counter.png"],
    featured: false,
    available: true,
    ingredients: null,
    allergens: null,
    tags: []
  }
];

export const categories = [
  {
    id: "eastern-sweets",
    nameAr: "حلويات شرقية",
    nameEn: "Eastern Sweets",
    image: "/assets/gallery/store-dessert-counter.png",
    descriptionAr: "تشكيلة من أفضل الحلويات الشرقية الأصيلة.",
    descriptionEn: "A selection of the best authentic Eastern sweets."
  },
  {
    id: "western-sweets",
    nameAr: "حلويات غربية",
    nameEn: "Western Sweets",
    image: "/assets/offers/offer-chocolate-cake.png",
    descriptionAr: "تشكيلة فاخرة من التورت والجاتوه والحلويات الغربية.",
    descriptionEn: "A premium selection of cakes, gateaux, and Western sweets."
  },
  {
    id: "kahk-and-biscuits",
    nameAr: "كحك وبسكوت",
    nameEn: "Kahk & Biscuits",
    image: "/assets/gallery/store-dessert-counter.png",
    descriptionAr: "كحك العيد والبسكويت بأنواعه بمذاق بيتي أصيل.",
    descriptionEn: "Eid Kahk and biscuits with an authentic homemade taste."
  },
  {
    id: "tortes-and-cakes",
    nameAr: "تورت وكيك",
    nameEn: "Tortes & Cakes",
    image: "/assets/offers/offer-chocolate-cake.png",
    descriptionAr: "للمناسبات السعيدة، نقدم تورت وكيك بتصميمات وطعم لا يقاوم.",
    descriptionEn: "For happy occasions, we offer tortes and cakes with irresistible taste and designs."
  },
  {
    id: "gateaux",
    nameAr: "جاتوه",
    nameEn: "Gateaux",
    image: "/assets/offers/offer-gateau-lux.png",
    descriptionAr: "تشكيلة من الجاتوه الطازج والمميز.",
    descriptionEn: "A selection of fresh and distinctive gateaux."
  },
  {
    id: "ice-cream",
    nameAr: "آيس كريم",
    nameEn: "Ice Cream",
    image: "/assets/gallery/store-dessert-counter.png",
    descriptionAr: "آيس كريم طبيعي بنكهات غنية ومنعشة.",
    descriptionEn: "Natural ice cream with rich and refreshing flavors."
  },
  {
    id: "coffee-and-drinks",
    nameAr: "قهوة ومشروبات",
    nameEn: "Coffee & Drinks",
    image: "/assets/gallery/store-dessert-counter.png",
    descriptionAr: "استمتع بقهوتك المفضلة مع الحلوى.",
    descriptionEn: "Enjoy your favorite coffee with dessert."
  },
  {
    id: "occasions-and-gifts",
    nameAr: "مناسبات وهدايا",
    nameEn: "Occasions & Gifts",
    image: "/assets/gallery/store-dessert-counter.png",
    descriptionAr: "تجهيز هدايا وحلويات لكل المناسبات السعيدة.",
    descriptionEn: "Preparation of gifts and sweets for all happy occasions."
  }
];
