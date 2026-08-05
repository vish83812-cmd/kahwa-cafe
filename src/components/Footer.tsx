import React from 'react';
import { Logo } from './Logo';
import { CAFE_INFO } from '../data/cafeData';
import { Phone, Mail, MapPin, Instagram, Heart, ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#070504] border-t border-[#281a12] text-[#a8988b] pt-16 pb-12 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[#281a12]">
          
          {/* Col 1: Brand & Tagline */}
          <div className="lg:col-span-2 space-y-4">
            <a href="#">
              <Logo size="lg" />
            </a>
            <p className="text-xs leading-relaxed max-w-sm text-[#a8988b] font-sans-clean mt-3">
              Edmonton's late-night Middle Eastern coffee & raw dessert sanctuary. Serving authentic saffron Karak Chai, signature Pistachio Lattes, and fresh muddled Mojitos across two spacious floors.
            </p>

            <div className="pt-2 flex items-center gap-3">
              <a
                href={CAFE_INFO.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-[#140e0a] border border-[#281a12] hover:border-[#d4af37] text-[#e8dfd8] hover:text-[#d4af37] flex items-center justify-center transition-all"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={`tel:${CAFE_INFO.phone}`}
                className="w-10 h-10 rounded-full bg-[#140e0a] border border-[#281a12] hover:border-[#d4af37] text-[#e8dfd8] hover:text-[#d4af37] flex items-center justify-center transition-all"
                aria-label="Phone"
              >
                <Phone className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${CAFE_INFO.email}`}
                className="w-10 h-10 rounded-full bg-[#140e0a] border border-[#281a12] hover:border-[#d4af37] text-[#e8dfd8] hover:text-[#d4af37] flex items-center justify-center transition-all"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#f2e6db] font-serif-luxury">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#about" className="hover:text-[#d4af37] transition-colors">Our Story</a></li>
              <li><a href="#menu" className="hover:text-[#d4af37] transition-colors">Full Interactive Menu</a></li>
              <li><a href="#gallery" className="hover:text-[#d4af37] transition-colors">Visual Gallery</a></li>
              <li><a href="#testimonials" className="hover:text-[#d4af37] transition-colors">Customer Reviews</a></li>
              <li><a href="#faq" className="hover:text-[#d4af37] transition-colors">Frequently Asked Questions</a></li>
              <li><a href="#reservation" className="hover:text-[#d4af37] transition-colors">Table Reservations</a></li>
            </ul>
          </div>

          {/* Col 3: Hours Summary */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#f2e6db] font-serif-luxury">
              Hours of Service
            </h4>
            <ul className="space-y-2 text-xs">
              <li className="text-[#e8dfd8]">Sun – Wed: <span className="text-[#d4af37]">8:00 AM – 12:00 AM</span></li>
              <li className="text-[#e8dfd8]">Thursday: <span className="text-[#d4af37]">8:00 AM – 12:30 AM</span></li>
              <li className="text-[#e8dfd8]">Fri – Sat: <span className="text-[#d4af37]">8:00 AM – 1:00 AM</span></li>
              <li className="text-[11px] text-[#a8988b] pt-2">Late night coffee & raw desserts served daily</li>
            </ul>
          </div>

          {/* Col 4: Location Contact */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#f2e6db] font-serif-luxury">
              Edmonton Cafe
            </h4>
            <div className="space-y-2 text-xs">
              <p className="flex items-start gap-2 text-[#e8dfd8]">
                <MapPin className="w-4 h-4 text-[#d4af37] shrink-0 mt-0.5" />
                <span>180 Mistatim Rd NW, Edmonton, AB T6V 0M8, Canada</span>
              </p>
              <p className="flex items-center gap-2 text-[#e8dfd8]">
                <Phone className="w-4 h-4 text-[#d4af37] shrink-0" />
                <a href={`tel:${CAFE_INFO.phone}`} className="hover:underline">{CAFE_INFO.phone}</a>
              </p>
              <p className="flex items-center gap-2 text-[#e8dfd8]">
                <Mail className="w-4 h-4 text-[#d4af37] shrink-0" />
                <a href={`mailto:${CAFE_INFO.email}`} className="hover:underline">{CAFE_INFO.email}</a>
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p className="text-[#a8988b]/80 text-center sm:text-left">
            © {new Date().getFullYear()} {CAFE_INFO.name}. All rights reserved. Craft Coffee & Raw Gastronomy in Edmonton.
          </p>

          <button
            onClick={scrollToTop}
            className="p-3 rounded-full bg-[#140e0a] border border-[#281a12] text-[#d4af37] hover:bg-[#d4af37] hover:text-[#0b0806] transition-all flex items-center gap-1.5 font-semibold"
            aria-label="Back to top"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};
