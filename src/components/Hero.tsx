import React, { useEffect, useRef } from 'react';
import { Logo } from './Logo';
import { MapPin, Coffee, Sparkles, ChevronDown, ArrowRight, ShieldCheck, Clock } from 'lucide-react';
import { CAFE_INFO, getCafeStatus } from '../data/cafeData';

interface HeroProps {
  onOpenReservation: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenReservation }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const status = getCafeStatus();

  // Steam particle animation on canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', handleResize);

    // Particle system
    interface Particle {
      x: number;
      y: number;
      radius: number;
      alpha: number;
      speedY: number;
      speedX: number;
      gold: boolean;
    }

    const particles: Particle[] = Array.from({ length: 45 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 3 + 1,
      alpha: Math.random() * 0.4 + 0.1,
      speedY: Math.random() * 0.8 + 0.3,
      speedX: (Math.random() - 0.5) * 0.4,
      gold: Math.random() > 0.4
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach(p => {
        p.y -= p.speedY;
        p.x += p.speedX;

        if (p.y < -20) {
          p.y = height + 20;
          p.x = Math.random() * width;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        if (p.gold) {
          ctx.fillStyle = `rgba(212, 175, 55, ${p.alpha})`;
          ctx.shadowBlur = 8;
          ctx.shadowColor = '#d4af37';
        } else {
          ctx.fillStyle = `rgba(232, 223, 216, ${p.alpha * 0.5})`;
          ctx.shadowBlur = 4;
          ctx.shadowColor = '#ffffff';
        }
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-28 pb-16 px-4 sm:px-6 lg:px-8 hero-gradient">
      {/* Hero Background Image with Vignette Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1600&q=80"
          alt="Kahwa Raw Cafe Karak Chai & Pistachio Latte"
          className="w-full h-full object-cover object-center scale-105 filter brightness-[0.55] contrast-110 transition-transform duration-10000 ease-out"
          decoding="async"
          referrerPolicy="no-referrer"
        />
        {/* Dark Radial Gradient Vignette Overlays */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(61,26,17,0.45)_0%,rgba(10,5,2,0.92)_70%)]" />
      </div>

      {/* Steam & Particle Canvas Overlay */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-10" />

      {/* Main Content Container - 12 Column Grid for Immersive Layout */}
      <div className="relative z-20 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        {/* Left Column: Hero Text & Stat Counters */}
        <div className="lg:col-span-7 flex flex-col justify-center space-y-6 text-left">
          
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 menu-tag">
              <Sparkles className="w-3.5 h-3.5 text-[#c5a059]" />
              <span>Est. 2024 • Edmonton, AB • Specialty Coffee & Raw Culture</span>
            </div>

            <h1 className="serif text-5xl sm:text-7xl font-bold leading-[0.95] text-white tracking-tight">
              The Essence of <br />
              <span className="accent-gold italic font-normal">Late Night</span> Coffee Culture
            </h1>
          </div>

          <p className="text-base sm:text-lg opacity-80 max-w-xl leading-relaxed text-[#eaddcf] font-sans-clean">
            An elevated Middle Eastern-inspired sanctuary where artisanal extractions meet organic raw patisserie. Savor our slow-simmered saffron Karak Chai, pistachio pralines, and muddled fruit mojitos across two spacious floors.
          </p>

          {/* Stat Items Grid with Gold Left-Border Accent */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-4 border-t border-[#c5a059]/15">
            <div className="stat-item">
              <div className="text-2xl serif text-white font-bold">01:00 AM</div>
              <div className="text-[10px] uppercase tracking-widest opacity-60">Weekend Closing</div>
            </div>
            <div className="stat-item">
              <div className="text-2xl serif text-white font-bold">180+</div>
              <div className="text-[10px] uppercase tracking-widest opacity-60">Daily Roasts</div>
            </div>
            <div className="stat-item">
              <div className="text-2xl serif text-white font-bold">Raw</div>
              <div className="text-[10px] uppercase tracking-widest opacity-60">Ingredient Focus</div>
            </div>
            <div className="stat-item">
              <div className="text-2xl serif text-white font-bold">2 Floor</div>
              <div className="text-[10px] uppercase tracking-widest opacity-60">Lounge Space</div>
            </div>
          </div>

          {/* Hero Action Buttons */}
          <div className="pt-4 flex flex-wrap items-center gap-4">
            <a
              href="#location"
              className="bg-gold text-black px-8 py-4 rounded-full font-bold uppercase tracking-widest text-xs shadow-2xl hover:brightness-110 hover:scale-105 transition-all flex items-center gap-2 cursor-pointer"
            >
              <MapPin className="w-4 h-4 text-black" />
              <span>Visit Us Today</span>
              <ArrowRight className="w-4 h-4 text-black" />
            </a>

            <a
              href="#menu"
              className="border border-gold text-gold px-8 py-4 rounded-full font-bold uppercase tracking-widest text-xs hover:bg-gold hover:text-black hover:scale-105 hover:-translate-y-0.5 active:scale-95 transition-all duration-300 shadow-xl hover:shadow-[#c5a059]/30 cursor-pointer flex items-center gap-2"
            >
              <Coffee className="w-4 h-4" />
              <span>Signature Menu</span>
            </a>
          </div>
        </div>

        {/* Right Column: Immersive Glass Panel Signature Menu & Quote Preview */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          
          {/* Glass Panel Signature Menu Highlight */}
          <div className="glass-panel rounded-3xl p-6 sm:p-8 flex flex-col justify-between space-y-6 shadow-2xl border border-[#c5a059]/30">
            <div className="flex justify-between items-center border-b border-[#c5a059]/20 pb-3">
              <div>
                <h3 className="serif text-2xl text-white font-bold">Signature Collection</h3>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-start group cursor-pointer border-b border-white/5 pb-3">
                <div>
                  <span className="menu-tag">House Special</span>
                  <h4 className="text-sm font-bold text-white group-hover:text-[#c5a059] transition-colors">
                    Signature Karak Chai
                  </h4>
                  <p className="text-[11px] opacity-70 italic font-sans-clean">
                    Slow-simmered tea with green cardamom & saffron threads.
                  </p>
                </div>
                <span className="text-[#c5a059] font-mono font-bold text-sm">$8.50</span>
              </div>

              <div className="flex justify-between items-start group cursor-pointer border-b border-white/5 pb-3">
                <div>
                  <span className="menu-tag">Artisan Cold Brew</span>
                  <h4 className="text-sm font-bold text-white group-hover:text-[#c5a059] transition-colors">
                    Iced Pistachio Latte
                  </h4>
                  <p className="text-[11px] opacity-70 italic font-sans-clean">
                    House pistachio roasted praline cream & double ristretto.
                  </p>
                </div>
                <span className="text-[#c5a059] font-mono font-bold text-sm">$9.25</span>
              </div>

              <div className="flex justify-between items-start group cursor-pointer">
                <div>
                  <span className="menu-tag">Raw Patisserie</span>
                  <h4 className="text-sm font-bold text-white group-hover:text-[#c5a059] transition-colors">
                    Ferrero Hazelnut Slice
                  </h4>
                  <p className="text-[11px] opacity-70 italic font-sans-clean">
                    Organic raw cacao, crushed hazelnuts, maple glaze.
                  </p>
                </div>
                <span className="text-[#c5a059] font-mono font-bold text-sm">$12.00</span>
              </div>
            </div>

            {/* Live Location Footer Strip */}
            <div className="pt-4 border-t border-[#c5a059]/20 flex items-center justify-between text-xs">
              <span className="text-[11px] uppercase tracking-widest opacity-70">180 Mistatim Rd NW, Edmonton</span>
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[10px] uppercase font-bold text-emerald-400">
                  {status.statusText}
                </span>
              </div>
            </div>
          </div>

          {/* Customer Review Glass Card Component */}
          <div className="glass-panel p-5 flex items-center gap-4 rounded-2xl">
            <div className="w-12 h-12 rounded-full bg-[#2d1911] border border-[#c5a059]/40 flex items-center justify-center shrink-0">
              <span className="serif text-xl font-bold text-[#c5a059]">K</span>
            </div>
            <div className="flex-1">
              <p className="text-xs italic opacity-90 leading-relaxed font-sans-clean text-[#eaddcf]">
                "The most atmospheric spot in Edmonton for late-night coffee. The Pistachio Latte and Karak Chai are a masterclass in balance."
              </p>
              <span className="text-[10px] mt-1 font-bold uppercase tracking-widest text-[#c5a059] block text-right">
                — Sarah M. • Local Regular
              </span>
            </div>
          </div>

        </div>

      </div>

      {/* Scroll Down Indicator */}
      <a href="#about" className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 inline-flex flex-col items-center gap-1.5 text-xs text-[#eaddcf]/60 hover:text-[#c5a059] transition-colors group">
        <span className="tracking-widest uppercase text-[9px] font-bold">Discover Experience</span>
        <ChevronDown className="w-4 h-4 text-[#c5a059] animate-bounce" />
      </a>
    </section>
  );
};
