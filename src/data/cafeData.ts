import { Testimonial, FAQItem, GalleryItem } from '../types';

export const CAFE_INFO = {
  name: 'Kahwa Raw Cafe',
  brandMark: 'KAHWA Raw',
  tagline: "Edmonton's Late-Night Middle Eastern Coffee & Raw Dessert Sanctuary",
  subTagline: "An elevated two-floor coffee lounge serving authentic Karak Chai, signature Pistachio Lattes, fresh Mojitos, and artisanal raw desserts until midnight & beyond.",
  address: '180 Mistatim Rd NW, Edmonton, AB T6V 0M8, Canada',
  phone: '+1 587-401-3212',
  email: 'Kahwarawcafe@gmail.com',
  instagram: 'https://www.instagram.com/kahwa.raw.cafe/?hl=en',
  googleMapsUrl: 'https://www.google.com/maps/place/Kahwa+Raw+Cafe/@53.60159,-113.5799764,17z/data=!4m15!1m8!3m7!1s0x53a02546f63209c1:0x79c4b4f2597ffe1e!2sKahwa+Raw+Cafe!8m2!3d53.60159!4d-113.5799764!10e9!16s%2Fg%2F11zk44mgds!3m5!1s0x53a02546f63209c1:0x79c4b4f2597ffe1e!8m2!3d53.60159!4d-113.5799764!16s%2Fg%2F11zk44mgds',
  lat: 53.60159,
  lng: -113.5799764,
  priceRange: '$10–20 per person',
  hours: [
    { days: 'Sunday – Wednesday', time: '8:00 AM – 12:00 AM (Midnight)' },
    { days: 'Thursday', time: '8:00 AM – 12:30 AM' },
    { days: 'Friday – Saturday', time: '8:00 AM – 1:00 AM' }
  ]
};

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1',
    author: 'Sara M.',
    role: 'Edmonton Local & Coffee Enthusiast',
    rating: 5,
    quote: 'The Pistachio Latte here is unmatched in Edmonton—rich, creamy, and actually tastes like real roasted pistachios rather than artificial syrup. The two-story space is gorgeous and quiet enough to get work done during the day, then turns into an incredible late-night hangout.',
    favoriteItem: 'Hot Pistachio Latte & Raw Ferrero Cake',
    date: '2 weeks ago'
  },
  {
    id: 't-2',
    author: 'David K.',
    role: 'Regular Visitor',
    rating: 5,
    quote: 'Finding a high-end cafe in Edmonton open past midnight with authentic Karak Chai felt like finding a hidden gem. The cardamom aroma hits you the moment you walk in. Paired with their raw pistachio tart, it is our go-to spot after dinner with friends.',
    favoriteItem: 'Authentic Karak Chai',
    date: '1 month ago'
  },
  {
    id: 't-3',
    author: 'Amina R.',
    role: 'Student & Creative Writer',
    rating: 5,
    quote: 'I study on the second floor almost every evening. The atmosphere is warm, the decor has this subtle luxury Middle Eastern aesthetic, and the staff remembers my name. Their Passion Fruit Mojito and Biscoff Shake are absolute top tier!',
    favoriteItem: 'Passion Fruit Mojito & Biscoff Shake',
    date: '3 weeks ago'
  },
  {
    id: 't-4',
    author: 'Marcus L.',
    role: 'Food Blogger & Traveler',
    rating: 5,
    quote: 'Kahwa Raw Cafe sets a new standard for specialty coffee spots in Alberta. The raw desserts are genuinely healthy without sacrificing an ounce of flavor—the Ferrero cake slice is rich, decadent, and refined sugar-free.',
    favoriteItem: 'Raw Ferrero Hazelnut Cake',
    date: '2 months ago'
  },
  {
    id: 't-5',
    author: 'Yusuf T.',
    role: 'Edmonton Tech Professional',
    rating: 5,
    quote: 'Spacious two floors, plenty of seating with outlets, fast Wi-Fi, and late night hours make this the best third place in the city. The Iced Bliss Matcha and fresh Pistachio Cream Croissants keep me energized!',
    favoriteItem: 'Iced Bliss Matcha',
    date: '1 week ago'
  }
];

export const FAQS: FAQItem[] = [
  {
    id: 'faq-reservations',
    category: 'Visiting',
    question: 'Do you take reservations or accept walk-ins?',
    answer: 'We welcome both walk-ins and table inquiries! While walk-ins are always welcome on both floors, you can submit a table reservation request via our online form or by calling +1 587-401-3212 for larger group gatherings.'
  },
  {
    id: 'faq-accessibility',
    category: 'Facility',
    question: 'Is Kahwa Raw Cafe wheelchair accessible?',
    answer: 'Yes! Our ground floor lounge, main ordering counter, entrance, restrooms, and accessible parking spaces are 100% barrier-free and fully accessible.'
  },
  {
    id: 'faq-dine-takeaway',
    category: 'Services',
    question: 'Do you offer dine-in and takeaway options?',
    answer: 'Yes, both! You can relax and enjoy your drinks and raw desserts in our two-story lounge, or order all beverages and pastries packaged to go.'
  },
  {
    id: 'faq-hours',
    category: 'Visiting',
    question: 'What are your operating hours?',
    answer: 'We are open late every single day! Sunday–Wednesday: 8:00 AM – 12:00 AM (Midnight) · Thursday: 8:00 AM – 12:30 AM · Friday & Saturday: 8:00 AM – 1:00 AM.'
  },
  {
    id: 'faq-parking',
    category: 'Facility',
    question: 'Is parking available near the cafe?',
    answer: 'Yes, we have generous free parking right outside our entrance at 180 Mistatim Rd NW, Edmonton, as well as adjacent visitor parking bays.'
  },
  {
    id: 'faq-payments',
    category: 'Payment',
    question: 'What payment methods do you accept?',
    answer: 'We accept all major credit cards (Visa, Mastercard, American Express), debit Interac, Apple Pay, Google Pay, and contactless NFC payments.'
  },
  {
    id: 'faq-working-groups',
    category: 'Experience',
    question: 'Is it good for working on laptops or group meetups?',
    answer: 'Absolutely! Our spacious two-story floor plan was designed with generous table seating, high-speed Wi-Fi, power outlets, and comfortable seating—making it ideal for studying, remote work, or evening group meetups.'
  },
  {
    id: 'faq-kids',
    category: 'Visiting',
    question: 'Is Kahwa Raw Cafe family and kid-friendly?',
    answer: 'Yes, families are warmly welcome! We offer non-caffeinated fruit smoothies, milkshakes, house iced teas, gourmet hot chocolate, and wholesome raw dessert treats that children love.'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Two-Floor Late Night Sanctuary',
    category: 'space',
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=80',
    caption: 'Our architectural two-level lounge illuminated by warm golden lights, designed for late-night coffee rituals.'
  },
  {
    id: 'gal-2',
    title: 'Signature Pistachio & Karak Artisanal Pour',
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=1200&q=80',
    caption: 'House-made pistachio praline latte crafted with freshly pulled espresso microfoam.'
  },
  {
    id: 'gal-3',
    title: 'Artisanal Raw Desserts & Pastry Showcase',
    category: 'desserts',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=1200&q=80',
    caption: '100% Raw vegan Ferrero hazelnut slice cakes and fresh double-baked pistachio croissants.'
  },
  {
    id: 'gal-4',
    title: 'Fresh Tropical Mojitos Collection',
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=1200&q=80',
    caption: 'Hand-muddled mint, squeezed lime, and natural fruit nectar served over crushed ice.'
  },
  {
    id: 'gal-5',
    title: 'Warm Middle Eastern Ambiance',
    category: 'space',
    image: 'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?auto=format&fit=crop&w=1200&q=80',
    caption: 'Cosy velvet seating corners and intricate brass accents offering an elevated third-place experience in Edmonton.'
  },
  {
    id: 'gal-6',
    title: 'Single-Origin Pour-Over Bar',
    category: 'craft',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=1200&q=80',
    caption: 'Precision V60 and Chemex brewing highlighting subtle floral and cacao notes.'
  }
];

export const INSTAGRAM_POSTS = [
  {
    id: 'ig-1',
    image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=800&q=80',
    likes: '1,420',
    comments: '88',
    caption: 'Sipping on our signature Pistachio Latte under the warm gold lights at Kahwa Raw. Open until 1 AM tonight! ✨☕ #EdmontonCafe #KahwaRaw #YEG'
  },
  {
    id: 'ig-2',
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=800&q=80',
    likes: '2,105',
    comments: '134',
    caption: 'Slow-simmered Karak Chai infused with saffron & cardamom pods. Nothing compares to this warmth on a crisp Edmonton evening. 🫖✨'
  },
  {
    id: 'ig-3',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80',
    likes: '1,890',
    comments: '92',
    caption: 'Raw Ferrero Hazelnut Cake—gluten-free, vegan, refined sugar-free, and 100% rich indulgence. 🍫🌰'
  },
  {
    id: 'ig-4',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80',
    likes: '1,630',
    comments: '76',
    caption: 'Muddled fresh mint and ripe Alphonso mango nectar. Meet our Mango Tropical Mojito! 🥭🍃'
  }
];

/**
 * Calculates whether Kahwa Raw Cafe is currently open in Edmonton time zone.
 */
export function getCafeStatus(): { isOpen: boolean; statusText: string; closingTime: string } {
  // Current Edmonton time approximation
  const now = new Date();
  const day = now.getDay(); // 0 = Sun, 1 = Mon, ..., 4 = Thu, 5 = Fri, 6 = Sat
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const currentTimeInMinutes = hours * 60 + minutes;

  // Open at 8:00 AM (480 minutes)
  const openMinutes = 8 * 60;

  // Closing times in minutes from midnight:
  // Sun-Wed: 24:00 (1440 min)
  // Thu: 00:30 next day (1470 min)
  // Fri-Sat: 01:00 next day (1500 min)
  let closeMinutes = 1440;
  let closingLabel = '12:00 AM Midnight';

  if (day === 4) { // Thursday
    closeMinutes = 1470; // 0:30 AM
    closingLabel = '12:30 AM';
  } else if (day === 5 || day === 6) { // Friday / Saturday
    closeMinutes = 1500; // 1:00 AM
    closingLabel = '1:00 AM';
  }

  // Handle late night hours past 00:00 (0..1 AM)
  let isOpen = false;
  if (currentTimeInMinutes >= openMinutes && currentTimeInMinutes < 1440) {
    isOpen = true;
  } else if (hours < 1 || (hours === 0 && minutes <= 30 && day === 4) || (hours <= 1 && (day === 5 || day === 6))) {
    isOpen = true;
  }

  return {
    isOpen,
    statusText: isOpen ? 'Open Now · Open Late' : 'Closed Now · Opens at 8:00 AM',
    closingTime: closingLabel
  };
}
