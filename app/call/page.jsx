"use client";

import React, { useState, useEffect } from 'react';
import { nextStore, INITIAL_DATA } from '@/lib/store';

import Navbar from '@/components/Navbar';
import BookingSection from '@/components/BookingSection';
import Footer from '@/components/Footer';
import LightboxModal from '@/components/LightboxModal';

export default function CallPage() {
  const [data, setData] = useState(INITIAL_DATA);
  const [isLoadingPlans, setIsLoadingPlans] = useState(true);
  const [modalItem, setModalItem] = useState(null);
  const [isBookingModal, setIsBookingModal] = useState(false);

  useEffect(() => {
    let active = true;
    const snap = nextStore.getSnapshot();
    if (snap) setData(snap);

    nextStore.syncFirestore()
      .then(() => {
        if (active) {
          setData(nextStore.getSnapshot());
        }
      })
      .finally(() => {
        if (active) {
          setIsLoadingPlans(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const handleBookingSuccess = (booking) => {
    setIsBookingModal(true);
    setModalItem(booking);
    setData(nextStore.getSnapshot());
  };

  const handleCloseModal = () => {
    setModalItem(null);
  };

  return (
    <main>
      <Navbar />
      <div style={{ paddingTop: '40px' }}>
        <BookingSection 
          settings={data.settings} 
          plans={data.strategyPlans || INITIAL_DATA.strategyPlans}
          bookings={data.bookings || []}
          isLoadingPlans={isLoadingPlans}
          onBookingSuccess={handleBookingSuccess} 
        />
      </div>
      <Footer />

      <LightboxModal 
        item={modalItem} 
        onClose={handleCloseModal} 
        isBookingSuccess={isBookingModal} 
      />
    </main>
  );
}
