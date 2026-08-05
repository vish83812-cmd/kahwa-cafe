import React, { useState, useEffect } from 'react';
import { Logo } from './Logo';
import { getCafeStatus } from '../data/cafeData';
import { Phone, Clock, MapPin, Menu as MenuIcon, X, Calendar, Coffee } from 'lucide-react';

interface NavbarProps {
  onOpenReservation: () => void;
  currentPage?: 'home' | 'menu';
  onNavigate?: (page: 'home' | 'menu') => void;
}

export const Navbar: React.FC<NavbarProps> = ({ 
  onOpenReservation,
  currentPage = 'home',
  onNavigate
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const status = getCafeStatus();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  const handleNavClick = (href: string, page?: 'home' | 'menu') => {
    setIsMobileMenuOpen(false);

    if (page === 'menu' && onNavigate) {
      onNavigate('menu');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (currentPage === 'menu' && onNavigate) {
      onNavigate('home');
      setTimeout(() => {
        if (href && href !== '#') {
          const elem = document.querySelector(href);
          if (elem) elem.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 150);
      return;
    }

    if (href && href !== '#') {
      const elem = document.querySelector(href);
      if (elem) {
        elem.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const navLinks = [
    { name: 'Story', href: '#about', page: 'home' as const },
    { name: 'Menu', href: '#menu', page: 'menu' as const },
    { name: 'Gallery', href: '#gallery', page: 'home' as const },
    { name: 'Reviews', href: '#testimonials', page: 'home' as const },
    { name: 'FAQ', href: '#faq', page: 'home' as const },
    { name: 'Location & Hours', href: '#location', page: 'home' as const }
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      isScrolled ? 'glass-nav py-3 shadow-2xl' : 'bg-gradient-to-b from-[#0b0806]/95 via-[#0b0806]/60 to-transparent py-5'
    }`}>
      {/* Top micro bar for phone & open status */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-2 hidden md:flex items-center justify-between text-xs text-[#a8988b] border-b border-[#281a12]/50 pb-2">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5 text-[#c5a059]">
            <span className={`w-2 h-2 rounded-full ${status.isOpen ? 'bg-emerald-400 animate-pulse' : 'bg-amber-500'}`} />
            {status.statusText}
          </span>
          <span className="text-[#a8988b]/40">|</span>
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-[#c5a059]" />
            Edmonton Lounge: 180 Mistatim Rd NW
          </span>
        </div>
        <div className="flex items-center gap-5">
          <a href="tel:+15874013212" className="flex items-center gap-1.5 hover:text-[#c5a059] transition-colors">
            <Phone className="w-3.5 h-3.5 text-[#c5a059]" />
            +1 587-401-3212
          </a>
          <a href="https://www.instagram.com/kahwa.raw.cafe/?hl=en" target="_blank" rel="noopener noreferrer" className="hover:text-[#c5a059] transition-colors">
            @kahwa.raw.cafe
          </a>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <button 
          onClick={() => handleNavClick('#', 'home')}
          className="cursor-pointer text-left focus:outline-none"
        >
          <Logo size="md" />
        </button>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-7 text-xs uppercase tracking-widest font-semibold">
          {navLinks.map(link => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => {
                if (link.page === 'menu' || currentPage === 'menu') {
                  e.preventDefault();
                  handleNavClick(link.href, link.page);
                }
              }}
              className={`transition-colors relative group py-1 flex items-center gap-1.5 ${
                (link.page === 'menu' && currentPage === 'menu')
                  ? 'text-[#c5a059] font-bold'
                  : 'text-[#eaddcf]/90 hover:text-[#c5a059]'
              }`}
            >
              {link.page === 'menu' && <Coffee className="w-3.5 h-3.5 text-[#c5a059]" />}
              {link.name}
              <span className={`absolute bottom-0 left-0 h-0.5 bg-[#c5a059] transition-all duration-300 ${
                (link.page === 'menu' && currentPage === 'menu') ? 'w-full' : 'w-0 group-hover:w-full'
              }`} />
            </a>
          ))}
        </nav>

        {/* Action CTAs */}
        <div className="hidden sm:flex items-center gap-3">
          {onNavigate && (
            <button
              onClick={() => onNavigate(currentPage === 'home' ? 'menu' : 'home')}
              className="px-5 py-2.5 bg-[#2d1911] border border-gold text-gold uppercase tracking-wider text-xs font-bold rounded-full hover:bg-gold hover:text-black hover:scale-105 hover:-translate-y-0.5 active:scale-95 transition-all duration-300 shadow-lg hover:shadow-[#c5a059]/30 cursor-pointer flex items-center gap-1.5"
            >
              <Coffee className="w-3.5 h-3.5" />
              {currentPage === 'home' ? 'Menu Page' : 'Home Page'}
            </button>
          )}

          <button
            onClick={onOpenReservation}
            className="px-5 py-2.5 border border-gold text-gold uppercase tracking-wider text-xs font-bold rounded-full hover:bg-gold hover:text-black hover:scale-105 hover:-translate-y-0.5 active:scale-95 transition-all duration-300 shadow-lg hover:shadow-[#c5a059]/30 cursor-pointer flex items-center gap-1.5"
          >
            <Calendar className="w-3.5 h-3.5" />
            Reserve Table
          </button>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="lg:hidden p-2 rounded-lg bg-[#140e0a] border border-[#281a12] text-[#e8dfd8] hover:text-[#c5a059]"
          aria-label="Toggle navigation menu"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Overlay */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-40 bg-[#0a0502]/98 backdrop-blur-2xl flex flex-col justify-between p-6 pt-24 border-b border-[#c5a059]/20 animate-in fade-in duration-300">
          <div className="flex flex-col gap-5">
            <div className="flex items-center justify-between border-b border-[#281a12] pb-4">
              <span className="flex items-center gap-2 text-xs text-[#c5a059]">
                <span className={`w-2.5 h-2.5 rounded-full ${status.isOpen ? 'bg-emerald-400 animate-pulse' : 'bg-amber-500'}`} />
                {status.statusText}
              </span>
              <span className="text-xs text-[#a8988b]">Edmonton, AB</span>
            </div>

            {navLinks.map(link => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href, link.page);
                }}
                className="text-xl serif font-medium text-[#eaddcf] hover:text-[#c5a059] transition-colors py-1 flex items-center justify-between"
              >
                <span>{link.name}</span>
                {link.page === 'menu' && <span className="menu-tag">Dedicated Page</span>}
              </a>
            ))}
          </div>

          <div className="flex flex-col gap-3 pt-6 border-t border-[#281a12]">
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                if (onNavigate) onNavigate(currentPage === 'home' ? 'menu' : 'home');
              }}
              className="w-full py-3 bg-[#2d1911] border border-[#c5a059] text-center text-xs font-bold text-[#c5a059] uppercase tracking-widest rounded-full hover:bg-[#c5a059] hover:text-black hover:scale-105 active:scale-95 transition-all duration-300 shadow-lg cursor-pointer"
            >
              {currentPage === 'home' ? 'Open Dedicated Full Menu Page' : 'Return to Main Home Page'}
            </button>

            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenReservation();
              }}
              className="w-full py-3 bg-gold text-black text-center text-xs font-bold uppercase tracking-widest rounded-full hover:brightness-110 hover:scale-105 active:scale-95 transition-all duration-300 shadow-lg cursor-pointer"
            >
              Reserve a Table
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
