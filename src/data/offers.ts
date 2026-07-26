export interface Offer {
  id: string;
  titleAr: string;
  titleEn: string;
  image: string;
  featured: boolean;
}

export const offers: Offer[] = [
  {
    id: "offer-gateau-campaign",
    titleAr: "حملة الجاتوه المميزة",
    titleEn: "Special Gateau Campaign",
    image: "/assets/offers/offer-gateau-campaign.png",
    featured: true
  },
  {
    id: "offer-weekly-products",
    titleAr: "عروض الأسبوع",
    titleEn: "Weekly Offers",
    image: "/assets/offers/offer-weekly-products.png",
    featured: true
  },
  {
    id: "offer-chocolate-cake",
    titleAr: "عرض تورتة الشوكولاتة",
    titleEn: "Chocolate Cake Offer",
    image: "/assets/offers/offer-chocolate-cake.png",
    featured: false
  },
  {
    id: "offer-fruit-dessert",
    titleAr: "عرض حلويات الفواكه",
    titleEn: "Fruit Dessert Offer",
    image: "/assets/offers/offer-fruit-dessert.png",
    featured: false
  },
  {
    id: "offer-gateau-lux",
    titleAr: "عرض جاتوه لوكس",
    titleEn: "Gateau Lux Offer",
    image: "/assets/offers/offer-gateau-lux.png",
    featured: false
  },
  {
    id: "offer-rice-pudding",
    titleAr: "عرض الأرز باللبن",
    titleEn: "Rice Pudding Offer",
    image: "/assets/offers/offer-rice-pudding.png",
    featured: false
  }
];
