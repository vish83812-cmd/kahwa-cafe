import React, { useState } from 'react';
import { MenuItem } from '../types';
import { X, Sparkles, Check, Coffee, Heart, AlertCircle, ShoppingBag } from 'lucide-react';

interface ItemModalProps {
  item: MenuItem | null;
  onClose: () => void;
  onSelectReservation?: () => void;
}

export const ItemModal: React.FC<ItemModalProps> = ({ item, onClose, onSelectReservation }) => {
  const [milkOption, setMilkOption] = useState('Whole Milk');
  const [sweetness, setSweetness] = useState('Standard');
  const [isSaved, setIsSaved] = useState(false);

  if (!item) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#18110c]/90 backdrop-blur-xl animate-fade-in">
      {/* Single Unified Scrollable Card Container */}
      <div className="relative w-full max-w-2xl bg-[#221710] border border-[#d4af37]/50 rounded-3xl overflow-y-auto max-h-[88vh] sm:max-h-[90vh] shadow-2xl scrollbar-none">
        
        {/* Floating Close Button */}
        <button
          onClick={onClose}
          className="sticky top-4 right-4 ml-auto p-2.5 rounded-full bg-[#18110c]/90 border border-[#d4af37]/60 text-[#f2e6db] hover:text-[#d4af37] transition-all hover:rotate-90 z-30 shadow-2xl cursor-pointer flex items-center justify-center float-right mr-4"
          title="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Card Header Image - Part of the same scrollable flow */}
        <div className="relative w-full h-72 sm:h-96 overflow-hidden bg-[#18110c]">
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover object-center brightness-110"
            loading="lazy"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#221710] via-transparent to-transparent opacity-90" />

          {/* Badges Overlay */}
          <div className="absolute bottom-4 left-6 right-6 flex flex-wrap items-center justify-between gap-2 z-10">
            <div className="flex items-center gap-2">
              {item.isSignature && (
                <span className="px-3 py-1 rounded-full bg-[#2b0d10] border border-[#d4af37] text-[10px] font-bold text-[#d4af37] tracking-wider uppercase shadow-lg">
                  Signature Specialty
                </span>
              )}
              {item.isRaw && (
                <span className="px-3 py-1 rounded-full bg-[#1b2b10] border border-emerald-500 text-[10px] font-bold text-emerald-400 tracking-wider uppercase shadow-lg">
                  100% Raw Vegan
                </span>
              )}
            </div>
            <span className="text-xl sm:text-2xl font-serif-luxury font-bold text-[#d4af37] bg-[#18110c]/95 px-4 py-1 rounded-full border border-[#d4af37]/60 shadow-xl">
              {item.price}
            </span>
          </div>
        </div>

        {/* Details & Information Body - Directly below image in same scroll container */}
        <div className="p-6 sm:p-8 space-y-6">
          <div>
            <h3 className="text-2xl sm:text-3xl font-serif-luxury font-bold text-[#f2e6db] mb-2">
              {item.name}
            </h3>
            <p className="text-sm text-[#eaddcf]/90 leading-relaxed font-sans-clean">
              {item.description}
            </p>
          </div>

          {/* Flavor Profile Badges */}
          {item.flavorProfile && item.flavorProfile.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-[#d4af37] uppercase tracking-wider mb-2">
                Flavor Notes & Aroma
              </p>
              <div className="flex flex-wrap gap-2">
                {item.flavorProfile.map(flavor => (
                  <span
                    key={flavor}
                    className="px-3 py-1 rounded-lg bg-[#2d1911] border border-[#d4af37]/30 text-xs text-[#e8dfd8]"
                  >
                    • {flavor}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Customization Options */}
          {item.category !== 'bakery' && (
            <div className="space-y-4 pt-4 border-t border-[#d4af37]/20">
              <div>
                <label className="text-xs font-semibold text-[#d4af37] uppercase tracking-wider block mb-2">
                  Preferred Dairy / Milk Alternative
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {['Whole Milk', 'Oat Milk (+ $0.75)', 'Almond Milk (+ $0.75)', 'Coconut Milk (+ $0.75)'].map(m => (
                    <button
                      key={m}
                      onClick={() => setMilkOption(m)}
                      className={`px-3 py-2 rounded-xl text-xs font-medium border transition-all cursor-pointer ${
                        milkOption === m
                          ? 'bg-[#382117] border-[#d4af37] text-[#d4af37] shadow-md'
                          : 'bg-[#18110c] border-[#382117] text-[#eaddcf]/70 hover:border-[#d4af37]/40'
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-[#d4af37] uppercase tracking-wider block mb-2">
                  Sweetness Intensity
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {['Standard (100%)', 'Less Sweet (50%)', 'Unsweetened (0%)'].map(s => (
                    <button
                      key={s}
                      onClick={() => setSweetness(s)}
                      className={`px-3 py-2 rounded-xl text-xs font-medium border transition-all cursor-pointer ${
                        sweetness === s
                          ? 'bg-[#382117] border-[#d4af37] text-[#d4af37] shadow-md'
                          : 'bg-[#18110c] border-[#382117] text-[#eaddcf]/70 hover:border-[#d4af37]/40'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Dietary Info Banner */}
          <div className="p-4 rounded-2xl bg-[#382117]/50 border border-[#d4af37]/30 flex items-start gap-3 text-xs text-[#eaddcf]/80">
            <AlertCircle className="w-4 h-4 text-[#d4af37] shrink-0 mt-0.5" />
            <p>
              Handcrafted fresh at our Edmonton counter (180 Mistatim Rd NW). Available for dine-in lounge enjoying or takeaway packaging.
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
                onClose();
                if (onSelectReservation) onSelectReservation();
              }}
              className="flex-1 py-4 px-6 rounded-full bg-gradient-to-r from-[#d4af37] via-[#e0bc46] to-[#b38f24] hover:brightness-110 text-[#0b0806] text-xs font-bold uppercase tracking-wider shadow-xl flex items-center justify-center gap-2 cursor-pointer transition-all"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Visit Cafe To Enjoy ({item.price})</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
