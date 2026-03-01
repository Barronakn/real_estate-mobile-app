export type House = {
  id: string;
  title: string;
  city: string;
  neighborhood: string;
  pricePerMonth: number;
  beds: number;
  baths: number;
  areaM2: number;
  image: string;
  images: string[];
  rating: number;
  description: string;
  amenities: string[];
  category: string;
};

export const CATEGORIES = [
  {
    id: "jardin",
    title: "Jardin",
    image:
      "https://images.unsplash.com/photo-1449844908441-8829872d2607?q=80&w=1400&auto=format&fit=crop",
  },
  {
    id: "piscine",
    title: "Piscine",
    image:
      "https://images.unsplash.com/photo-1502005097973-6a7082348e28?q=80&w=1400&auto=format&fit=crop",
  },
  {
    id: "urbain",
    title: "Urbain",
    image:
      "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?q=80&w=1400&auto=format&fit=crop",
  },
  {
    id: "famille",
    title: "Famille",
    image:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1400&auto=format&fit=crop",
  },
  {
    id: "mer",
    title: "Vue mer",
    image:
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=1400&auto=format&fit=crop",
  },
];

export const HOUSES: House[] = [
  {
    id: "1",
    title: "Maison lumineuse avec jardin",
    city: "Paris",
    neighborhood: "Montreuil",
    pricePerMonth: 1850,
    beds: 3,
    baths: 2,
    areaM2: 92,
    image:
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=1400&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1400&auto=format&fit=crop",
    ],
    rating: 4.7,
    description:
      "Maison moderne proche des commerces, cuisine ouverte et grand séjour.",
    amenities: ["Jardin", "Parking", "Fibre", "Animaux OK"],
    category: "jardin",
  },
  {
    id: "2",
    title: "Villa avec piscine",
    city: "Nice",
    neighborhood: "Cimiez",
    pricePerMonth: 3200,
    beds: 4,
    baths: 3,
    areaM2: 140,
    image:
      "https://images.unsplash.com/photo-1502005097973-6a7082348e28?q=80&w=1400&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1502005097973-6a7082348e28?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1449844908441-8829872d2607?q=80&w=1400&auto=format&fit=crop",
    ],
    rating: 4.9,
    description:
      "Vue dégagée, terrasse plein sud, piscine privative et espaces lumineux.",
    amenities: ["Piscine", "Terrasse", "Garage", "Climatisation"],
    category: "piscine",
  },
  {
    id: "3",
    title: "Maison de ville rénovée",
    city: "Lyon",
    neighborhood: "Croix-Rousse",
    pricePerMonth: 2100,
    beds: 3,
    baths: 2,
    areaM2: 105,
    image:
      "https://images.unsplash.com/photo-1449844908441-8829872d2607?q=80&w=1400&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1449844908441-8829872d2607?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1502005097973-6a7082348e28?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?q=80&w=1400&auto=format&fit=crop",
    ],
    rating: 4.5,
    description:
      "Rénovation récente, parquet, cuisine équipée et cave spacieuse.",
    amenities: ["Balcon", "Cave", "Transports proches"],
    category: "urbain",
  },
  {
    id: "4",
    title: "Maison familiale calme",
    city: "Bordeaux",
    neighborhood: "Caudéran",
    pricePerMonth: 1950,
    beds: 4,
    baths: 2,
    areaM2: 120,
    image:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1400&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1449844908441-8829872d2607?q=80&w=1400&auto=format&fit=crop",
    ],
    rating: 4.6,
    description:
      "Quartier résidentiel, grande pièce de vie et jardin arboré.",
    amenities: ["Jardin", "Cave", "Proche écoles"],
    category: "famille",
  },
  {
    id: "5",
    title: "Maison cosy avec terrasse",
    city: "Nantes",
    neighborhood: "Chantenay",
    pricePerMonth: 1550,
    beds: 2,
    baths: 1,
    areaM2: 78,
    image:
      "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?q=80&w=1400&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1502005097973-6a7082348e28?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1400&auto=format&fit=crop",
    ],
    rating: 4.4,
    description:
      "Ambiance chaleureuse, terrasse bois et cuisine aménagée.",
    amenities: ["Terrasse", "Rangements", "Bus à 2 min"],
    category: "urbain",
  },
  {
    id: "6",
    title: "Maison contemporaine",
    city: "Marseille",
    neighborhood: "Roucas",
    pricePerMonth: 2700,
    beds: 4,
    baths: 2,
    areaM2: 130,
    image:
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=1400&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1502005097973-6a7082348e28?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=1400&auto=format&fit=crop",
    ],
    rating: 4.8,
    description:
      "Vue mer, grandes baies vitrées et terrasse panoramique.",
    amenities: ["Vue mer", "Terrasse", "Clim"],
    category: "mer",
  },
  {
    id: "7",
    title: "Maison avec patio",
    city: "Toulouse",
    neighborhood: "Carmes",
    pricePerMonth: 1750,
    beds: 2,
    baths: 2,
    areaM2: 88,
    image:
      "https://images.unsplash.com/photo-1512915922686-57c11dde9b6b?q=80&w=1400&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1512915922686-57c11dde9b6b?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1449844908441-8829872d2607?q=80&w=1400&auto=format&fit=crop",
    ],
    rating: 4.3,
    description:
      "Patio intérieur, cuisine équipée et espace bureau.",
    amenities: ["Patio", "Bureau", "Cave"],
    category: "urbain",
  },
  {
    id: "8",
    title: "Longère rénovée",
    city: "Rennes",
    neighborhood: "Saint-Martin",
    pricePerMonth: 1900,
    beds: 3,
    baths: 2,
    areaM2: 110,
    image:
      "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?q=80&w=1400&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=1400&auto=format&fit=crop",
    ],
    rating: 4.2,
    description:
      "Ambiance campagne chic, cheminée et jardin arboré.",
    amenities: ["Cheminée", "Jardin", "Parking"],
    category: "famille",
  },
];
