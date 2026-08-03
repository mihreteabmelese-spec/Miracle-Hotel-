/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { WhyStay } from './components/WhyStay';
import { Amenities } from './components/Amenities';
import { Rooms } from './components/Rooms';
import { Dining } from './components/Dining';
import { GuestExperience } from './components/GuestExperience';
import { Location } from './components/Location';
import { Airport } from './components/Airport';
import { Gallery } from './components/Gallery';
import { Booking } from './components/Booking';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';
import { DeveloperModal } from './components/DeveloperModal';
import { BackToTop } from './components/BackToTop';

export default function App() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [isDeveloperModalOpen, setIsDeveloperModalOpen] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState<string | undefined>(undefined);

  const handleOpenBookingModal = (roomType?: string) => {
    if (roomType) {
      setSelectedRoom(roomType);
    }
    setIsBookingModalOpen(true);
  };

  return (
    <ThemeProvider>
      <div className="font-sans text-[#1C1410] bg-[#FAF8F4] dark:bg-[#1A120E] dark:text-[#FDFBF7] antialiased selection:bg-gold-500 selection:text-dark transition-colors duration-400">
        <Navbar 
          onOpenBookingModal={() => handleOpenBookingModal()} 
          onOpenDeveloperModal={() => setIsDeveloperModalOpen(true)} 
        />
        <main>
          <Hero onOpenBookingModal={() => handleOpenBookingModal()} />
          <Rooms onOpenBookingModal={(room) => handleOpenBookingModal(room)} />
          <About />
          <WhyStay />
          <Amenities />
          <Dining />
          <Location />
          <Airport />
          <GuestExperience />
          <Gallery />
          <Booking />
          <Contact />
        </main>
        <Footer />
        <BackToTop />

        {/* Interactive Modals */}
        <BookingModal 
          isOpen={isBookingModalOpen} 
          onClose={() => {
            setIsBookingModalOpen(false);
            setSelectedRoom(undefined);
          }} 
          selectedRoom={selectedRoom}
        />
        <DeveloperModal 
          isOpen={isDeveloperModalOpen} 
          onClose={() => setIsDeveloperModalOpen(false)} 
        />
      </div>
    </ThemeProvider>
  );
}
