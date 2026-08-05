import React, { useState } from 'react';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { MenuSection } from './components/MenuSection';
import { FullMenuPage } from './components/FullMenuPage';
import { GallerySection } from './components/GallerySection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FaqSection } from './components/FaqSection';
import { InstagramFeed } from './components/InstagramFeed';
import { ReservationSection } from './components/ReservationSection';
import { LocationHoursSection } from './components/LocationHoursSection';
import { Footer } from './components/Footer';
import { ScrollReveal } from './components/ScrollReveal';
import { ItemModal } from './components/ItemModal';
import { MenuItem } from './types';

export default function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'menu'>('home');
  const [isReservationOpen, setIsReservationOpen] = useState(false);
  const [selectedItemModal, setSelectedItemModal] = useState<MenuItem | null>(null);

  const handleOpenReservation = () => {
    setIsReservationOpen(true);
    if (currentPage === 'menu') {
      setCurrentPage('home');
    }
    setTimeout(() => {
      const reservationElem = document.getElementById('reservation');
      if (reservationElem) {
        reservationElem.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  const handleNavigate = (page: 'home' | 'menu') => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#0a0502] text-[#eaddcf] relative selection:bg-[#c5a059] selection:text-black">
      {/* Custom Desktop Glowing Cursor */}
      <CustomCursor />

      {/* Top Glass Navigation Bar */}
      <Navbar 
        onOpenReservation={handleOpenReservation}
        currentPage={currentPage}
        onNavigate={handleNavigate}
      />

      {/* Main Content Router */}
      <main className="relative">
        {currentPage === 'home' ? (
          <>
            {/* 1. Hero Section */}
            <ScrollReveal direction="none">
              <Hero onOpenReservation={handleOpenReservation} />
            </ScrollReveal>

            {/* 2. Story & Heritage About Section */}
            <AboutSection />

            {/* 3. Menu Section with 3D Rotating Carousel & Grid */}
            <ScrollReveal direction="up" delay={0.1}>
              <MenuSection 
                onOpenReservation={handleOpenReservation}
                onNavigateToFullMenu={() => handleNavigate('menu')}
              />
            </ScrollReveal>

            {/* 4. Visual Gallery Section */}
            <ScrollReveal direction="up" delay={0.1}>
              <GallerySection onOpenReservation={handleOpenReservation} />
            </ScrollReveal>

            {/* 5. Testimonials & Reviews Section */}
            <ScrollReveal direction="up" delay={0.1}>
              <TestimonialsSection />
            </ScrollReveal>

            {/* 6. FAQ Section */}
            <ScrollReveal direction="up" delay={0.1}>
              <FaqSection />
            </ScrollReveal>

            {/* 7. Instagram Feed Section */}
            <ScrollReveal direction="up" delay={0.1}>
              <InstagramFeed />
            </ScrollReveal>

            {/* 8. Table Reservation Section */}
            <ScrollReveal direction="up" delay={0.1}>
              <ReservationSection
                isOpenModal={isReservationOpen}
                onCloseModal={() => setIsReservationOpen(false)}
              />
            </ScrollReveal>

            {/* 9. Location, Interactive Map & Operating Hours Section */}
            <ScrollReveal direction="up" delay={0.1}>
              <LocationHoursSection />
            </ScrollReveal>
          </>
        ) : (
          /* Dedicated Whole Menu Page */
          <FullMenuPage
            onBackToHome={() => handleNavigate('home')}
            onSelectItem={(item) => setSelectedItemModal(item)}
            onOpenReservation={handleOpenReservation}
          />
        )}
      </main>

      {/* Shared Item Detail Modal */}
      <ItemModal
        item={selectedItemModal}
        onClose={() => setSelectedItemModal(null)}
        onSelectReservation={handleOpenReservation}
      />

      {/* Footer Section */}
      <Footer />
    </div>
  );
}
