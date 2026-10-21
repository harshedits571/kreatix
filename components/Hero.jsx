"use client";

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export default function Hero({ settings, row1 = [], row2 = [], row3 = [], onOpenModal }) {
  // Ensure robust fallback data for all 3 marquee rows
  const safeRow1 = row1 && row1.length > 0 ? row1 : [];
  const safeRow2 = row2 && row2.length > 0 ? row2 : safeRow1;
  const safeRow3 = row3 && row3.length > 0 ? row3 : safeRow1;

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
    <section className="hero-integrated-section" id="hero">
      {/* 3-Row Background Scrolling Marquee Animation */}
      <div className="hero-marquee-backdrop" aria-hidden="true">
        {/* Soft edge fade overlays */}
        <div className="hero-fade-overlay-left" />
        <div className="hero-fade-overlay-right" />

        <div className="hero-marquee-tracks">
          {/* Row 1: Scrolling Left */}
          <div className="hero-thumb-row row-right-to-left">
            {dupRow1.map((item, idx) => (
              <div 
                className="hero-thumb-card" 
                key={`h-r1-${item.id}-${idx}`}
                onClick={() => handleCardClick(item)}
              >
                <img src={item.img} alt={item.title} loading="eager" />
              </div>
            ))}
          </div>

          {/* Row 2: Scrolling Right (Staggered Offset) */}
          <div className="hero-thumb-row row-left-to-right hero-row-offset-2">
            {dupRow2.map((item, idx) => (
              <div 
                className="hero-thumb-card" 
                key={`h-r2-${item.id}-${idx}`}
                onClick={() => handleCardClick(item)}
              >
                <img src={item.img} alt={item.title} loading="eager" />
              </div>
            ))}
          </div>

          {/* Row 3: Scrolling Left */}
          <div className="hero-thumb-row row-right-to-left hero-row-offset-3">
            {dupRow3.map((item, idx) => (
              <div 
                className="hero-thumb-card" 
                key={`h-r3-${item.id}-${idx}`}
                onClick={() => handleCardClick(item)}
              >
                <img src={item.img} alt={item.title} loading="eager" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Center Floating Content with Radial Glass Mask */}
      <div className="hero-center-glass-mask">
        <motion.div 
          className="hero-center-content"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* 1. Top Pill Badge: 400M+ views generated (no CTR) */}
          <div className="hero-exact-badge">
            <span className="hero-exact-dot" />
            <span className="hero-exact-badge-text">
              400M+ views generated
            </span>
          </div>

          {/* 2. Heading: Thumbnail Strategy That Gets Clicks */}
          <h1 className="hero-compact-title">
            Thumbnail Strategy That Gets <span className="hero-title-accent">Clicks</span>
          </h1>

          {/* 3. Small Subline: Trusted by Top Creators. Built for Results. */}
          <p className="hero-compact-subline">
            Trusted by Top Creators. Built for Results.
          </p>

          {/* 4. Action Buttons: Get started and portfolio */}
          <div className="hero-compact-actions">
            <motion.a 
              href="#booking" 
              onClick={(e) => handleScrollTo(e, 'booking')}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="hero-btn-primary"
            >
              <span>Get started</span>
              <ArrowUpRight size={16} strokeWidth={2.5} />
            </motion.a>
            
            <Link 
              href="/work" 
              className="hero-btn-secondary"
            >
              <motion.span
                style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
              >
                <span>Portfolio</span>
              </motion.span>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
