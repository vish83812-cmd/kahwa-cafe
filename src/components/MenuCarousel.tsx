import React, { useState, useEffect, useRef } from 'react';
import { MenuItem } from '../types';
import { ChevronLeft, ChevronRight, Pause, Play, Sparkles, Coffee, ArrowRight, Eye } from 'lucide-react';
import { TiltCard } from './TiltCard';

interface MenuCarouselProps {
  items: MenuItem[];
  onSelectItem: (item: MenuItem) => void;
  onNavigateToFullMenu: () => void;
}

export const MenuCarousel: React.FC<MenuCarouselProps> = ({
  items,
  onSelectItem,
  onNavigateToFullMenu,
}) => {
  // Filter signature/popular items for carousel
  const carouselItems = items.filter(
    item => item.isSignature || item.isPopular || item.category === 'mojitos'
  ).slice(0, 8);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const total = carouselItems.length;

  const nextSlide = () => {
    setCurrentIndex(prev => (prev + 1) % total);
  };

  const prevSlide = () => {
    setCurrentIndex(prev => (prev - 1 + total) % total);
  };

  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        nextSlide();
      }, 3500);
    } else if (timerRef.current) {
      clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, currentIndex, total]);

  if (total === 0) return null;

  const activeItem = carouselItems[currentIndex];

  return (
    <div 
      className="relative w-full my-8 py-6 px-4"
      onMouseEnter={() => setIsPlaying(false)}
      onMouseLeave={() => setIsPlaying(true)}
    >
      {/* Top Carousel Header Eyebrow */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8 max-w-5xl mx-auto border-b border-[#c5a059]/20 pb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-[#2d1911] border border-[#c5a059] flex items-center justify-center text-[#c5a059]">
            <Sparkles className="w-4 h-4 animate-spin" style={{ animationDuration: '8s' }} />
          </div>
          <div>
            <span className="menu-tag block mb-0.5">Rotating Craft Showcase</span>
            <h3 className="serif text-xl sm:text-2xl text-white font-bold">Signature Highlights</h3>
          </div>
        </div>

        {/* Prev / Next Controls */}
        <div className="flex items-center gap-3">
          <button
            onClick={prevSlide}
            className="p-2.5 rounded-full glass-panel border border-[#c5a059]/30 text-[#eaddcf] hover:text-[#c5a059] hover:border-[#c5a059] transition-all cursor-pointer"
            title="Previous item"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <span className="text-xs font-mono font-bold text-[#c5a059] px-2">
            0{currentIndex + 1} / 0{total}
          </span>

          <button
            onClick={nextSlide}
            className="p-2.5 rounded-full glass-panel border border-[#c5a059]/30 text-[#eaddcf] hover:text-[#c5a059] hover:border-[#c5a059] transition-all cursor-pointer"
            title="Next item"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* 3D Carousel Stage */}
      <div className="relative max-w-6xl mx-auto h-[480px] sm:h-[420px] flex items-center justify-center overflow-hidden">
        {carouselItems.map((item, idx) => {
          // Calculate relative position to current index
          let offset = idx - currentIndex;
          if (offset < -total / 2) offset += total;
          if (offset > total / 2) offset -= total;

          const isActive = offset === 0;
          const isLeft = offset === -1;
          const isRight = offset === 1;
          const isVisible = Math.abs(offset) <= 2;

          if (!isVisible) return null;

          // Style parameters for 3D depth transform
          let translateX = '0%';
          let scale = 1;
          let zIndex = 30;
          let opacity = 1;
          let rotateY = 0;

          if (isLeft) {
            translateX = '-75%';
            scale = 0.82;
            zIndex = 20;
            opacity = 0.65;
            rotateY = 25;
          } else if (isRight) {
            translateX = '75%';
            scale = 0.82;
            zIndex = 20;
            opacity = 0.65;
            rotateY = -25;
          } else if (offset === -2) {
            translateX = '-130%';
            scale = 0.65;
            zIndex = 10;
            opacity = 0.25;
            rotateY = 40;
          } else if (offset === 2) {
            translateX = '130%';
            scale = 0.65;
            zIndex = 10;
            opacity = 0.25;
            rotateY = -40;
          }

          return (
            <div
              key={item.id}
              onClick={() => {
                if (isActive) {
                  onSelectItem(item);
                } else {
                  setCurrentIndex(idx);
                }
              }}
              style={{
                transform: `translateX(${translateX}) scale(${scale}) perspective(1000px) rotateY(${rotateY}deg)`,
                zIndex,
                opacity,
                transition: 'all 0.6s cubic-bezier(0.25, 1, 0.5, 1)',
              }}
              className={`absolute w-full max-w-md sm:max-w-lg cursor-pointer ${
                isActive ? 'pointer-events-auto' : 'pointer-events-auto'
              }`}
            >
              <TiltCard borderRadiusClass="rounded-3xl">
                <div className="relative h-56 sm:h-64 w-full overflow-hidden bg-[#1a0f0a]">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0502] via-[#0a0502]/40 to-transparent" />

                  {/* Top Badges */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                    <span className="menu-tag bg-[#0a0502]/80 backdrop-blur-md px-3 py-1">
                      {item.category.replace('-', ' ')}
                    </span>
                    <span className="text-sm font-mono font-bold text-[#c5a059] bg-[#0a0502]/90 backdrop-blur-md px-3 py-1 border border-[#c5a059]/40 rounded-full">
                      {item.price}
                    </span>
                  </div>

                  {isActive && (
                    <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-gold text-black text-[9px] uppercase font-bold tracking-widest px-3 py-1 shadow-lg">
                      Featured Today
                    </div>
                  )}
                </div>

                {/* Card Info Section */}
                <div className="p-6 bg-[#140e0a] space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="serif text-xl font-bold text-white group-hover:text-[#c5a059] transition-colors leading-tight">
                      {item.name}
                    </h4>
                  </div>

                  <p className="text-xs text-[#eaddcf]/75 leading-relaxed font-sans-clean line-clamp-2">
                    {item.description}
                  </p>

                  <div className="pt-3 border-t border-[#c5a059]/15 flex items-center justify-between text-xs">
                    <span className="text-[11px] text-[#c5a059] font-medium">
                      {item.flavorProfile ? item.flavorProfile.slice(0, 2).join(' • ') : 'Craft Specialty'}
                    </span>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectItem(item);
                      }}
                      className="px-4 py-2 bg-gold text-black text-xs font-bold uppercase tracking-wider rounded-full flex items-center gap-1.5 hover:brightness-110 transition-all cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Quick View</span>
                    </button>
                  </div>
                </div>
              </TiltCard>
            </div>
          );
        })}
      </div>

      {/* Pagination Dots */}
      <div className="flex items-center justify-center gap-2 mt-6">
        {carouselItems.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentIndex(i)}
            className={`transition-all cursor-pointer ${
              i === currentIndex
                ? 'w-8 h-2 bg-[#c5a059] rounded-full'
                : 'w-2 h-2 bg-[#c5a059]/30 hover:bg-[#c5a059]/60 rounded-full'
            }`}
            title={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      {/* Menu Navigation CTA */}
      <div className="mt-8 text-center">
        <button
          onClick={onNavigateToFullMenu}
          className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-[#c5a059] via-[#d4af37] to-[#b38f24] text-black text-xs font-bold uppercase tracking-widest rounded-full hover:brightness-110 hover:scale-105 transition-all shadow-2xl group cursor-pointer border border-[#c5a059]"
        >
          <Coffee className="w-4 h-4 text-black" />
          <span>Explore All Menu Selections</span>
          <ArrowRight className="w-4 h-4 text-black transition-transform group-hover:translate-x-1" />
        </button>
      </div>
    </div>
  );
};
