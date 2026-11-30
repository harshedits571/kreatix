'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import { 
  ArrowRight, 
  Sparkles, 
  Layers, 
  Crosshair, 
  Boxes, 
  CheckCircle2, 
  ExternalLink 
} from 'lucide-react';

// Premium smooth easing curve for luxury modern web feel
const premiumEase = [0.16, 1, 0.3, 1];

export default function AboutPage() {
  const marqueeItems = [
    'NOT MEDIOCRE',
    'NOT SKIPPABLE',
    'NOT AVERAGE',
    'NOT FORGETTABLE',
    'NOT MEDIOCRE',
    'NOT SKIPPABLE',
    'NOT AVERAGE',
    'NOT FORGETTABLE'
  ];

  return (
    <div className="about-page-wrapper">
      <Navbar />

      {/* =========================================================================
          HERO SECTION: "Hey, it's me" + Aryan with Laptop (Full-Bleed Split Layout)
          ========================================================================= */}
      <section className="about-hero-section">
        {/* Full-width stage with Aryan centered across the split */}
        <div className="about-hero-stage">
          {/* Character fade-up entrance */}
          <motion.img 
            src="/aryan-hero-up.png" 
            alt="Aryan holding laptop" 
            className="about-hero-full-img"
            initial={{ opacity: 0, y: 55, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            transition={{ duration: 0.95, ease: premiumEase, delay: 0.08 }}
          />

          {/* Camera Rule of Thirds grid lines overlay */}
          <motion.div 
            className="about-hero-grid-lines" 
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
          >
            <span className="hero-grid-v1" />
            <span className="hero-grid-v2" />
            <span className="hero-grid-h1" />
            <span className="hero-grid-h2" />
          </motion.div>

          {/* Floating UI Layout Container */}
          <div className="about-hero-content-layer">

            {/* "Hey, it's me" placed bigger near his face - fade up and glide in */}
            <motion.div 
              className="about-hero-face-callout"
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, ease: premiumEase, delay: 0.22 }}
            >
              <h1 className="about-hero-handwritten-title">
                Hey,<br />
                it’s me
              </h1>

              {/* Sweeping curved arrow pointing at face/chest */}
              <motion.svg 
                className="about-hero-pointer-arrow" 
                viewBox="0 0 200 90" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
                initial={{ opacity: 0, scale: 0.85, rotate: -3 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: 0.7, ease: premiumEase, delay: 0.42 }}
              >
                <path 
                  d="M 6 8 C 6 45, 12 75, 48 82 C 90 90, 140 65, 175 28" 
                  stroke="#0F172A" 
                  strokeWidth="3.4" 
                  strokeLinecap="round" 
                  fill="none" 
                />
                <path 
                  d="M 148 18 L 175 28 L 154 52" 
                  stroke="#0F172A" 
                  strokeWidth="3.4" 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  fill="none" 
                />
              </motion.svg>
            </motion.div>

            {/* Strategy caption placed directly below the laptop */}
            <motion.div 
              className="about-hero-laptop-caption"
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, ease: premiumEase, delay: 0.34 }}
            >
              <p className="about-hero-caption-text">
                Aryan —<br />
                thumbnail strategist,<br />
                <span className="about-hero-caption-blue">3–4 years deep.</span>
              </p>
              <div className="about-hero-caption-stars">
                <span className="hero-star-cyan">✦</span>
                <span className="hero-star-dark">✦</span>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 2: "THE SHORT VERSION"
          ========================================================================= */}
      <section className="about-short-version-section">
        <div className="about-content-container">
          
          <motion.div 
            className="about-short-badge"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, ease: premiumEase }}
          >
            <span className="about-short-badge-star">✦</span> THE SHORT VERSION
          </motion.div>

          <motion.div
            className="about-short-header-group"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.65, ease: premiumEase }}
          >
            <h2 className="about-short-name">
              I’m Aryan<span className="about-short-cyan-dot">.</span>
            </h2>
            <div className="about-short-subhead">
              I design thumbnails people <span className="about-pill-can-skip">can’t skip.</span>
            </div>
          </motion.div>

          <div className="about-short-grid">
            <motion.div 
              className="about-short-text-col"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.65, ease: premiumEase, delay: 0.1 }}
            >
              <p>
                For the last 3–4 years I’ve lived inside the YouTube feed, studying why one thumbnail wins the click and another gets scrolled past. Along the way I’ve worked with some of the world’s top creators as their thumbnail strategist, and helped them pull in <strong>500M+ views.</strong>
              </p>
            </motion.div>

            <motion.div 
              className="about-right-now-wrapper"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.65, ease: premiumEase, delay: 0.2 }}
            >
              <div className="about-right-now-card">
                <div className="about-right-now-badge">RIGHT NOW</div>
                <h3 className="about-right-now-title">
                  Building Kreatix,<br />
                  a small team<br />
                  with a very big<br />
                  aim.
                </h3>
              </div>
              <span className="about-right-now-star" aria-hidden="true">✦</span>
            </motion.div>
          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 3: INFINITE DARK MARQUEE TICKER
          ========================================================================= */}
      <motion.div 
        className="about-marquee-bar"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="about-marquee-track">
          {[...marqueeItems, ...marqueeItems, ...marqueeItems].map((text, i) => (
            <span key={i} className="about-marquee-item">
              {text} <span className="about-marquee-star">✦</span>
            </span>
          ))}
        </div>
      </motion.div>

      {/* =========================================================================
          SECTION 4: 4-METRIC STAT CARDS
          ========================================================================= */}
      <section className="about-metrics-section">
        <motion.div 
          className="about-metrics-container"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.12 }
            }
          }}
        >
          <motion.div 
            className="about-metric-col"
            variants={{
              hidden: { opacity: 0, y: 26 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: premiumEase } }
            }}
          >
            <div className="about-metric-num">500M+</div>
            <div className="about-metric-label">views generated<br />for creators</div>
          </motion.div>
          <div className="about-metric-divider"></div>

          <motion.div 
            className="about-metric-col"
            variants={{
              hidden: { opacity: 0, y: 26 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: premiumEase } }
            }}
          >
            <div className="about-metric-num">3–4</div>
            <div className="about-metric-label">years of designing<br />thumbnails</div>
          </motion.div>
          <div className="about-metric-divider"></div>

          <motion.div 
            className="about-metric-col"
            variants={{
              hidden: { opacity: 0, y: 26 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: premiumEase } }
            }}
          >
            <div className="about-metric-num">Top</div>
            <div className="about-metric-label">creators worked with<br />as thumbnail strategist</div>
          </motion.div>
          <div className="about-metric-divider"></div>

          <motion.div 
            className="about-metric-col"
            variants={{
              hidden: { opacity: 0, y: 26 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: premiumEase } }
            }}
          >
            <div className="about-metric-num">#1</div>
            <div className="about-metric-label">the team we’re<br />building</div>
          </motion.div>
        </motion.div>
      </section>

      {/* =========================================================================
          SECTION 5: "WHAT I BELIEVE" & YOUTUBE FEED SIMULATOR
          ========================================================================= */}
      <section className="about-believe-section">
        <div className="about-content-container">
          
          <motion.div 
            className="about-believe-badge"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, ease: premiumEase }}
          >
            <span className="about-believe-badge-star">✦</span> WHAT I BELIEVE
          </motion.div>

          <div className="about-believe-header-row">
            <motion.div
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, ease: premiumEase }}
            >
              <h2 className="about-believe-headline">
                We don’t do<br />
                <span className="about-ghost-mediocre">mediocre</span><br />
                work.
              </h2>
              <p className="about-believe-sublead">
                Every concept we build has one job: be impossible to scroll past.
              </p>
            </motion.div>

            {/* Handwritten feed pointer annotation */}
            <motion.div 
              className="about-feed-annotation-block"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, ease: premiumEase, delay: 0.18 }}
            >
              <span className="about-handwritten-feed-note">
                this is your feed,<br />
                on a normal<br />
                day.
              </span>
              <svg 
                className="about-feed-arrow-svg" 
                viewBox="0 0 95 75" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
              >
                <path 
                  d="M 4 18 C 30 12, 66 18, 72 62" 
                  stroke="#0F172A" 
                  strokeWidth="3" 
                  strokeLinecap="round" 
                  fill="none" 
                />
                <path 
                  d="M 56 50 L 72 62 L 80 44" 
                  stroke="#0F172A" 
                  strokeWidth="3" 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  fill="none" 
                />
              </svg>
            </motion.div>
          </div>

          {/* YouTube Feed Grid Simulator (4 columns) with staggered fade up */}
          <motion.div 
            className="about-feed-grid-wrapper"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.08 }
              }
            }}
          >
            
            {/* Card 1: meh. */}
            <motion.div 
              className="about-feed-item"
              variants={{
                hidden: { opacity: 0, y: 22 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: premiumEase } }
              }}
            >
              <div className="about-feed-thumb-grey">meh.</div>
              <div className="about-feed-meta-skeleton">
                <span className="feed-skel-avatar"></span>
                <div className="feed-skel-lines">
                  <span className="feed-line line-1"></span>
                  <span className="feed-line line-2"></span>
                </div>
              </div>
            </motion.div>

            {/* Card 2: same old */}
            <motion.div 
              className="about-feed-item"
              variants={{
                hidden: { opacity: 0, y: 22 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: premiumEase } }
              }}
            >
              <div className="about-feed-thumb-grey">same old</div>
              <div className="about-feed-meta-skeleton">
                <span className="feed-skel-avatar"></span>
                <div className="feed-skel-lines">
                  <span className="feed-line line-1"></span>
                  <span className="feed-line line-2"></span>
                </div>
              </div>
            </motion.div>

            {/* Card 3: POP-OUT WINNER CARD ("YOU CAN'T ✦ / SKIP ME") */}
            <motion.div 
              className="about-feed-item about-winner-item"
              variants={{
                hidden: { opacity: 0, y: 28, scale: 0.94 },
                visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.68, ease: premiumEase } }
              }}
            >
              
              {/* Layered Pop-Out Thumbnail */}
              <div className="about-winner-thumb-wrapper">
                <div className="about-winner-shadow" aria-hidden="true" />
                <div className="about-winner-card">
                  <div className="about-winner-line1">
                    <span>YOU CAN’T</span>
                    <span className="about-winner-sparkle">✦</span>
                  </div>
                  <div className="about-winner-line2">
                    SKIP ME
                  </div>
                </div>
              </div>

              {/* Black Meta Skeleton below the pop-out thumbnail */}
              <div className="about-feed-meta-skeleton winner-meta">
                <span className="feed-skel-avatar winner-avatar"></span>
                <div className="feed-skel-lines">
                  <span className="feed-line line-1-winner"></span>
                  <span className="feed-line line-2-winner"></span>
                </div>
              </div>

              {/* Hand-drawn pointer note pointing to Card 3 */}
              <motion.div 
                className="about-winner-click-note"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: premiumEase, delay: 0.3 }}
              >
                <svg viewBox="0 0 70 50" fill="none" className="about-click-arrow-svg" xmlns="http://www.w3.org/2000/svg">
                  <path 
                    d="M 52 38 C 36 42, 20 34, 14 14" 
                    stroke="#0F172A" 
                    strokeWidth="2.8" 
                    strokeLinecap="round" 
                    fill="none" 
                  />
                  <path 
                    d="M 10 26 L 14 14 L 26 18" 
                    stroke="#0F172A" 
                    strokeWidth="2.8" 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    fill="none" 
                  />
                </svg>
                <span className="about-click-note-text">
                  this one gets the click. <span className="about-click-note-star">✦</span>
                </span>
              </motion.div>
            </motion.div>

            {/* Card 4: ok. */}
            <motion.div 
              className="about-feed-item"
              variants={{
                hidden: { opacity: 0, y: 22 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: premiumEase } }
              }}
            >
              <div className="about-feed-thumb-grey">ok.</div>
              <div className="about-feed-meta-skeleton">
                <span className="feed-skel-avatar"></span>
                <div className="feed-skel-lines">
                  <span className="feed-line line-1"></span>
                  <span className="feed-line line-2"></span>
                </div>
              </div>
            </motion.div>

            {/* Row 2 */}
            {/* Card 5: blah */}
            <motion.div 
              className="about-feed-item"
              variants={{
                hidden: { opacity: 0, y: 22 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: premiumEase } }
              }}
            >
              <div className="about-feed-thumb-grey">blah</div>
              <div className="about-feed-meta-skeleton">
                <span className="feed-skel-avatar"></span>
                <div className="feed-skel-lines">
                  <span className="feed-line line-1"></span>
                  <span className="feed-line line-2"></span>
                </div>
              </div>
            </motion.div>

            {/* Card 6: seen it */}
            <motion.div 
              className="about-feed-item"
              variants={{
                hidden: { opacity: 0, y: 22 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: premiumEase } }
              }}
            >
              <div className="about-feed-thumb-grey">seen it</div>
              <div className="about-feed-meta-skeleton">
                <span className="feed-skel-avatar"></span>
                <div className="feed-skel-lines">
                  <span className="feed-line line-1"></span>
                  <span className="feed-line line-2"></span>
                </div>
              </div>
            </motion.div>

            {/* Card 7: next. */}
            <motion.div 
              className="about-feed-item"
              variants={{
                hidden: { opacity: 0, y: 22 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: premiumEase } }
              }}
            >
              <div className="about-feed-thumb-grey">next.</div>
              <div className="about-feed-meta-skeleton">
                <span className="feed-skel-avatar"></span>
                <div className="feed-skel-lines">
                  <span className="feed-line line-1"></span>
                  <span className="feed-line line-2"></span>
                </div>
              </div>
            </motion.div>

            {/* Card 8: skip */}
            <motion.div 
              className="about-feed-item"
              variants={{
                hidden: { opacity: 0, y: 22 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: premiumEase } }
              }}
            >
              <div className="about-feed-thumb-grey">skip</div>
              <div className="about-feed-meta-skeleton">
                <span className="feed-skel-avatar"></span>
                <div className="feed-skel-lines">
                  <span className="feed-line line-1"></span>
                  <span className="feed-line line-2"></span>
                </div>
              </div>
            </motion.div>

          </motion.div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 6: "HOW I THINK" (BLUEPRINT TECHNICAL GRID)
          ========================================================================= */}
      <section className="about-think-section">
        <div className="about-content-container">
          
          <motion.div 
            className="about-think-badge"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, ease: premiumEase }}
          >
            <span className="about-think-badge-star">✦</span> HOW I THINK
          </motion.div>

          <motion.h2 
            className="about-think-headline"
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, ease: premiumEase }}
          >
            I reverse-engineer<br />
            the content game.
          </motion.h2>

          <motion.p 
            className="about-think-sublead"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, ease: premiumEase, delay: 0.1 }}
          >
            I read philosophy on the side. It taught me one habit that now runs my whole work: <em>don’t copy what works, understand why it works.</em>
          </motion.p>

          {/* 3 Step Process Container (Directly on blueprint grid with custom icons & dotted connectors) */}
          <div className="about-think-steps-container">
            {/* Curved dotted line connectors overlay */}
            <motion.div 
              className="about-think-connectors-overlay" 
              aria-hidden="true"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
            >
              <svg viewBox="0 0 960 76" fill="none" preserveAspectRatio="none" className="about-think-connectors-svg">
                <path d="M 82 38 Q 207 14 332 38" stroke="#0F172A" strokeWidth="2.2" strokeDasharray="3.5 4.5" fill="none" />
                <path d="M 421 38 Q 546 14 671 38" stroke="#0F172A" strokeWidth="2.2" strokeDasharray="3.5 4.5" fill="none" />
              </svg>
            </motion.div>

            <motion.div 
              className="about-think-steps-grid"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: { staggerChildren: 0.14 }
                }
              }}
            >
              
              {/* Step 1: Break it down */}
              <motion.div 
                className="about-think-step-col"
                variants={{
                  hidden: { opacity: 0, y: 28 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: premiumEase } }
                }}
              >
                <div className="about-think-icon-wrapper">
                  <svg width="76" height="76" viewBox="0 0 76 76" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="7" y="5" width="23" height="23" rx="1.5" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.5" />
                    <g transform="translate(47, 12) rotate(16)">
                      <rect x="-11.5" y="-11.5" width="23" height="23" rx="1.5" fill="#50B1FE" stroke="#0F172A" strokeWidth="2.5" />
                    </g>
                    <g transform="translate(20, 52) rotate(-14)">
                      <rect x="-11.5" y="-11.5" width="23" height="23" rx="1.5" fill="#50B1FE" stroke="#0F172A" strokeWidth="2.5" />
                    </g>
                    <g transform="translate(53, 50) rotate(14)">
                      <rect x="-11.5" y="-11.5" width="23" height="23" rx="1.5" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.5" />
                    </g>
                  </svg>
                </div>
                <div className="about-think-step-num">01</div>
                <h3 className="about-think-step-title">Break it down</h3>
                <p className="about-think-step-desc">
                  Forget the formats, trends and templates. Strip a video back to what’s actually happening when someone clicks.
                </p>
              </motion.div>

              {/* Step 2: Find the truth */}
              <motion.div 
                className="about-think-step-col"
                variants={{
                  hidden: { opacity: 0, y: 28 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: premiumEase } }
                }}
              >
                <div className="about-think-icon-wrapper">
                  <svg width="76" height="76" viewBox="0 0 76 76" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="38" cy="38" r="23" stroke="#0F172A" strokeWidth="2.5" />
                    <circle cx="38" cy="38" r="13.5" stroke="#0F172A" strokeWidth="2.5" />
                    <circle cx="38" cy="38" r="5" fill="#50B1FE" stroke="#0F172A" strokeWidth="2.5" />
                    <line x1="38" y1="7" x2="38" y2="15" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" />
                    <line x1="38" y1="61" x2="38" y2="69" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" />
                    <line x1="7" y1="38" x2="15" y2="38" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" />
                    <line x1="61" y1="38" x2="69" y2="38" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" />
                  </svg>
                </div>
                <div className="about-think-step-num">02</div>
                <h3 className="about-think-step-title">Find the truth</h3>
                <p className="about-think-step-desc">
                  Under the noise there are only a few real levers: curiosity, emotion, contrast and clarity. That’s the ground floor.
                </p>
              </motion.div>

              {/* Step 3: Rebuild it better */}
              <motion.div 
                className="about-think-step-col"
                variants={{
                  hidden: { opacity: 0, y: 28 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: premiumEase } }
                }}
              >
                <div className="about-think-icon-wrapper">
                  <svg width="76" height="76" viewBox="0 0 76 76" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="29.5" y="10" width="17" height="17" rx="1.5" fill="#0F172A" stroke="#0F172A" strokeWidth="2.5" />
                    <rect x="21" y="27" width="17" height="17" rx="1.5" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.5" />
                    <rect x="38" y="27" width="17" height="17" rx="1.5" fill="#50B1FE" stroke="#0F172A" strokeWidth="2.5" />
                    <rect x="12.5" y="44" width="17" height="17" rx="1.5" fill="#50B1FE" stroke="#0F172A" strokeWidth="2.5" />
                    <rect x="29.5" y="44" width="17" height="17" rx="1.5" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.5" />
                    <rect x="46.5" y="44" width="17" height="17" rx="1.5" fill="#50B1FE" stroke="#0F172A" strokeWidth="2.5" />
                  </svg>
                </div>
                <div className="about-think-step-num">03</div>
                <h3 className="about-think-step-title">Rebuild it better</h3>
                <p className="about-think-step-desc">
                  Build concepts from those truths, not from what everyone else already made. That’s how work stops looking average.
                </p>
              </motion.div>

            </motion.div>
          </div>

          {/* Brutalist 3D Dual-Layer Quote Box */}
          <motion.div 
            className="about-think-quote-wrapper"
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.75, ease: premiumEase, delay: 0.1 }}
          >
            <div className="about-think-quote-shadow" aria-hidden="true" />
            <div className="about-think-quote-card">
              <p>
                Don’t ask what’s trending. <em>Ask what’s true,</em> then build from there.
              </p>
            </div>
          </motion.div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 7: "WHAT I'M BUILDING" (KREATIX BLUE BANNER)
          ========================================================================= */}
      <section className="about-building-section">
        <div className="about-building-container">
          
          <motion.div 
            className="about-building-badge"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, ease: premiumEase }}
          >
            ✦ WHAT I’M BUILDING
          </motion.div>

          <div className="about-building-content-grid">
            
            <motion.div 
              className="about-building-left"
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, ease: premiumEase }}
            >
              <div className="about-brand-giant-logo">
                Kreatix <span className="about-brand-star-accent">✦</span>
              </div>

              <p className="about-brand-vision-quote">
                When anyone thinks about <em>YouTube thumbnails</em>, Kreatix should be the first name that comes to mind.
              </p>

              <div className="about-brand-pill-tags">
                <span className="brand-tag-pill">Thumbnail design</span>
                <span className="brand-tag-pill">Creative concepts</span>
                <span className="brand-tag-pill">YouTube packaging</span>
              </div>
            </motion.div>

            <motion.div 
              className="about-building-right"
              initial={{ opacity: 0, y: 26, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, ease: premiumEase, delay: 0.15 }}
            >
              <div className="about-rank-number">#1</div>
              <div className="about-rank-subtext">
                the team with the<br />
                biggest influence on<br />
                how thumbnails get<br />
                designed
              </div>
            </motion.div>

          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 8: "YOUR TURN" (CALL TO ACTION)
          ========================================================================= */}
      <section className="about-turn-section">
        <div className="about-content-container">
          
          <motion.div 
            className="about-section-badge-tag"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, ease: premiumEase }}
          >
            ✦ YOUR TURN
          </motion.div>

          <motion.h2 
            className="about-turn-headline"
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, ease: premiumEase }}
          >
            Let’s make your next<br />
            video <span className="about-turn-blue-box">unskippable.</span>
          </motion.h2>

          <div className="about-turn-action-row">
            <motion.div 
              className="about-turn-button-group"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.65, ease: premiumEase, delay: 0.1 }}
            >
              <Link href="/#booking" className="about-say-hi-btn">
                <span>Say hi</span>
                <ArrowRight size={18} />
              </Link>
              <span className="about-say-hi-note">no pressure, I don’t bite.</span>
            </motion.div>

            <motion.div 
              className="about-turn-avatar-badge"
              initial={{ opacity: 0, scale: 0.88, y: 18 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.65, ease: premiumEase, delay: 0.2 }}
            >
              <div className="about-avatar-ring">
                <img 
                  src="/about/aryan-avatar.jpg" 
                  alt="Aryan" 
                  className="about-avatar-img"
                />
              </div>
              <span className="about-avatar-sparkle">✦</span>
            </motion.div>
          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 9: CLEAN DARK FOOTER
          ========================================================================= */}
      <footer className="about-footer-bar">
        <motion.div 
          className="about-content-container about-footer-inner"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="about-footer-logo">✦ Kreatix</div>
          <div className="about-footer-copyright">
            © 2026 Kreatix · Made to be unskippable
          </div>
        </motion.div>
      </footer>

    </div>
  );
}
