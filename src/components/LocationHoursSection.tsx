import React from 'react';
import { CAFE_INFO, getCafeStatus } from '../data/cafeData';
import { MapPin, Phone, Mail, Clock, Compass, ShieldCheck, Wifi, Accessibility, Car, CreditCard, Layers, ExternalLink } from 'lucide-react';

export const LocationHoursSection: React.FC = () => {
  const status = getCafeStatus();

  return (
    <section id="location" className="relative py-24 px-4 sm:px-6 lg:px-8 bg-[#0b0806]">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-[#d4af37] mb-3">
            <span className="w-6 h-[1px] bg-[#d4af37]" />
            <span>Visit Us in Edmonton</span>
            <span className="w-6 h-[1px] bg-[#d4af37]" />
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif-luxury font-bold text-[#f2e6db] mb-4">
            Location & Operating Hours
          </h2>
          <p className="text-sm sm:text-base text-[#a8988b] leading-relaxed font-sans-clean">
            Conveniently located at 180 Mistatim Rd NW in Edmonton with plentiful free parking, late-night service, and accessible barrier-free facilities.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Hours & Contact Information */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Live Status Card */}
            <div className="glass-card rounded-3xl p-6 border border-[#d4af37]/40 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-widest text-[#a8988b] block mb-1">
                  Current Edmonton Status
                </span>
                <span className={`text-lg font-serif-luxury font-bold flex items-center gap-2 ${
                  status.isOpen ? 'text-emerald-400' : 'text-amber-400'
                }`}>
                  <span className={`w-3 h-3 rounded-full ${status.isOpen ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`} />
                  {status.statusText}
                </span>
              </div>
              <div className="text-right">
                <span className="text-[10px] text-[#a8988b] block">Closing Tonight</span>
                <span className="text-xs font-semibold text-[#f2e6db]">{status.closingTime}</span>
              </div>
            </div>

            {/* Hours Table Card */}
            <div className="glass-card rounded-3xl p-6 sm:p-8 border border-[#281a12]">
              <div className="flex items-center gap-2 text-[#d4af37] mb-6">
                <Clock className="w-5 h-5" />
                <h3 className="text-xl font-serif-luxury font-bold text-[#f2e6db]">
                  Weekly Opening Hours
                </h3>
              </div>

              <div className="space-y-4 text-xs font-sans-clean">
                {CAFE_INFO.hours.map((h, i) => (
                  <div key={i} className="flex items-center justify-between py-2 border-b border-[#281a12] last:border-0">
                    <span className="text-[#a8988b] font-medium">{h.days}</span>
                    <span className="text-[#f2e6db] font-bold text-right">{h.time}</span>
                  </div>
                ))}
              </div>

              <p className="text-[11px] text-[#a8988b] mt-4 pt-4 border-t border-[#281a12]">
                • Price range: <strong className="text-[#d4af37]">{CAFE_INFO.priceRange}</strong>
              </p>
            </div>

            {/* Contact Details Card */}
            <div className="glass-card rounded-3xl p-6 sm:p-8 border border-[#281a12] space-y-4">
              <h3 className="text-lg font-serif-luxury font-bold text-[#f2e6db] mb-2">
                Contact & Address
              </h3>

              <div className="flex items-start gap-3 text-xs text-[#e8dfd8]">
                <MapPin className="w-4 h-4 text-[#d4af37] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-[#f2e6db]">{CAFE_INFO.name}</p>
                  <p className="text-[#a8988b]">{CAFE_INFO.address}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 text-xs text-[#e8dfd8]">
                <Phone className="w-4 h-4 text-[#d4af37] shrink-0" />
                <a href={`tel:${CAFE_INFO.phone}`} className="hover:text-[#d4af37] transition-colors">
                  {CAFE_INFO.phone}
                </a>
              </div>

              <div className="flex items-center gap-3 text-xs text-[#e8dfd8]">
                <Mail className="w-4 h-4 text-[#d4af37] shrink-0" />
                <a href={`mailto:${CAFE_INFO.email}`} className="hover:text-[#d4af37] transition-colors">
                  {CAFE_INFO.email}
                </a>
              </div>

              <a
                href={CAFE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 mt-4 rounded-full bg-[#2b0d10] border border-[#d4af37] text-xs font-bold uppercase tracking-wider text-[#d4af37] hover:bg-[#d4af37] hover:text-[#0b0806] transition-all flex items-center justify-center gap-2 shadow-lg cursor-pointer"
              >
                <Compass className="w-4 h-4" />
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Facility Highlights Badges Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div className="p-3 rounded-xl glass-card border border-[#281a12] flex items-center gap-2 text-[11px] text-[#e8dfd8]">
                <Accessibility className="w-4 h-4 text-[#d4af37]" />
                <span>Wheelchair Accessible</span>
              </div>
              <div className="p-3 rounded-xl glass-card border border-[#281a12] flex items-center gap-2 text-[11px] text-[#e8dfd8]">
                <Car className="w-4 h-4 text-[#d4af37]" />
                <span>Free On-Site Parking</span>
              </div>
              <div className="p-3 rounded-xl glass-card border border-[#281a12] flex items-center gap-2 text-[11px] text-[#e8dfd8]">
                <Wifi className="w-4 h-4 text-[#d4af37]" />
                <span>High-Speed Wi-Fi</span>
              </div>
              <div className="p-3 rounded-xl glass-card border border-[#281a12] flex items-center gap-2 text-[11px] text-[#e8dfd8]">
                <Layers className="w-4 h-4 text-[#d4af37]" />
                <span>Two-Floor Lounge</span>
              </div>
              <div className="p-3 rounded-xl glass-card border border-[#281a12] flex items-center gap-2 text-[11px] text-[#e8dfd8]">
                <CreditCard className="w-4 h-4 text-[#d4af37]" />
                <span>Card & NFC Accepted</span>
              </div>
              <div className="p-3 rounded-xl glass-card border border-[#281a12] flex items-center gap-2 text-[11px] text-[#e8dfd8]">
                <Clock className="w-4 h-4 text-[#d4af37]" />
                <span>Late Night Service</span>
              </div>
            </div>

          </div>

          {/* Right Column: Google Maps Embed Frame */}
          <div className="lg:col-span-7 h-[580px] rounded-3xl overflow-hidden glass-card border border-[#d4af37]/30 shadow-2xl relative">
            <iframe
              title="Kahwa Raw Cafe Edmonton Map Location"
              src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2366.195047804473!2d-113.5799764!3d53.60159!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x53a02546f63209c1%3A0x79c4b4f2597ffe1e!2sKahwa%20Raw%20Cafe!5e0!3m2!1sen!2sca!4v1700000000000!5m2!1sen!2sca`}
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'grayscale(0.6) contrast(1.2) invert(0.9) hue-rotate(180deg)' }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            
            {/* Bottom Right Overlay Badge */}
            <div className="absolute bottom-4 right-4 p-4 rounded-2xl bg-[#0b0806]/90 backdrop-blur-xl border border-[#d4af37]/40 shadow-xl max-w-xs">
              <p className="text-xs font-bold text-[#f2e6db] font-serif-luxury">Kahwa Raw Cafe</p>
              <p className="text-[11px] text-[#a8988b]">180 Mistatim Rd NW, Edmonton, AB</p>
              <a
                href={CAFE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[10px] font-bold text-[#d4af37] underline mt-1 inline-block"
              >
                Get Turn-By-Turn Navigation &rarr;
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
