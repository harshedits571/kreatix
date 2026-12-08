"use client";

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function Hero({ settings, row1 = [], row2 = [], row3 = [], onOpenModal }) {
  // Ensure robust fallback data for marquee rows
  const safeRow1 = row1 && row1.length > 0 ? row1 : [];
  const safeRow2 = row2 && row2.length > 0 ? row2 : safeRow1;
  const safeRow3 = row3 && row3.length > 0 ? row3 : safeRow1;

  // Quadruple rows for continuous seamless infinite loop
  const dupRow1 = [...safeRow1, ...safeRow1, ...safeRow1, ...safeRow1];
  const dupRow2 = [...safeRow2, ...safeRow2, ...safeRow2, ...safeRow2];
  const dupRow3 = [...safeRow3, ...safeRow3, ...safeRow3, ...safeRow3];

  const handleScrollTo = (e, id) => {
    e.preventDefault();
    if (typeof window !== 'undefined' && window.__lenis) {
      const el = document.getElementById(id);
      if (el) {
        window.__lenis.scrollTo(el, { offset: -85, duration: 1.35 });
        return;
      }
    }
    const el = document.getElementById(id);
    if (el) {
      const navOffset = 90;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const handleCardClick = (item) => {
    if (onOpenModal) {
      onOpenModal({
        title: item.title,
        image: item.img,
        creator: "Featured Viral Concept",
        handle: "@KreatixDesign",
        views: "10M+ Views",
        category: "High CTR Masterpiece",
        description: "Custom-crafted visual composition engineered with high emotional contrast and dynamic lighting for peak YouTube suggested placement."
      });
    }
  };

  return (
    <section className="hero-ref-section" id="hero">
      {/* 3-Row Background Scrolling Marquee */}
      <div className="hero-ref-marquee-wrapper" aria-hidden="true">
        {/* Row 1: Top scrolling row */}
        <div className="hero-ref-track row-right-to-left">
          {dupRow1.map((item, idx) => (
            <div 
              className="hero-ref-thumb" 
              key={`h-r1-${item.id}-${idx}`}
              onClick={() => handleCardClick(item)}
            >
              <img src={item.img} alt={item.title} loading="eager" />
            </div>
          ))}
        </div>

        {/* Row 2: Middle scrolling row (Offset) */}
        <div className="hero-ref-track row-left-to-right hero-ref-track-offset">
          {dupRow2.map((item, idx) => (
            <div 
              className="hero-ref-thumb" 
              key={`h-r2-${item.id}-${idx}`}
              onClick={() => handleCardClick(item)}
            >
              <img src={item.img} alt={item.title} loading="eager" />
            </div>
          ))}
        </div>

        {/* Row 3: Bottom scrolling row (Offset) */}
        <div className="hero-ref-track row-right-to-left hero-ref-track-offset-3">
          {dupRow3.map((item, idx) => (
            <div 
              className="hero-ref-thumb" 
              key={`h-r3-${item.id}-${idx}`}
              onClick={() => handleCardClick(item)}
            >
              <img src={item.img} alt={item.title} loading="eager" />
            </div>
          ))}
        </div>

        {/* Tight Center Radial White Fade Mask - Dissolves thumbnails only directly behind text */}
        <div className="hero-ref-center-radial" />
      </div>

      {/* Floating Center Typography & Actions Directly On Clean White Canvas (NO Box/Card/Border) */}
      <div className="hero-ref-content">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="hero-ref-text-container"
        >
          {/* Main Headline - Exact matching reference typography */}
          <h1 className="hero-ref-title">
            Strategic<br />
            Thumbnails That<br />
            Turn Views Into<br />
            <span className="hero-ref-results">Results!</span>
          </h1>

          {/* Two Action Buttons: Get started (blue) & View works (white) */}
          <div className="hero-ref-actions">
            <Link 
              href="/call" 
              className="hero-ref-btn-primary"
            >
              <motion.span
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
              >
                Get started
              </motion.span>
            </Link>
            
            <Link 
              href="/work" 
              className="hero-ref-btn-secondary"
            >
              <motion.span
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
              >
                View works
              </motion.span>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
