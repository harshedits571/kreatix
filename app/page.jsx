"use client";

import React, { useState, useEffect } from 'react';
import { nextStore, INITIAL_DATA } from '@/lib/store';

import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import ClientsMarquee from '@/components/ClientsMarquee';
import WorksPortfolio from '@/components/WorksPortfolio';
import ProcessSection from '@/components/ProcessSection';
import BeforeAfterSection from '@/components/BeforeAfterSection';
import Testimonials from '@/components/Testimonials';
import FaqSection from '@/components/FaqSection';
import BookingSection from '@/components/BookingSection';
import Footer from '@/components/Footer';
import LightboxModal from '@/components/LightboxModal';

export default function HomePage() {
  const [data, setData] = useState(INITIAL_DATA);
  const [modalItem, setModalItem] = useState(null);
  const [isBookingModal, setIsBookingModal] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Load local storage & sync with Firebase
    const snap = nextStore.getSnapshot();
    setData(snap);

    nextStore.syncFirestore().then(() => {
      setData(nextStore.getSnapshot());
    });
  }, []);

  const handleOpenModal = (item) => {
    setIsBookingModal(false);
    setModalItem(item);
  };

  const handleBookingSuccess = (booking) => {
    setIsBookingModal(true);
    setModalItem(booking);
    setData(nextStore.getSnapshot());
  };

  const handleCloseModal = () => {
    setModalItem(null);
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: (data.faqs || INITIAL_DATA.faqs || []).map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer,
      },
    })),
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Navbar />
      <Hero 
        settings={data.settings} 
        row1={data.marqueeRow1} 
        row2={data.marqueeRow2} 
        row3={data.marqueeRow3}
        onOpenModal={handleOpenModal} 
      />
      <ClientsMarquee clients={data.clients} />
      <ProcessSection />
      <BeforeAfterSection items={data.beforeAfter} />
      <Testimonials testimonials={data.testimonials} />
      <FaqSection faqs={data.faqs} />
      <Footer />

      <LightboxModal 
        item={modalItem} 
        onClose={handleCloseModal} 
        isBookingSuccess={isBookingModal} 
      />
    </main>
  );
}
