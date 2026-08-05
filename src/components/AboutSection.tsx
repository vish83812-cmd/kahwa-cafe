import React from 'react';
import { CAFE_INFO } from '../data/cafeData';
import { Coffee, Moon, Sparkles, Heart, Users, ShieldCheck, MapPin } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="relative py-24 px-4 sm:px-6 lg:px-8 bg-[#0a0502] overflow-hidden">
      {/* Decorative Background Lighting Glows */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-[#3d1a11]/40 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-[#c5a059]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center overflow-hidden">
          
          {/* Left Column: Visual Story Frame (Animates in from the Left Side) */}
          <div className="lg:col-span-6">
            <ScrollReveal direction="right" delay={0.1} duration={0.75}>
              <div className="relative">
                <div className="relative rounded-2xl overflow-hidden glass-panel shadow-2xl group border border-[#c5a059]/30">
                  <img
                    src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=80"
                    alt="Kahwa Raw Cafe Two-Story Lounge Interior"
                    className="w-full h-[480px] sm:h-[560px] object-cover object-center brightness-105 group-hover:scale-110 transition-transform duration-700 ease-out"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0502]/60 via-transparent to-transparent" />
                  
                  {/* Floating Overlay Badge */}
                  <div className="absolute bottom-6 left-6 right-6 p-5 rounded-2xl glass-panel border border-[#c5a059]/40 backdrop-blur-xl flex items-center justify-between">
                    <div>
                      <p className="menu-tag block mb-1">The Edmonton Sanctuary</p>
                      <p className="text-lg serif font-bold text-white">Two Floors of Atmosphere & Craft</p>
                    </div>
                    <div className="w-12 h-12 rounded-full bg-[#2d1911] border border-[#c5a059] flex items-center justify-center shrink-0">
                      <Coffee className="w-6 h-6 text-[#c5a059]" />
                    </div>
                  </div>
                </div>

                {/* Accent Gold Badge */}
                <div className="absolute -top-6 -right-6 hidden sm:flex flex-col items-center justify-center w-28 h-28 bg-[#2d1911] border-2 border-gold shadow-2xl p-2 text-center rotate-3 rounded-2xl">
                  <Sparkles className="w-5 h-5 text-gold mb-0.5" />
                  <span className="text-[10px] font-bold text-white uppercase tracking-wider">Late Night</span>
                  <span className="text-xs serif italic text-gold">Open Till 1AM</span>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: Editorial Copy (Animates in from the Right Side) */}
          <div className="lg:col-span-6">
            <ScrollReveal direction="left" delay={0.2} duration={0.75}>
              <div className="flex flex-col justify-center">
                {/* Section Eyebrow */}
                <div className="inline-flex items-center gap-2 menu-tag mb-3">
                  <span className="w-8 h-[1px] bg-[#c5a059]" />
                  <span>Our Heritage & Craft</span>
                </div>

                {/* Main Section Title */}
                <h2 className="text-3xl sm:text-5xl serif font-bold text-white leading-tight mb-6">
                  A Middle Eastern Coffee Sanctuary Born for Edmonton's <span className="accent-gold italic">Late-Night</span> Culture
                </h2>

                {/* Story Paragraphs */}
                <div className="space-y-4 text-base text-[#eaddcf]/80 leading-relaxed font-sans-clean mb-8">
                  <p>
                    At <strong className="text-white font-semibold">Kahwa Raw Cafe</strong>, we set out to redefine Edmonton's third place by marrying ancient Middle Eastern coffee traditions with modern specialty drink craft and wholesome raw gastronomy.
                  </p>
                  <p>
                    From slow-simmered Karak Chai infused with green cardamom pods and saffron to our signature cold-pressed pistachio lattes and refreshing tropical fruit mojitos, every recipe is crafted without compromise.
                  </p>
                  <p>
                    Spanning two expansive floors with plush seating, warm lighting, and quiet corners, Kahwa Raw is where friends gather, creatives write, and late-night coffee lovers find solace past midnight every single evening.
                  </p>
                </div>

                {/* Core Value Highlights Grid with Stat Items */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-6 border-t border-[#c5a059]/20">
                  <div className="stat-item">
                    <div className="text-2xl serif font-bold text-white">30+</div>
                    <div className="text-[10px] uppercase tracking-widest opacity-60">Craft Beverages</div>
                  </div>

                  <div className="stat-item">
                    <div className="text-2xl serif font-bold text-white">100%</div>
                    <div className="text-[10px] uppercase tracking-widest opacity-60">Raw Organic Patisserie</div>
                  </div>

                  <div className="stat-item">
                    <div className="text-2xl serif font-bold text-white">2 Floors</div>
                    <div className="text-[10px] uppercase tracking-widest opacity-60">Atmospheric Lounge</div>
                  </div>
                </div>

                {/* Address bar CTA */}
                <div className="mt-8 flex items-center gap-3 p-4 glass-panel border border-[#c5a059]/30 rounded-2xl">
                  <MapPin className="w-5 h-5 text-[#c5a059] shrink-0" />
                  <div className="text-xs text-[#eaddcf]">
                    <span className="font-semibold text-white">Located in Edmonton:</span> 180 Mistatim Rd NW, AB T6V 0M8
                  </div>
                  <a href="#location" className="ml-auto text-xs font-bold text-[#c5a059] uppercase tracking-wider hover:underline shrink-0">
                    Directions &rarr;
                  </a>
                </div>

              </div>
            </ScrollReveal>
          </div>

        </div>
      </div>
    </section>
  );
};
