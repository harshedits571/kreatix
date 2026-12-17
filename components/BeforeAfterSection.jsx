'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, MoveHorizontal, Sparkles } from 'lucide-react';
import { getOptimizedImageUrl } from '@/lib/imageUrl';

function SingleBeforeAfterCard({ item }) {
  const [sliderPos, setSliderPos] = useState(50);
  const [containerWidth, setContainerWidth] = useState(0);
  const containerRef = useRef(null);
  const isDragging = useRef(false);

  useEffect(() => {
    if (!containerRef.current) return;
    const updateWidth = () => {
      if (containerRef.current) {
        setContainerWidth(containerRef.current.offsetWidth);
      }
    };
    updateWidth();
    const resizeObserver = new ResizeObserver(updateWidth);
    resizeObserver.observe(containerRef.current);
    return () => resizeObserver.disconnect();
  }, []);

  const handleMove = useCallback((clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    let offsetX = clientX - rect.left;
    offsetX = Math.max(0, Math.min(offsetX, rect.width));
    const percentage = (offsetX / rect.width) * 100;
    setSliderPos(percentage);
  }, []);

  const handleMouseDown = (e) => {
    isDragging.current = true;
    handleMove(e.clientX);
  };

  const handleTouchStart = (e) => {
    isDragging.current = true;
    if (e.touches.length > 0) {
      handleMove(e.touches[0].clientX);
    }
  };

  useEffect(() => {
    const handleGlobalMouseMove = (e) => {
      if (isDragging.current) {
        handleMove(e.clientX);
      }
    };
    const handleGlobalMouseUp = () => {
      isDragging.current = false;
    };
    const handleGlobalTouchMove = (e) => {
      if (isDragging.current && e.touches.length > 0) {
        handleMove(e.touches[0].clientX);
      }
    };
    const handleGlobalTouchEnd = () => {
      isDragging.current = false;
    };

    window.addEventListener('mousemove', handleGlobalMouseMove, { passive: true });
    window.addEventListener('mouseup', handleGlobalMouseUp);
    window.addEventListener('touchmove', handleGlobalTouchMove, { passive: true });
    window.addEventListener('touchend', handleGlobalTouchEnd);

    return () => {
      window.removeEventListener('mousemove', handleGlobalMouseMove);
      window.removeEventListener('mouseup', handleGlobalMouseUp);
      window.removeEventListener('touchmove', handleGlobalTouchMove);
      window.removeEventListener('touchend', handleGlobalTouchEnd);
    };
  }, [handleMove]);

  return (
    <motion.div 
      className="ba-card"
      initial={{ opacity: 0, y: 35, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -6, boxShadow: "0 24px 50px -10px rgba(80, 177, 255, 0.22)" }}
    >
      <div 
        className="ba-slider-container" 
        ref={containerRef}
        onMouseDown={handleMouseDown}
        onTouchStart={handleTouchStart}
      >
        {/* Concept (Wireframe Underneath) */}
        <img
          src={getOptimizedImageUrl(item.beforeImg, 828, 80)}
          alt="Concept"
          className="ba-image ba-image-before"
          loading="lazy"
          decoding="async"
          onError={(e) => {
            if (e.currentTarget.dataset.fallbackApplied) return;
            e.currentTarget.dataset.fallbackApplied = '1';
            e.currentTarget.src = item.beforeImg;
          }}
        />

        {/* Final Render (Overlaid with slider width) */}
        <div 
          className="ba-image-after-wrap" 
          style={{ 
            width: `${sliderPos}%`,
            transition: isDragging.current ? 'none' : 'width 0.4s cubic-bezier(0.16, 1, 0.3, 1)' 
          }}
        >
          <img 
            src={getOptimizedImageUrl(item.afterImg, 828, 80)} 
            alt="Final" 
            className="ba-image-after" 
            style={{ width: containerWidth ? `${containerWidth}px` : '100%' }}
            loading="lazy"
            decoding="async"
            onError={(e) => {
              if (e.currentTarget.dataset.fallbackApplied) return;
              e.currentTarget.dataset.fallbackApplied = '1';
              e.currentTarget.src = item.afterImg;
            }}
          />
        </div>

        {/* Handle */}
        <div 
          className="ba-handle" 
          style={{ 
            left: `${sliderPos}%`,
            transition: isDragging.current ? 'none' : 'left 0.4s cubic-bezier(0.16, 1, 0.3, 1)' 
          }}
        >
          <motion.div 
            className="ba-handle-button"
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
            style={{
              boxShadow: '0 0 20px rgba(80, 177, 255, 0.7), 0 4px 14px rgba(0, 0, 0, 0.25)'
            }}
          >
            <ChevronLeft size={14} strokeWidth={3} />
            <ChevronRight size={14} strokeWidth={3} style={{ marginLeft: -4 }} />
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

export default function BeforeAfterSection({ items = [] }) {
  return (
    <section className="before-after-section" id="before-after">
      <div className="container">
        <motion.div 
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          style={{ marginBottom: 36 }}
        >
          <h2 className="section-title">Before & <span className="highlight">After</span></h2>
        </motion.div>

        <div className="before-after-grid" id="before-after-grid">
          {items.map(item => (
            <SingleBeforeAfterCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}

