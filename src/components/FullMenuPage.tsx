import React, { useState, useMemo } from 'react';
import { MenuItem, MenuCategory } from '../types';
import { MENU_ITEMS, MENU_CATEGORIES } from '../data/menuData';
import { TiltCard } from './TiltCard';
import { ScrollReveal } from './ScrollReveal';
import { 
  Search, X, Coffee, Sparkles, Flame, GlassWater, CupSoda, 
  IceCream, Cake, ArrowLeft, ArrowUpRight, Filter, SlidersHorizontal, Calendar 
} from 'lucide-react';

interface FullMenuPageProps {
  onBackToHome: () => void;
  onSelectItem: (item: MenuItem) => void;
  onOpenReservation: () => void;
}

export const FullMenuPage: React.FC<FullMenuPageProps> = ({
  onBackToHome,
  onSelectItem,
  onOpenReservation,
}) => {
  const [activeCategory, setActiveCategory] = useState<MenuCategory | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<'default' | 'price-asc' | 'price-desc' | 'name'>('default');

  // Filter tags list
  const filterTags = [
    { label: 'All Items', value: null },
    { label: 'Signature Specialty', value: 'signature' },
    { label: '100% Raw Vegan', value: 'raw' },
    { label: 'Popular Choice', value: 'popular' },
    { label: 'Nutty & Creamy', value: 'nutty' },
    { label: 'Non-Alcoholic Mojito', value: 'mojito' },
  ];

  // Helper function to convert price string "$7.50" to float 7.50
  const parsePrice = (priceStr: string) => {
    return parseFloat(priceStr.replace(/[^0-9.]/g, '')) || 0;
  };

  const filteredItems = useMemo(() => {
    let result = [...MENU_ITEMS];

    // Category filter
    if (activeCategory !== 'all') {
      result = result.filter(item => item.category === activeCategory);
    }

    // Tag filter
    if (selectedTag) {
      if (selectedTag === 'signature') result = result.filter(item => item.isSignature);
      else if (selectedTag === 'raw') result = result.filter(item => item.isRaw);
      else if (selectedTag === 'popular') result = result.filter(item => item.isPopular);
      else if (selectedTag === 'nutty') result = result.filter(item => item.dietaryTags?.some(t => t.toLowerCase().includes('nutty')));
      else if (selectedTag === 'mojito') result = result.filter(item => item.category === 'mojitos');
    }

    // Search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      result = result.filter(
        item =>
          item.name.toLowerCase().includes(query) ||
          item.description.toLowerCase().includes(query) ||
          item.category.toLowerCase().includes(query) ||
          item.flavorProfile?.some(f => f.toLowerCase().includes(query)) ||
          item.dietaryTags?.some(d => d.toLowerCase().includes(query))
      );
    }

    // Sorting
    if (sortBy === 'price-asc') {
      result.sort((a, b) => parsePrice(a.price) - parsePrice(b.price));
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => parsePrice(b.price) - parsePrice(a.price));
    } else if (sortBy === 'name') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [activeCategory, searchQuery, selectedTag, sortBy]);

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

  return (
    <div className="min-h-screen bg-[#0a0502] text-[#eaddcf] pt-24 pb-20 px-4 sm:px-6 lg:px-8 relative selection:bg-[#c5a059] selection:text-black">
      
      {/* Background ambient lighting */}
      <div className="fixed top-1/4 left-0 w-[600px] h-[600px] bg-[#3d1a11]/30 rounded-full blur-[180px] pointer-events-none" />
      <div className="fixed bottom-1/4 right-0 w-[600px] h-[600px] bg-[#c5a059]/10 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 space-y-10">

        {/* Top Header Navigation Bar */}
        <ScrollReveal direction="down">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#c5a059]/20 pb-6">
            <button
              onClick={onBackToHome}
              className="px-5 py-2.5 border border-[#c5a059]/40 hover:border-[#c5a059] text-[#c5a059] hover:bg-[#c5a059]/10 hover:scale-105 active:scale-95 transition-all duration-300 rounded-full text-xs font-bold uppercase tracking-widest flex items-center gap-2 cursor-pointer shadow-lg"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Home</span>
            </button>

            <div className="text-center sm:text-right">
              <span className="menu-tag block mb-1">Full Menu Page</span>
              <h1 className="serif text-3xl sm:text-5xl font-bold text-white tracking-tight">
                Kahwa Raw Complete Menu
              </h1>
            </div>
          </div>
        </ScrollReveal>

        {/* Category Tabs Bar (Search & filters removed per requirement) */}
        <ScrollReveal delay={0.1}>
          <div className="glass-panel p-6 space-y-4 border border-[#c5a059]/25 rounded-3xl">
            <div className="flex items-center justify-between border-b border-[#c5a059]/15 pb-3">
              <span className="text-xs text-[#eaddcf]/70 font-mono">
                Showing <strong className="text-[#c5a059]">{filteredItems.length}</strong> items across all categories
              </span>
            </div>

            {/* Category Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
              <button
                onClick={() => setActiveCategory('all')}
                className={`px-5 py-2.5 text-xs font-bold uppercase tracking-widest whitespace-nowrap transition-all flex items-center gap-2 border rounded-full ${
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
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id as MenuCategory)}
                  className={`px-5 py-2.5 text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all flex items-center gap-2 border rounded-full ${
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

        {/* Menu Cards Grid with 3D Tilt & Rounded Edges */}
        {filteredItems.length === 0 ? (
          <ScrollReveal>
            <div className="text-center py-20 p-8 glass-panel border border-[#c5a059]/20">
              <p className="text-xl serif text-[#c5a059] mb-2">No menu items match your criteria.</p>
              <p className="text-xs text-[#eaddcf]/60 mb-6">Try clearing your search query or selecting a different filter.</p>
              <button
                onClick={() => {
                  setActiveCategory('all');
                  setSearchQuery('');
                  setSelectedTag(null);
                }}
                className="px-6 py-3 bg-gold text-black text-xs font-bold uppercase tracking-widest"
              >
                Reset All Filters
              </button>
            </div>
          </ScrollReveal>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredItems.map((item, idx) => (
              <ScrollReveal key={item.id} delay={(idx % 8) * 0.05}>
                <TiltCard
                  onClick={() => onSelectItem(item)}
                  borderRadiusClass="rounded-3xl"
                  scaleOnHover={1.04}
                  className="h-full"
                >
                  <div className="p-5 flex flex-col justify-between h-full space-y-4">
                    
                    {/* Thumbnail Image */}
                    <div className="relative h-48 w-full rounded-2xl overflow-hidden bg-[#1a0f0a]">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover object-center brightness-110 saturate-105 group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0502]/40 via-transparent to-transparent opacity-40" />

                      {/* Price Badge */}
                      <div className="absolute top-3 right-3 px-3 py-1 bg-[#0a0502]/90 backdrop-blur-md border border-[#c5a059]/50 text-xs font-mono font-bold text-[#c5a059] rounded-full">
                        {item.price}
                      </div>

                      {/* Dietary Badges */}
                      <div className="absolute top-3 left-3 flex flex-col gap-1">
                        {item.isSignature && (
                          <span className="px-2.5 py-0.5 bg-[#2d1911] border border-[#c5a059] text-[9px] font-bold text-[#c5a059] uppercase tracking-widest rounded-full">
                            Signature
                          </span>
                        )}
                        {item.isRaw && (
                          <span className="px-2.5 py-0.5 bg-[#1b2b10] border border-emerald-500 text-[9px] font-bold text-emerald-400 uppercase tracking-widest rounded-full">
                            100% Raw
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 space-y-2">
                      <span className="menu-tag block mb-0.5">{item.category.replace('-', ' ')}</span>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="serif text-lg font-bold text-white group-hover:text-[#c5a059] transition-colors leading-tight">
                          {item.name}
                        </h3>
                        <ArrowUpRight className="w-4 h-4 text-[#c5a059] opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                      </div>

                      <p className="text-xs text-[#eaddcf]/70 leading-relaxed font-sans-clean line-clamp-2">
                        {item.description}
                      </p>
                    </div>

                    {/* Footer Flavor Notes */}
                    <div className="pt-3 border-t border-[#c5a059]/15 flex items-center justify-between text-[11px] text-[#eaddcf]/60">
                      <span className="text-[#c5a059] font-medium truncate">
                        {item.flavorProfile ? item.flavorProfile[0] : 'Specialty Brew'}
                      </span>
                      <span className="text-[#c5a059] font-bold uppercase text-[10px] tracking-wider group-hover:underline">
                        Details &rarr;
                      </span>
                    </div>

                  </div>
                </TiltCard>
              </ScrollReveal>
            ))}
          </div>
        )}

        {/* Bottom Reservation CTA Banner */}
        <ScrollReveal>
          <div className="p-8 glass-panel border border-[#c5a059]/40 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
            <div>
              <span className="menu-tag block mb-1">Edmonton Lounge</span>
              <h3 className="serif text-2xl font-bold text-white">
                Reserve Your Table or Visit Kahwa Raw Cafe Tonight
              </h3>
              <p className="text-xs text-[#eaddcf]/70 mt-1">180 Mistatim Rd NW, Edmonton • Open Late Till 1:00 AM</p>
            </div>

            <div className="flex items-center gap-4">
              <button
                onClick={onOpenReservation}
                className="px-8 py-4 bg-gold text-black text-xs font-bold uppercase tracking-widest rounded-full hover:brightness-110 hover:scale-105 hover:-translate-y-0.5 active:scale-95 transition-all duration-300 flex items-center gap-2 cursor-pointer shadow-xl hover:shadow-[#c5a059]/40"
              >
                <Calendar className="w-4 h-4" />
                <span>Reserve Table</span>
              </button>

              <button
                onClick={onBackToHome}
                className="px-6 py-4 border border-[#c5a059] text-[#c5a059] text-xs font-bold uppercase tracking-widest rounded-full hover:bg-[#c5a059]/10 hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer shadow-lg"
              >
                Back to Top
              </button>
            </div>
          </div>
        </ScrollReveal>

      </div>
    </div>
  );
};
