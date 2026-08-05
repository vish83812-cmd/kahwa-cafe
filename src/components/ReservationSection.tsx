import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { Calendar, Clock, Users, Phone, Mail, User, Sparkles, CheckCircle2, AlertCircle } from 'lucide-react';
import { ReservationData } from '../types';

interface ReservationSectionProps {
  isOpenModal?: boolean;
  onCloseModal?: () => void;
}

export const ReservationSection: React.FC<ReservationSectionProps> = ({ isOpenModal, onCloseModal }) => {
  const [formData, setFormData] = useState<ReservationData>({
    name: '',
    phone: '',
    email: '',
    date: new Date().toISOString().split('T')[0],
    time: '19:00',
    guests: 2,
    notes: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Full name is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    else if (formData.phone.trim().length < 8) newErrors.phone = 'Please enter a valid phone number';
    
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email address';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);

      // Trigger luxury confetti celebration
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#d4af37', '#e0bc46', '#4a151b', '#ffffff']
        });
      } catch {
        // Fallback if confetti unavailable
      }
    }, 800);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setFormData({
      name: '',
      phone: '',
      email: '',
      date: new Date().toISOString().split('T')[0],
      time: '19:00',
      guests: 2,
      notes: ''
    });
    if (onCloseModal) onCloseModal();
  };

  const [seatingArea, setSeatingArea] = useState('Ground Floor Lounge');

  return (
    <section id="reservation" className="relative py-24 px-4 sm:px-6 lg:px-8 bg-[#18110c]">
      {/* Background ambient radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#d4af37]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Outer Glowing Gradient Border Frame for Standout Reservation Card */}
        <div className="p-[2px] rounded-[32px] bg-gradient-to-b from-[#d4af37] via-[#c5a059]/60 to-[#382117] shadow-[0_0_60px_rgba(212,175,55,0.22)] transition-all">
          
          <div className="bg-[#221710] rounded-[30px] p-8 sm:p-12 border border-[#d4af37]/20 relative overflow-hidden backdrop-blur-2xl">
            
            {/* Top Glowing Gold Accent Banner */}
            <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-[#d4af37] via-[#f2e6db] to-[#d4af37]" />

            {/* Priority Badge Header */}
            <div className="flex items-center justify-center mb-6">
              <span className="px-5 py-1.5 rounded-full bg-[#382117] border border-[#d4af37] text-xs font-bold text-[#d4af37] tracking-widest uppercase flex items-center gap-2 shadow-lg">
                <Sparkles className="w-3.5 h-3.5 text-[#d4af37]" />
                <span>Table & Group Priority Booking</span>
                <Sparkles className="w-3.5 h-3.5 text-[#d4af37]" />
              </span>
            </div>

            {/* Header */}
            <div className="text-center max-w-2xl mx-auto mb-10">
              <h2 className="text-3xl sm:text-4xl font-serif-luxury font-bold text-[#f2e6db] mb-3">
                Reserve Your Table at Kahwa Raw
              </h2>
              <p className="text-xs sm:text-sm text-[#eaddcf]/80 leading-relaxed">
                Planning an evening gathering or a late-night study session? Reserve your table in our two-story Edmonton lounge (180 Mistatim Rd NW) for instant confirmed seating.
              </p>
            </div>

            {isSubmitted ? (
              <div className="text-center py-12 px-6 space-y-6 animate-fade-in">
                <div className="w-20 h-20 rounded-full bg-[#382117] border-2 border-[#d4af37] flex items-center justify-center mx-auto shadow-2xl text-[#d4af37]">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <div>
                  <h3 className="text-2xl font-serif-luxury font-bold text-[#f2e6db] mb-2">
                    Reservation Confirmed & Received!
                  </h3>
                  <p className="text-sm text-[#eaddcf]/90 max-w-md mx-auto leading-relaxed">
                    Thank you <strong className="text-[#f2e6db]">{formData.name}</strong>. We look forward to hosting you on <strong className="text-[#d4af37]">{formData.date} at {formData.time}</strong> for {formData.guests} guest(s) at 180 Mistatim Rd NW, Edmonton.
                  </p>
                </div>
                <button
                  onClick={handleReset}
                  className="px-8 py-3 rounded-full bg-[#d4af37] text-[#0b0806] text-xs font-bold uppercase tracking-wider hover:bg-[#e0bc46] transition-all shadow-xl cursor-pointer"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                  
                  {/* Full Name */}
                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wider text-[#d4af37] block mb-2">
                      Full Name *
                    </label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#d4af37]" />
                      <input
                        type="text"
                        placeholder="e.g. Sara Mansour"
                        value={formData.name}
                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                        className={`w-full pl-11 pr-4 py-3.5 rounded-2xl bg-[#18110c] border text-xs text-[#e8dfd8] focus:outline-none transition-all ${
                          errors.name ? 'border-rose-500' : 'border-[#382117] focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37]'
                        }`}
                      />
                    </div>
                    {errors.name && <p className="text-[10px] text-rose-400 mt-1">{errors.name}</p>}
                  </div>

                  {/* Phone Number */}
                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wider text-[#d4af37] block mb-2">
                      Phone Number *
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#d4af37]" />
                      <input
                        type="tel"
                        placeholder="e.g. +1 (587) 401-3212"
                        value={formData.phone}
                        onChange={e => setFormData({ ...formData, phone: e.target.value })}
                        className={`w-full pl-11 pr-4 py-3.5 rounded-2xl bg-[#18110c] border text-xs text-[#e8dfd8] focus:outline-none transition-all ${
                          errors.phone ? 'border-rose-500' : 'border-[#382117] focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37]'
                        }`}
                      />
                    </div>
                    {errors.phone && <p className="text-[10px] text-rose-400 mt-1">{errors.phone}</p>}
                  </div>

                  {/* Email Address */}
                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wider text-[#d4af37] block mb-2">
                      Email Address (Optional)
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#d4af37]" />
                      <input
                        type="email"
                        placeholder="name@example.com"
                        value={formData.email}
                        onChange={e => setFormData({ ...formData, email: e.target.value })}
                        className={`w-full pl-11 pr-4 py-3.5 rounded-2xl bg-[#18110c] border text-xs text-[#e8dfd8] focus:outline-none transition-all ${
                          errors.email ? 'border-rose-500' : 'border-[#382117] focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37]'
                        }`}
                      />
                    </div>
                    {errors.email && <p className="text-[10px] text-rose-400 mt-1">{errors.email}</p>}
                  </div>

                  {/* Guests */}
                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wider text-[#d4af37] block mb-2">
                      Number of Guests
                    </label>
                    <div className="relative">
                      <Users className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#d4af37]" />
                      <select
                        value={formData.guests}
                        onChange={e => setFormData({ ...formData, guests: parseInt(e.target.value) })}
                        className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-[#18110c] border border-[#382117] text-xs text-[#e8dfd8] focus:outline-none focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] transition-all cursor-pointer"
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8, 10, 12].map(num => (
                          <option key={num} value={num} className="bg-[#18110c] text-[#e8dfd8]">
                            {num} {num === 1 ? 'Guest' : 'Guests'}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Date */}
                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wider text-[#d4af37] block mb-2">
                      Date
                    </label>
                    <input
                      type="date"
                      value={formData.date}
                      onChange={e => setFormData({ ...formData, date: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-2xl bg-[#18110c] border border-[#382117] text-xs text-[#e8dfd8] focus:outline-none focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] transition-all cursor-pointer"
                    />
                  </div>

                  {/* Time */}
                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wider text-[#d4af37] block mb-2">
                      Preferred Time
                    </label>
                    <select
                      value={formData.time}
                      onChange={e => setFormData({ ...formData, time: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-2xl bg-[#18110c] border border-[#382117] text-xs text-[#e8dfd8] focus:outline-none focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] transition-all cursor-pointer"
                    >
                      {['12:00 PM', '14:00 PM', '16:00 PM', '18:00 PM', '19:00 PM', '20:30 PM', '22:00 PM', '23:30 PM'].map(t => (
                        <option key={t} value={t} className="bg-[#18110c] text-[#e8dfd8]">
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>

                </div>

                {/* Special Notes */}
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-[#d4af37] block mb-2">
                    Special Occasion or Seating Request (Optional)
                  </label>
                  <textarea
                    rows={3}
                    placeholder="e.g. Birthday cake presentation, highchair needed, quiet corner..."
                    value={formData.notes}
                    onChange={e => setFormData({ ...formData, notes: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl bg-[#18110c] border border-[#382117] text-xs text-[#e8dfd8] placeholder-[#a8988b]/50 focus:outline-none focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] transition-all resize-none"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-full bg-gradient-to-r from-[#d4af37] via-[#f2e6db] to-[#c59b27] text-[#0b0806] text-xs font-bold uppercase tracking-widest hover:brightness-110 hover:scale-[1.01] transition-all duration-300 shadow-2xl shadow-[#d4af37]/30 flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isSubmitting ? (
                    <span>Processing Reservation...</span>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 text-[#0b0806]" />
                      <span>Confirm Table Reservation</span>
                    </>
                  )}
                </button>

                <p className="text-[11px] text-center text-[#eaddcf]/70">
                  Walk-ins are always welcome. For instant phone inquiries, call <a href="tel:+15874013212" className="text-[#d4af37] hover:underline font-bold">+1 587-401-3212</a>.
                </p>

              </form>
            )}

          </div>
        </div>

      </div>
    </section>
  );
};
