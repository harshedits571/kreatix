'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, useMotionValue, useAnimationFrame, animate, wrap } from 'framer-motion';
import { CheckCircle2, Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Testimonials({ testimonials = [] }) {
  const [imgErrors, setImgErrors] = useState({});
  const [isPaused, setIsPaused] = useState(false);
  const isDragging = useRef(false);
  const trackRef = useRef(null);
  
  const displayList = testimonials && testimonials.length > 0 ? testimonials : [];
  // 4x duplicates ensures there are always cards spanning the entire screen on any display resolution
  const loopedList = [...displayList, ...displayList, ...displayList, ...displayList];

  const x = useMotionValue(0);
  const [singleSetWidth, setSingleSetWidth] = useState(0);

  // Measure exact width of 1 complete set of reviews (including gaps)
  useEffect(() => {
    const measureWidth = () => {
      if (trackRef.current && displayList.length > 0) {
        const cards = trackRef.current.children;
        if (cards && cards.length > displayList.length && cards[displayList.length]) {
          // Exact DOM offset distance from card 0 to the start of set 2
          const exactDistance = cards[displayList.length].offsetLeft - cards[0].offsetLeft;
          if (exactDistance > 0) {
            setSingleSetWidth(exactDistance);
            return;
          }
        }
      }
      // Fallback estimate: ~351px per card (335px + 16px gap)
      if (displayList.length > 0) {
        setSingleSetWidth(displayList.length * 351);
      }
    };

    measureWidth();
    // Re-check after images/fonts settle
    const timer = setTimeout(measureWidth, 200);
    window.addEventListener('resize', measureWidth);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', measureWidth);
    };
  }, [displayList.length]);

  // Frame-by-frame continuous GPU auto-scroll with seamless wrapping
  useAnimationFrame((t, delta) => {
    if (isPaused || isDragging.current || singleSetWidth === 0) return;
    // Smooth readable speed: 36px per second
    const moveBy = (36 * delta) / 1000;
    const current = x.get() - moveBy;
    x.set(wrap(-singleSetWidth, 0, current));
  });

  const handleStep = (direction) => {
    if (singleSetWidth === 0) return;
    const cardStep = singleSetWidth / displayList.length;
    const target = direction === 'left' ? x.get() + cardStep : x.get() - cardStep;

    animate(x, target, {
      duration: 0.45,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        x.set(wrap(-singleSetWidth, 0, latest));
      }
    });
  };

  const handleImgError = (id) => {
    setImgErrors(prev => ({ ...prev, [id]: true }));
  };

  const getInitials = (name = '') => {
    return name
      .split(' ')
      .filter(Boolean)
      .map(part => part[0])
      .slice(0, 2)
      .join('')
      .toUpperCase() || 'YT';
  };

  return (
    <section className="testimonials-section" id="testimonials">
      <div className="container">
        <div className="testimonials-header-row">
          <motion.div 
            className="section-header"
            style={{ marginBottom: 0, textAlign: 'left' }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="section-badge">Client Proof</span>
            <h2 className="section-title">Loved by <span className="highlight">Top Creators</span></h2>
            <p className="section-desc">Hear what leading YouTubers and production houses say about partnering with Aryan & Kreatix.</p>
          </motion.div>

          {/* Interactive Step Controls with continuous wrapping */}
          <div className="testimonials-nav-btns">
            <button 
              onClick={() => handleStep('left')} 
              className="testimonial-nav-btn" 
              aria-label="Previous review"
            >
              <ChevronLeft size={18} />
            </button>
            <button 
              onClick={() => handleStep('right')} 
              className="testimonial-nav-btn" 
              aria-label="Next review"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* 1 Row Infinite Continuous Sliding Track with edge fades */}
      <div className="testimonials-slider-container">
        <div className="testimonials-fade-left" />
        <div className="testimonials-fade-right" />

        <div 
          className="testimonials-slider-wrapper"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <motion.div 
            className="testimonials-slide-track"
            ref={trackRef}
            style={{ x, willChange: 'transform' }}
          >
            {loopedList.map((item, idx) => (
              <motion.div 
                className="testimonial-card testimonial-card-compact" 
                key={`${item.id || 't'}-${idx}`}
                whileHover={{ y: -4, boxShadow: "0 16px 36px -8px rgba(80, 177, 255, 0.18)" }}
              >
                <div className="testimonial-card-top">
                  <div className="testimonial-stars" aria-label="5 stars">
                    {[...Array(item.rating || 5)].map((_, sIdx) => (
                      <Star key={sIdx} size={14} fill="#F59E0B" color="#F59E0B" />
                    ))}
                  </div>
                  <div className="testimonial-quote-icon">
                    <Quote size={15} />
                  </div>
                </div>

                <p className="testimonial-text">
                  "{item.text}"
                </p>

                <div className="testimonial-author">
                  {item.avatar && !imgErrors[`${item.id}-${idx}`] ? (
                    <img 
                      src={item.avatar} 
                      alt={item.author} 
                      className="author-avatar" 
                      onError={() => handleImgError(`${item.id}-${idx}`)}
                    />
                  ) : (
                    <div className="author-avatar-fallback">
                      {getInitials(item.author)}
                    </div>
                  )}
                  <div className="author-info">
                    <div className="author-name">
                      <span>{item.author}</span>
                      <CheckCircle2 size={14} className="verified-badge-inline" color="#50B1FF" />
                    </div>
                    <div className="author-channel-badge">{item.channel}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
