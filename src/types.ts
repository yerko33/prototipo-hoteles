export type RoomCategory = 'suite' | 'cabanas' | 'familiar' | 'premium' | (string & {});

export interface RoomType {
  id: string;
  slug: string;
  label: string;
  description?: string;
  sortOrder?: number;
}

export interface Accommodation {
  id: string;
  slug: string;
  title: string;
  category: RoomCategory;
  categoryLabel: string;
  shortDesc: string;
  fullDesc: string;
  capacity: string;
  maxGuests: number;
  sizeSqm: number;
  bedType: string;
  priceClp: number;
  priceUsd: number;
  equipment: string[];
  badge?: string;
  images: string[];
  viewType: string;
  available?: boolean;
  availableCount?: number;
}

export interface ExtraExperience {
  id: string;
  title: string;
  desc: string;
  priceClp: number;
  priceUsd: number;
  iconName: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  desc: string;
  extendedDesc: string;
  schedule: string;
  priceNote?: string;
  image: string;
  features: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'todas' | 'alojamientos' | 'entorno' | 'spa' | 'gastronomia';
  url: string;
  aspectRatio: 'sq' | 'wide' | 'tall';
}

export interface Testimonial {
  id: string;
  author: string;
  location: string;
  rating: number;
  text: string;
  date: string;
  accommodationTitle: string;
}

export interface BookingState {
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  guests: number;
  selectedRoomId: string;
  selectedExtras: string[];
  step: number;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  guestCountry: string;
  specialRequests: string;
}
