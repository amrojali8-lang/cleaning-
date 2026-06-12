/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import BeforeAfterSlider from './components/BeforeAfterSlider';
import WhyChooseUs from './components/WhyChooseUs';
import Testimonials from './components/Testimonials';
import CtaBanner from './components/CtaBanner';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [prefilledService, setPrefilledService] = useState('');

  const handleOpenBooking = (serviceType?: string) => {
    if (serviceType) {
      setPrefilledService(serviceType);
    } else {
      setPrefilledService('');
    }
    setIsBookingOpen(true);
  };

  const handleCloseBooking = () => {
    setIsBookingOpen(false);
  };

  return (
    <div className="min-h-screen bg-white text-slate-800 scroll-smooth selection:bg-sky-500 selection:text-white">
      {/* Structural sections of the single page application */}
      <Navbar onOpenBooking={handleOpenBooking} />
      
      <main>
        {/* Hero Banner Section */}
        <Hero onOpenBooking={() => handleOpenBooking()} />
        
        {/* Clean Service Categories */}
        <Services onOpenBooking={handleOpenBooking} />
        
        {/* Interactive Compare Slider (Before & After) */}
        <BeforeAfterSlider />

        {/* Benefits & Trust Highlights */}
        <WhyChooseUs />

        {/* Verified Client Testimonials */}
        <Testimonials />

        {/* Conversion Action Banner */}
        <CtaBanner onOpenBooking={() => handleOpenBooking()} />
      </main>

      {/* Global Interactive Footer */}
      <Footer />

      {/* Estimator Form & Online Booking Panel */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={handleCloseBooking}
        initialService={prefilledService}
      />
    </div>
  );
}

