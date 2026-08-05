import React, { useState, useMemo } from 'react';
import { MENU_ITEMS, MENU_CATEGORIES } from '../data/menuData';
import { MenuItem, MenuCategory } from '../types';
import { ItemModal } from './ItemModal';
import { MenuCarousel } from './MenuCarousel';
import { TiltCard } from './TiltCard';
import { ScrollReveal } from './ScrollReveal';
import { Flame, Sparkles, GlassWater, CupSoda, IceCream, Coffee, Cake, ArrowUpRight, ArrowRight, ChevronDown } from 'lucide-react';

interface MenuSectionProps {
  onOpenReservation: () => void;
  onNavigateToFullMenu: () => void;
}

export const MenuSection: React.FC<MenuSectionProps> = ({ 
  onOpenReservation, 
  onNavigateToFullMenu 
}) => {
  const [activeCategory, setActiveCategory] = useState<MenuCategory | 'all'>('all');
  const [visibleCount, setVisibleCount] = useState<number>(6);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);

  // Icon mapping for categories
  const getCategoryIcon = (catId: string) => {
    switch (catId) {
      case 'hot-drinks': return <Flame className="w-4 h-4" />;
      case 'cold-drinks': return <Sparkles className="w-4 h-4" />;
      case 'mojitos': return <GlassWater className="w-4 h-4" />;
      case 'iced-teas': return <CupSoda className="w-4 h-4" />;
      case 'milkshakes': return <IceCream className="w-4 h-4" />;
      case 'specialty-coffee': return <Coffee className="w-4 h-4" />;
      case 'bakery': return <Cake className="w-4 h-4" />;
      default: return <Coffee className="w-4 h-4" />;
    }
  };

  // Filtered menu logic
  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter(item => {
      return activeCategory === 'all' || item.category === activeCategory;
    });
  }, [activeCategory]);

  const displayedItems = useMemo(() => {
    return filteredItems.slice(0, visibleCount);
  }, [filteredItems, visibleCount]);

  const handleCategorySelect = (catId: MenuCategory | 'all') => {
    setActiveCategory(catId);
    setVisibleCount(6); // Keep section compact and non-scrollable
  };

  return (
    <section id="menu" className="relative py-20 px-4 sm:px-6 lg:px-8 bg-[#0a0502]">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#3d1a11]/20 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 space-y-10">
        
        {/* Header Section */}
        <ScrollReveal direction="right">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 menu-tag mb-3">
              <span className="w-6 h-[1px] bg-[#c5a059]" />
              <span>Artisanal Coffee & Gastronomy</span>
              <span className="w-6 h-[1px] bg-[#c5a059]" />
            </div>
            <h2 className="text-3xl sm:text-5xl serif font-bold text-white mb-4">
              The Kahwa Raw Menu
            </h2>
            <p className="text-sm sm:text-base text-[#eaddcf]/80 leading-relaxed font-sans-clean">
              Explore our handcrafted lineup of saffron Karak Chai, signature Pistachio Lattes, fresh muddled Mojito collections, and artisanal raw vegan cakes.
            </p>
          </div>
        </ScrollReveal>

        {/* Feature 1: 3D Rotating Photo Carousel Effect */}
        <ScrollReveal direction="left" delay={0.1}>
          <MenuCarousel
            items={MENU_ITEMS}
            onSelectItem={(item) => setSelectedItem(item)}
            onNavigateToFullMenu={onNavigateToFullMenu}
          />
        </ScrollReveal>

        {/* Category Tabs Bar - Filter in place without scrolling away or page jump */}
        <ScrollReveal direction="right" delay={0.15}>
          <div className="pt-6 border-t border-[#c5a059]/15">
            <div className="flex items-center justify-center gap-2 overflow-x-auto pb-3 scrollbar-none flex-wrap sm:flex-nowrap">
              <button
                type="button"
                onClick={() => handleCategorySelect('all')}
                className={`px-5 py-2.5 text-xs font-bold uppercase tracking-widest whitespace-nowrap transition-all flex items-center gap-2 border rounded-full cursor-pointer ${
                  activeCategory === 'all'
                    ? 'bg-gold text-black border-gold shadow-lg'
                    : 'glass-panel border-[#c5a059]/20 text-[#eaddcf]/80 hover:text-white hover:border-[#c5a059]'
                }`}
              >
                <Coffee className="w-4 h-4" />
                <span>All Categories ({MENU_ITEMS.length})</span>
              </button>

              {MENU_CATEGORIES.map(cat => (
                <button
                  type="button"
                  key={cat.id}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    handleCategorySelect(cat.id as MenuCategory);
                  }}
                  className={`px-5 py-2.5 text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all flex items-center gap-2 border rounded-full cursor-pointer ${
                    activeCategory === cat.id
                      ? 'bg-[#2d1911] border-[#c5a059] text-[#c5a059] shadow-xl'
                      : 'glass-panel border-[#c5a059]/20 text-[#eaddcf]/80 hover:text-[#c5a059] hover:border-[#c5a059]/50'
                  }`}
                >
                  {getCategoryIcon(cat.id)}
                  <span>{cat.name} ({cat.count})</span>
                </button>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* Menu Cards Grid - Compact 6 Cards Max */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 overflow-hidden">
          {displayedItems.map((item, idx) => (
            <ScrollReveal 
              key={item.id} 
              direction="up" 
              delay={(idx % 6) * 0.05}
            >
              <TiltCard
                onClick={() => setSelectedItem(item)}
                borderRadiusClass="rounded-3xl"
                scaleOnHover={1.03}
                className="h-full"
              >
                <div className="p-5 flex flex-col justify-between h-full space-y-4">
                  <div>
                    {/* Card Thumbnail Container - Brighter, Lighter Image */}
                    <div className="relative h-48 w-full rounded-2xl overflow-hidden mb-4 bg-[#1a0f0a]">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover object-center brightness-110 saturate-105 group-hover:scale-110 transition-transform duration-700 ease-out"
                        loading="lazy"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0502]/40 via-transparent to-transparent opacity-40" />

                      {/* Price Badge */}
                      <div className="absolute top-3 right-3 px-3 py-1 bg-[#0a0502]/90 backdrop-blur-md border border-[#c5a059]/50 text-xs font-mono font-bold text-[#c5a059] rounded-full shadow-lg">
                        {item.price}
                      </div>

                      {/* Special Feature Badges */}
                      <div className="absolute top-3 left-3 flex flex-col gap-1">
                        {item.isSignature && (
                          <span className="px-2.5 py-0.5 bg-[#2d1911] border border-[#c5a059] text-[9px] font-bold text-[#c5a059] uppercase tracking-widest shadow-md rounded-full">
                            Signature
                          </span>
                        )}
                        {item.isRaw && (
                          <span className="px-2.5 py-0.5 bg-[#1b2b10] border border-emerald-500 text-[9px] font-bold text-emerald-400 uppercase tracking-widest shadow-md rounded-full">
                            100% Raw
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Title & Category */}
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div>
                        <span className="menu-tag block mb-0.5">{item.category.replace('-', ' ')}</span>
                        <h3 className="text-lg serif font-bold text-white group-hover:text-[#c5a059] transition-colors leading-tight">
                          {item.name}
                        </h3>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-[#c5a059] opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                    </div>

                    {/* Description */}
                    <p className="text-xs text-[#eaddcf]/80 leading-relaxed line-clamp-2 mb-4 font-sans-clean">
                      {item.description}
                    </p>
                  </div>

                  {/* Footer Notes & Action */}
                  <div className="pt-3 border-t border-[#c5a059]/15 flex items-center justify-between text-[11px] text-[#eaddcf]/60">
                    <div className="flex items-center gap-1.5 overflow-hidden">
                      {item.flavorProfile && item.flavorProfile[0] && (
                        <span className="text-[#c5a059] font-medium truncate">
                          • {item.flavorProfile[0]}
                        </span>
                      )}
                    </div>

                    <span className="text-[#c5a059] font-bold uppercase tracking-wider text-[10px] group-hover:underline flex items-center gap-1">
                      Details &rarr;
                    </span>
                  </div>
                </div>
              </TiltCard>
            </ScrollReveal>
          ))}
        </div>

        {/* Compact View Action Bar - Keep home page clean and non-scrollable */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          {visibleCount < filteredItems.length && (
            <button
              type="button"
              onClick={() => setVisibleCount(prev => prev + 6)}
              className="px-6 py-3 bg-[#2d1911] border border-[#c5a059] text-xs font-bold uppercase text-[#c5a059] tracking-wider rounded-full hover:bg-[#c5a059] hover:text-black transition-all flex items-center gap-2 cursor-pointer shadow-lg"
            >
              <span>Load More {activeCategory === 'all' ? 'Items' : activeCategory.replace('-', ' ')}</span>
              <ChevronDown className="w-4 h-4" />
            </button>
          )}

          <button
            type="button"
            onClick={onNavigateToFullMenu}
            className="px-8 py-3.5 bg-gradient-to-r from-[#c5a059] via-[#d4af37] to-[#b38f24] text-black text-xs font-bold uppercase tracking-widest rounded-full hover:brightness-110 hover:scale-105 hover:-translate-y-0.5 active:scale-95 transition-all duration-300 flex items-center gap-2 cursor-pointer shadow-xl hover:shadow-[#c5a059]/40"
          >
            <Coffee className="w-4 h-4" />
            <span>Open Dedicated Full Menu Page ({MENU_ITEMS.length})</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>

      {/* Item Detail Modal Overlay */}
      <ItemModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
        onSelectReservation={onOpenReservation}
      />
    </section>
  );
};
