import React, { useState, useEffect, useRef } from 'react';
import { TESTIMONIALS } from '../data/cafeData';
import { Star, Quote, ChevronLeft, ChevronRight, Pause, Play, Heart, Award, Sparkles } from 'lucide-react';
import { TiltCard } from './TiltCard';

export const TestimonialsSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const total = TESTIMONIALS.length;

  const reviewImages = [
    'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=800&q=80'
  ];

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
      }, 4000);
    } else if (timerRef.current) {
      clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, currentIndex, total]);

  return (
    <section id="testimonials" className="relative py-24 px-4 sm:px-6 lg:px-8 bg-[#0b0806] overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-[#2b0d10]/30 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-[#d4af37] mb-3">
            <span className="w-6 h-[1px] bg-[#d4af37]" />
            <span>Community Love & Reviews</span>
            <span className="w-6 h-[1px] bg-[#d4af37]" />
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif-luxury font-bold text-[#f2e6db] mb-4">
            Words From Our Regulars
          </h2>
          <p className="text-sm sm:text-base text-[#a8988b] leading-relaxed font-sans-clean">
            Hear why coffee enthusiasts, late-night studiers, and dessert lovers in Edmonton call Kahwa Raw Cafe their favorite third place.
          </p>

          {/* Rating Summary Badge */}
          <div className="mt-6 inline-flex items-center gap-3 px-5 py-2.5 rounded-full glass-card border border-[#d4af37]/30">
            <div className="flex text-[#d4af37]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>
            <span className="text-xs font-bold text-[#f2e6db]">4.9 / 5.0 Rating</span>
            <span className="text-xs text-[#a8988b]">· Edmonton Coffee Sanctuary</span>
          </div>
        </div>

        {/* Carousel Top Controls Bar */}
        <div className="flex items-center justify-between max-w-4xl mx-auto mb-6 px-4">
          <div className="text-xs font-mono font-bold text-[#d4af37]">
            Review 0{currentIndex + 1} / 0{total}
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={prevSlide}
              className="p-2.5 rounded-full glass-card border border-[#d4af37]/30 text-[#e8dfd8] hover:text-[#d4af37] transition-all cursor-pointer"
              title="Previous review"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              onClick={nextSlide}
              className="p-2.5 rounded-full glass-card border border-[#d4af37]/30 text-[#e8dfd8] hover:text-[#d4af37] transition-all cursor-pointer"
              title="Next review"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* 3D Rotating Reviews Carousel Stage */}
        <div 
          className="relative max-w-5xl mx-auto h-[480px] sm:h-[420px] flex items-center justify-center overflow-hidden"
          onMouseEnter={() => setIsPlaying(false)}
          onMouseLeave={() => setIsPlaying(true)}
        >
          {TESTIMONIALS.map((t, idx) => {
            let offset = idx - currentIndex;
            if (offset < -total / 2) offset += total;
            if (offset > total / 2) offset -= total;

            const isActive = offset === 0;
            const isLeft = offset === -1;
            const isRight = offset === 1;
            const isVisible = Math.abs(offset) <= 2;

            if (!isVisible) return null;

            let translateX = '0%';
            let scale = 1;
            let zIndex = 30;
            let opacity = 1;
            let rotateY = 0;

            if (isLeft) {
              translateX = '-75%';
              scale = 0.82;
              zIndex = 20;
              opacity = 0.6;
              rotateY = 25;
            } else if (isRight) {
              translateX = '75%';
              scale = 0.82;
              zIndex = 20;
              opacity = 0.6;
              rotateY = -25;
            } else if (offset === -2) {
              translateX = '-130%';
              scale = 0.65;
              zIndex = 10;
              opacity = 0.2;
              rotateY = 40;
            } else if (offset === 2) {
              translateX = '130%';
              scale = 0.65;
              zIndex = 10;
              opacity = 0.2;
              rotateY = -40;
            }

            const imgUrl = reviewImages[idx % reviewImages.length];

            return (
              <div
                key={t.id}
                onClick={() => setCurrentIndex(idx)}
                style={{
                  transform: `translateX(${translateX}) scale(${scale}) perspective(1000px) rotateY(${rotateY}deg)`,
                  zIndex,
                  opacity,
                  transition: 'all 0.6s cubic-bezier(0.25, 1, 0.5, 1)',
                }}
                className="absolute w-full max-w-md sm:max-w-lg cursor-pointer"
              >
                <TiltCard borderRadiusClass="rounded-3xl">
                  <div className="relative p-6 sm:p-8 glass-card border border-[#281a12] group-hover:border-[#d4af37]/50 rounded-3xl flex flex-col justify-between space-y-4 overflow-hidden">
                    
                    {/* Background Subtle Photo Overlay */}
                    <div className="absolute top-0 right-0 w-36 h-36 opacity-15 overflow-hidden rounded-bl-full pointer-events-none">
                      <img 
                        src={imgUrl} 
                        alt="Background atmosphere" 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    <Quote className="absolute top-6 right-6 w-8 h-8 text-[#d4af37]/20 group-hover:text-[#d4af37]/40 transition-colors" />

                    <div>
                      {/* Rating Stars */}
                      <div className="flex text-[#d4af37] gap-1 mb-4">
                        {[...Array(t.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-current" />
                        ))}
                      </div>

                      {/* Quote Text */}
                      <p className="text-sm sm:text-base text-[#e8dfd8] leading-relaxed italic mb-4 font-sans-clean">
                        "{t.quote}"
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#281a12] flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full overflow-hidden border border-[#d4af37]/50 shrink-0">
                          <img 
                            src={imgUrl} 
                            alt={t.author} 
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <div>
                          <p className="text-base font-serif-luxury font-bold text-[#f2e6db] group-hover:text-[#d4af37] transition-colors">
                            {t.author}
                          </p>
                          <p className="text-[11px] text-[#a8988b]">{t.role}</p>
                        </div>
                      </div>

                      <div className="text-right">
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-[#d4af37] block">
                          Favorite Order
                        </span>
                        <span className="text-xs text-[#e8dfd8] font-medium block">
                          {t.favoriteItem}
                        </span>
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </div>
            );
          })}
        </div>

        {/* Carousel Pagination Dots */}
        <div className="flex items-center justify-center gap-2 mt-4">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={`transition-all cursor-pointer ${
                i === currentIndex
                  ? 'w-8 h-2 bg-[#d4af37] rounded-full'
                  : 'w-2 h-2 bg-[#d4af37]/30 hover:bg-[#d4af37]/60 rounded-full'
              }`}
              title={`Go to review ${i + 1}`}
            />
          ))}
        </div>

        {/* Social Proof Strip */}
        <div className="mt-16 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#a8988b] mb-4">
            Join the Kahwa Raw Coffee Ritual
          </p>
          <div className="flex flex-wrap justify-center items-center gap-6 sm:gap-12 text-xs font-medium text-[#f2e6db] opacity-75">
            <span className="flex items-center gap-2">
              <Award className="w-4 h-4 text-[#d4af37]" /> Authentic Karak Recipe
            </span>
            <span className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#d4af37]" /> House Pistachio Cream
            </span>
            <span className="flex items-center gap-2">
              <Heart className="w-4 h-4 text-[#d4af37]" /> 100% Raw Vegan Cakes
            </span>
            <span className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#d4af37]" /> Open Past Midnight
            </span>
          </div>
        </div>

      </div>
    </section>
  );
};
