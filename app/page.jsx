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
  const [isSynced, setIsSynced] = useState(false);
  const [modalItem, setModalItem] = useState(null);
  const [isBookingModal, setIsBookingModal] = useState(false);

  useEffect(() => {
    let active = true;
    nextStore.syncFirestore()
      .then(() => {
        if (active) {
          setData(nextStore.getSnapshot());
        }
      })
      .finally(() => {
        if (active) setIsSynced(true);
      });
    return () => { active = false; };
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
      {!isSynced ? (
        <section className="hero-ref-section" aria-busy="true" style={{ minHeight: '88vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', padding: '120px 24px 60px' }}>
          <div style={{ width: '100%', maxWidth: 1200, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, opacity: 0.45, marginBottom: 42 }}>
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="skeleton-box" style={{ aspectRatio: '16/9', borderRadius: 14 }} />
            ))}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, width: '100%', maxWidth: 680 }}>
            <div className="skeleton-box" style={{ width: 200, height: 32, borderRadius: 999 }} />
            <div className="skeleton-box" style={{ width: '88%', height: 52, borderRadius: 12 }} />
            <div className="skeleton-box" style={{ width: '62%', height: 22, borderRadius: 8 }} />
            <div style={{ display: 'flex', gap: 12, marginTop: 10 }}>
              <div className="skeleton-box" style={{ width: 150, height: 46, borderRadius: 999 }} />
              <div className="skeleton-box" style={{ width: 140, height: 46, borderRadius: 999 }} />
            </div>
          </div>
          <div style={{ width: '100%', maxWidth: 1200, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, opacity: 0.45, marginTop: 42 }}>
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="skeleton-box" style={{ aspectRatio: '16/9', borderRadius: 14 }} />
            ))}
          </div>
        </section>
      ) : (
        <>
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
        </>
      )}
      <Footer />

      <LightboxModal 
        item={modalItem} 
        onClose={handleCloseModal} 
        isBookingSuccess={isBookingModal} 
      />
    </main>
  );
}
