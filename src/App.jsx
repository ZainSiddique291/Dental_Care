import { useState, useCallback } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import TrustHighlights from './components/TrustHighlights';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import WhyChooseUs from './components/WhyChooseUs';
import DentistsSection from './components/DentistsSection';
import AppointmentSection from './components/AppointmentSection';
import ReviewsSection from './components/ReviewsSection';
import FaqSection from './components/FaqSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import AppointmentModal from './components/AppointmentModal';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState('');

  const handleOpenBooking = useCallback((serviceTitle = '') => {
    setPreselectedService(serviceTitle);
    setModalOpen(true);
  }, []);

  const handleCloseBooking = useCallback(() => {
    setModalOpen(false);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#263746]">
      <Navbar onOpenBooking={() => handleOpenBooking('')} />

      <main className="flex-1">
        <HeroSection onOpenBooking={() => handleOpenBooking('')} />
        <TrustHighlights />
        <AboutSection />
        <ServicesSection onSelectService={handleOpenBooking} />
        <WhyChooseUs />
        <DentistsSection />
        <AppointmentSection selectedService={preselectedService} />
        <ReviewsSection />
        <FaqSection />
        <ContactSection />
      </main>

      <Footer />

      <AppointmentModal
        isOpen={modalOpen}
        onClose={handleCloseBooking}
        initialService={preselectedService}
      />
    </div>
  );
}
