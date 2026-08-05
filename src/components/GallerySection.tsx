import React, { useState } from 'react';
import { GalleryItem } from '../types';
import { X, ZoomIn, Sparkles, AlertCircle, Heart, Calendar } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

interface GallerySectionProps {
  onOpenReservation?: () => void;
}

export const GallerySection: React.FC<GallerySectionProps> = ({ onOpenReservation }) => {
  const [activeItem, setActiveItem] = useState<(GalleryItem & { highlights?: string[]; details?: string; atmosphere?: string }) | null>(null);
  const [isSaved, setIsSaved] = useState(false);

  const galleryCards = [
    {
      id: 'gen-hero-bg',
      title: 'Karak Chai & Pistachio Latte Pour',
      category: 'drinks',
      image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=1200&q=80',
      caption: 'Traditional slow-simmered saffron Karak Chai infused with green cardamom pods alongside our signature cold-pressed Pistachio Latte.',
      atmosphere: 'Craft Beverage Bar',
      highlights: ['Green Cardamom & Saffron', 'House Roasted Pistachio', 'Served Hot & Cold'],
      details: 'Our signature beverage duo combines centuries-old Middle Eastern tea brewing techniques with modern specialty coffee extractions. Every pot of Karak Chai simmers for 45 minutes with freshly cracked cardamom pods, condensed milk, and Kashmiri saffron threads.'
    },
    {
      id: 'gen-space',
      title: 'Two-Story Architectural Lounge',
      category: 'space',
      image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=80',
      caption: 'Spacious two-floor sanctuary featuring custom velvet booths, warm brass lighting accents, and acoustic study nooks.',
      atmosphere: 'Main Sanctuary • 2 Floors',
      highlights: ['Open Late Till 1:00 AM', 'Plush Velvet Seating', 'High-Speed Wi-Fi'],
      details: 'Designed as Edmonton’s premier late-night third place. The main floor features an energetic espresso bar and communal lounge tables, while the upper gallery offers quiet velvet alcoves for evening meetings, reading, and deep work.'
    },
    {
      id: 'gen-drinks',
      title: 'Pistachio Cold Foam & Mango Berry Mojito',
      category: 'drinks',
      image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=1200&q=80',
      caption: 'Signature Iced Pistachio Latte topped with thick pistachio cold foam paired with a hand-muddled Alphonso Mango & Wild Berry Mojito.',
      atmosphere: 'Summer Signature Bar',
      highlights: ['100% Non-Alcoholic', 'Real Muddled Fruit', 'Organic Cream Foam'],
      details: 'Crafted with premium Alphonso mango puree, freshly muddled mint leaves, sparkling spring water, and wild blackberry syrup. Paired with our viral iced pistachio latte.'
    },
    {
      id: 'gen-bakery',
      title: 'Artisanal Bakery & Raw Cake Case',
      category: 'desserts',
      image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=1200&q=80',
      caption: 'Daily patisserie display showcasing organic raw vegan hazelnut slice cakes, pistachio croissants, and gluten-free tarts.',
      atmosphere: 'Patisserie Display Counter',
      highlights: ['100% Organic & Raw', 'Gluten-Free Selections', 'No Refined Sugar'],
      details: 'Our raw dessert case features plant-based creations made from activated nuts, Medjool dates, cold-pressed coconut oil, and raw dark cacao without any artificial sweeteners or white flour.'
    }
  ];

  return (
    <section id="gallery" className="relative py-24 px-4 sm:px-6 lg:px-8 bg-[#18110c]">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <ScrollReveal direction="left">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 menu-tag mb-3">
              <Sparkles className="w-4 h-4 text-[#c5a059]" />
              <span>Edmonton Atmosphere & Visual Craft</span>
              <Sparkles className="w-4 h-4 text-[#c5a059]" />
            </div>
            <h2 className="text-3xl sm:text-5xl serif font-bold text-white mb-3">
              Kahwa Raw Visual Experience
            </h2>
            <p className="text-sm sm:text-base text-[#eaddcf]/80 leading-relaxed font-sans-clean">
              Hover over any card for details or click to view complete lounge and craft details.
            </p>
          </div>
        </ScrollReveal>

        {/* 2 Above & 2 Below Layout (2x2 Grid) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-5xl mx-auto overflow-hidden">
          {galleryCards.map((item, idx) => (
            <ScrollReveal 
              key={item.id} 
              direction={idx % 2 === 0 ? 'right' : 'left'} 
              delay={idx * 0.08}
            >
              <div
                onClick={() => {
                  setIsSaved(false);
                  setActiveItem(item);
                }}
                className="relative h-96 w-full overflow-hidden rounded-3xl cursor-pointer border border-[#c5a059]/30 hover:border-[#c5a059] transition-all duration-300 group shadow-xl hover:shadow-2xl hover:scale-[1.02] bg-[#221710]"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover object-center brightness-105 saturate-105 group-hover:scale-105 transition-transform duration-500 ease-out"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />

                {/* Gradient Overlay for card contrast */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#18110c]/95 via-[#18110c]/50 to-transparent opacity-80 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300" />

                {/* Top Badge Overlay */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10 pointer-events-none">
                  <span className="px-3 py-1 rounded-full bg-[#18110c]/80 backdrop-blur-md border border-[#c5a059]/40 text-[10px] font-bold text-[#c5a059] uppercase tracking-widest shadow-lg">
                    {item.atmosphere}
                  </span>
                  <div className="p-2 rounded-full bg-[#18110c]/80 backdrop-blur-md border border-[#c5a059]/40 text-[#c5a059] opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300">
                    <ZoomIn className="w-4 h-4" />
                  </div>
                </div>

                {/* Info Content Overlay: Visible on mobile and on hover for desktop */}
                <div className="absolute inset-0 z-20 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-all duration-300 p-6 flex flex-col justify-end pointer-events-none transform translate-y-0 sm:translate-y-2 sm:group-hover:translate-y-0">
                  <div className="space-y-3">
                    <div>
                      <span className="menu-tag block mb-1 text-[#c5a059]">
                        KAHWA GALLERY
                      </span>
                      <h3 className="text-xl serif font-bold text-white leading-tight">
                        {item.title}
                      </h3>
                    </div>

                    <p className="text-xs text-[#eaddcf]/90 line-clamp-2 leading-relaxed font-sans-clean">
                      {item.caption}
                    </p>

                    {/* Highlights Chips on Hover */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {item.highlights?.map(tag => (
                        <span
                          key={tag}
                          className="px-2.5 py-0.5 rounded-full bg-[#382117]/90 border border-[#c5a059]/50 text-[9px] font-bold text-[#c5a059] uppercase tracking-wider"
                        >
                          ✨ {tag}
                        </span>
                      ))}
                    </div>

                    <div className="pt-2 border-t border-[#c5a059]/20 flex items-center justify-between text-[10px] text-[#c5a059] font-bold uppercase tracking-widest">
                      <span>Expand View & Details</span>
                      <span>&rarr;</span>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

      </div>

      {/* Modal matching the exact format of Menu Item Modal */}
      {activeItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#18110c]/90 backdrop-blur-xl animate-fade-in">
          {/* Single Unified Scrollable Card Container */}
          <div className="relative w-full max-w-2xl bg-[#221710] border border-[#d4af37]/50 rounded-3xl overflow-y-auto max-h-[88vh] sm:max-h-[90vh] shadow-2xl scrollbar-none">
            
            {/* Floating Close Button */}
            <button
              onClick={() => setActiveItem(null)}
              className="sticky top-4 right-4 ml-auto p-2.5 rounded-full bg-[#18110c]/90 border border-[#d4af37]/60 text-[#f2e6db] hover:text-[#d4af37] transition-all hover:rotate-90 z-30 shadow-2xl cursor-pointer flex items-center justify-center float-right mr-4"
              title="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Card Header Image - Part of the same scrollable flow */}
            <div className="relative w-full h-72 sm:h-96 overflow-hidden bg-[#18110c]">
              <img
                src={activeItem.image}
                alt={activeItem.title}
                className="w-full h-full object-cover object-center brightness-110"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#221710] via-transparent to-transparent opacity-90" />

              {/* Badges Overlay */}
              <div className="absolute bottom-4 left-6 right-6 flex flex-wrap items-center justify-between gap-2 z-10">
                <span className="px-3 py-1 rounded-full bg-[#2b0d10] border border-[#d4af37] text-[10px] font-bold text-[#d4af37] tracking-wider uppercase shadow-lg">
                  {activeItem.atmosphere}
                </span>
                <span className="text-xs font-mono font-bold text-[#d4af37] bg-[#18110c]/95 px-4 py-1 rounded-full border border-[#d4af37]/60 shadow-xl">
                  180 Mistatim Rd NW, Edmonton
                </span>
              </div>
            </div>

            {/* Details & Information Body - Directly below image in same scroll container */}
            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <h3 className="text-2xl sm:text-3xl font-serif-luxury font-bold text-[#f2e6db] mb-2">
                  {activeItem.title}
                </h3>
                <p className="text-sm text-[#eaddcf]/90 leading-relaxed font-sans-clean">
                  {activeItem.details || activeItem.caption}
                </p>
              </div>

              {/* Highlights & Experience Badges */}
              {activeItem.highlights && activeItem.highlights.length > 0 && (
                <div>
                  <p className="text-xs font-semibold text-[#d4af37] uppercase tracking-wider mb-2">
                    Lounge Highlights & Experience Notes
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {activeItem.highlights.map(h => (
                      <span
                        key={h}
                        className="px-3 py-1 rounded-lg bg-[#2d1911] border border-[#d4af37]/30 text-xs text-[#e8dfd8]"
                      >
                        ✨ {h}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Atmosphere Banner */}
              <div className="p-4 rounded-2xl bg-[#382117]/50 border border-[#d4af37]/30 flex items-start gap-3 text-xs text-[#eaddcf]/80">
                <AlertCircle className="w-4 h-4 text-[#d4af37] shrink-0 mt-0.5" />
                <p>
                  Experience this atmosphere live at our two-story Edmonton sanctuary (180 Mistatim Rd NW). Open late every day until 1:00 AM.
                </p>
              </div>

              {/* Action Bar inside the same card scroll flow */}
              <div className="pt-4 border-t border-[#d4af37]/20 flex items-center justify-between gap-4">
                <button
                  onClick={() => setIsSaved(!isSaved)}
                  className={`p-3.5 rounded-2xl border transition-all cursor-pointer ${
                    isSaved ? 'bg-[#382117] border-[#d4af37] text-[#d4af37]' : 'border-[#382117] text-[#eaddcf]/70 hover:text-[#d4af37]'
                  }`}
                  title="Save to favorites"
                >
                  <Heart className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} />
                </button>

                <button
                  onClick={() => {
                    setActiveItem(null);
                    if (onOpenReservation) onOpenReservation();
                  }}
                  className="flex-1 py-4 px-6 rounded-full bg-gradient-to-r from-[#d4af37] via-[#e0bc46] to-[#b38f24] hover:brightness-110 hover:scale-105 active:scale-95 text-[#0b0806] text-xs font-bold uppercase tracking-wider shadow-xl flex items-center justify-center gap-2 cursor-pointer transition-all duration-300"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Reserve Table To Experience ({activeItem.atmosphere})</span>
                </button>
              </div>
            </div>

          </div>
        </div>
      )}
    </section>
  );
};
