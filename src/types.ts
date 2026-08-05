export type MenuCategory = 
  | 'hot-drinks'
  | 'cold-drinks'
  | 'mojitos'
  | 'iced-teas'
  | 'milkshakes'
  | 'specialty-coffee'
  | 'bakery';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  price: string;
  description: string;
  isPopular?: boolean;
  isNew?: boolean;
  isSignature?: boolean;
  isRaw?: boolean;
  dietaryTags?: string[];
  flavorProfile?: string[];
  subOptions?: string[];
  image: string;
}

export interface Testimonial {
  id: string;
  author: string;
  role?: string;
  rating: number;
  quote: string;
  favoriteItem: string;
  date: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'space' | 'drinks' | 'desserts' | 'craft';
  image: string;
  aspectRatio?: '16:9' | '4:3' | '1:1';
  caption: string;
}

export interface ReservationData {
  name: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  guests: number;
  notes: string;
}
