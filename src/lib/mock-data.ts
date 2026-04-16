export type ListingStatus = "LIVE" | "UNDER_REVIEW" | "REJECTED" | "EXPIRED";

export type Listing = {
  id: string;
  title: string;
  pricePerYear: number;
  paymentTerms: string;
  state: string;
  lga: string;
  neighborhood: string;
  bedrooms: number;
  bathrooms: number;
  floor: string;
  sizeSqm: number;
  apartmentType: string;
  furnished: boolean;
  amenities: string[];
  availableFrom: string;
  image: string;
  gallery: string[];
  description: string;
  contactPhone: string;
  contactWhatsapp: string;
  featured: boolean;
  verified: boolean;
  responseRate: number;
  status: ListingStatus;
  agentId: string;
  createdAt: string;
};

export type Agent = {
  id: string;
  name: string;
  avatar: string;
  phone: string;
  whatsapp: string;
  rating: number;
  totalReviews: number;
  verified: boolean;
  memberSince: string;
  totalListings: number;
  bio: string;
};

export const agents: Agent[] = [
  {
    id: "agt-001",
    name: "Chinaza Okafor",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
    phone: "+234 803 111 2299",
    whatsapp: "2348031112299",
    rating: 4.8,
    totalReviews: 51,
    verified: true,
    memberSince: "2023-06-18",
    totalListings: 13,
    bio: "I help families and young professionals find clean, fairly-priced rentals across Lagos Island."
  },
  {
    id: "agt-002",
    name: "Tunde Balogun",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
    phone: "+234 809 222 7788",
    whatsapp: "2348092227788",
    rating: 4.5,
    totalReviews: 28,
    verified: true,
    memberSince: "2024-02-10",
    totalListings: 7,
    bio: "Specialized in budget-friendly apartments around Yaba, Surulere, and mainland Lagos."
  }
];

export const listings: Listing[] = [
  {
    id: "lst-1001",
    title: "Bright 2-Bed Flat in Lekki Phase 1",
    pricePerYear: 4500000,
    paymentTerms: "Per year (2 years upfront)",
    state: "Lagos",
    lga: "Eti-Osa",
    neighborhood: "Lekki Phase 1",
    bedrooms: 2,
    bathrooms: 2,
    floor: "2nd Floor",
    sizeSqm: 135,
    apartmentType: "2 Bedroom Flat",
    furnished: false,
    amenities: ["Water", "Light", "Security", "Parking", "Generator"],
    availableFrom: "2026-04-12",
    image:
      "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80"
    ],
    description:
      "Spacious living room, fitted kitchen, dedicated parking, and constant water supply. Good road access and close to major supermarkets.",
    contactPhone: "+234 803 111 2299",
    contactWhatsapp: "2348031112299",
    featured: true,
    verified: true,
    responseRate: 92,
    status: "LIVE",
    agentId: "agt-001",
    createdAt: "2026-04-06"
  },
  {
    id: "lst-1002",
    title: "Modern Self-Contain in Yaba",
    pricePerYear: 1500000,
    paymentTerms: "Per year",
    state: "Lagos",
    lga: "Yaba",
    neighborhood: "Sabo",
    bedrooms: 1,
    bathrooms: 1,
    floor: "Ground Floor",
    sizeSqm: 40,
    apartmentType: "Self Contain",
    furnished: true,
    amenities: ["Water", "Light", "Security"],
    availableFrom: "2026-04-18",
    image:
      "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80"
    ],
    description:
      "Compact and secure self-contain ideal for students or young professionals. Includes prepaid meter and fitted wardrobe.",
    contactPhone: "+234 809 222 7788",
    contactWhatsapp: "2348092227788",
    featured: false,
    verified: true,
    responseRate: 86,
    status: "LIVE",
    agentId: "agt-002",
    createdAt: "2026-02-20"
  },
  {
    id: "lst-1003",
    title: "3-Bed Duplex in Gwarinpa",
    pricePerYear: 3800000,
    paymentTerms: "Per year (2 years upfront)",
    state: "FCT Abuja",
    lga: "Gwarinpa",
    neighborhood: "3rd Avenue",
    bedrooms: 3,
    bathrooms: 3,
    floor: "Duplex",
    sizeSqm: 210,
    apartmentType: "Duplex",
    furnished: false,
    amenities: ["Water", "Light", "Security", "Parking"],
    availableFrom: "2026-05-01",
    image:
      "https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&w=1200&q=80"
    ],
    description:
      "Family-friendly duplex in a secure estate with ample parking and steady electricity. Service charge applies.",
    contactPhone: "+234 803 111 2299",
    contactWhatsapp: "2348031112299",
    featured: true,
    verified: false,
    responseRate: 75,
    status: "UNDER_REVIEW",
    agentId: "agt-001",
    createdAt: "2026-04-07"
  }
];

export const states = ["Lagos", "FCT Abuja", "Ogun", "Rivers"];

export const apartmentTypes = [
  "Self Contain",
  "1 Bedroom Flat",
  "2 Bedroom Flat",
  "3 Bedroom Flat",
  "Duplex"
];
