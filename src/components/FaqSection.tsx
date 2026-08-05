import React, { useState } from 'react';
import { FAQS } from '../data/cafeData';
import { ChevronDown, HelpCircle, Phone, MapPin } from 'lucide-react';

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string>('');

  const toggleAccordion = (id: string) => {
    setOpenId(openId === id ? '' : id);
  };

  return (
    <section id="faq" className="relative py-24 px-4 sm:px-6 lg:px-8 bg-[#0b0806]">
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-[#d4af37] mb-3">
            <span className="w-6 h-[1px] bg-[#d4af37]" />
            <span>Essential Visiting Details</span>
            <span className="w-6 h-[1px] bg-[#d4af37]" />
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif-luxury font-bold text-[#f2e6db] mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-sm sm:text-base text-[#a8988b] leading-relaxed font-sans-clean">
            Everything you need to know about our Edmonton cafe lounge, parking, hours, reservations, and dietary menu choices.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {FAQS.map(faq => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? 'bg-[#140e0a] border-[#d4af37] shadow-xl shadow-[#2b0d10]/40'
                    : 'glass-card border-[#281a12] hover:border-[#d4af37]/40'
                }`}
              >
                <button
                  onClick={() => toggleAccordion(faq.id)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4"
                >
                  <span className="text-base sm:text-lg font-serif-luxury font-bold text-[#f2e6db] hover:text-[#d4af37] transition-colors">
                    {faq.question}
                  </span>
                  <div className={`p-2 rounded-full border transition-transform duration-300 ${
                    isOpen ? 'bg-[#2b0d10] border-[#d4af37] text-[#d4af37] rotate-180' : 'border-[#281a12] text-[#a8988b]'
                  }`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-1 border-t border-[#281a12]/60 animate-fade-in">
                    <p className="text-sm text-[#a8988b] leading-relaxed font-sans-clean">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Still Have Questions Box */}
        <div className="mt-12 p-6 rounded-2xl glass-card border border-[#281a12] flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <h4 className="text-base font-serif-luxury font-bold text-[#f2e6db]">Still have questions for our team?</h4>
            <p className="text-xs text-[#a8988b]">Call our Edmonton counter directly or reach us via email.</p>
          </div>
          <a
            href="tel:+15874013212"
            className="px-5 py-2.5 rounded-full border border-[#d4af37] text-xs font-semibold text-[#d4af37] hover:bg-[#d4af37] hover:text-[#0b0806] transition-all flex items-center gap-2"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>Call +1 587-401-3212</span>
          </a>
        </div>

      </div>
    </section>
  );
};
