export interface Branch {
  id: string;
  nameAr: string;
  nameEn: string;
  addressAr: string | null;
  addressEn: string | null;
  phone: string | null;
  mapUrl: string | null;
}

export const branches: Branch[] = [
  {
    id: "downtown-mall",
    nameAr: "مول داون تاون",
    nameEn: "Downtown Mall",
    addressAr: "مول داون تاون، شارع طه حسين، الظهير الصحراوي لمدينة السادات، محافظة المنوفية، مدينة السادات، مصر، 32897",
    addressEn: "Downtown Mall, Taha Hussein St, Sadat City Desert Hinterland, Monufia Governorate, Sadat City, Egypt, 32897",
    phone: "01018588860",
    mapUrl: "https://maps.google.com/?q=Downtown+Mall+Sadat+City", // Placeholder map query
  },
  {
    id: "elsalam-mall",
    nameAr: "مول السلام",
    nameEn: "El Salam Mall",
    addressAr: null,
    addressEn: null,
    phone: null,
    mapUrl: null,
  },
  {
    id: "dar-misr-mall",
    nameAr: "مول دار مصر",
    nameEn: "Dar Misr Mall",
    addressAr: null,
    addressEn: null,
    phone: null,
    mapUrl: null,
  }
];
