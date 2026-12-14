'use client';

import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, Sparkles, ArrowUpRight } from 'lucide-react';

export default function LightboxModal({ item, onClose, isBookingSuccess = false }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (item) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <AnimatePresence>
      <motion.div 
        className="modal-overlay active" 
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        style={{ zIndex: 10000 }}
      >
        <motion.div 
          className="modal-content" 
          onClick={(e) => e.stopPropagation()}
          initial={{ opacity: 0, scale: 0.92, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 20 }}
          transition={{ type: "spring", stiffness: 380, damping: 28 }}
          drag="y"
          dragConstraints={{ top: 0, bottom: 0 }}
          dragElastic={0.2}
          onDragEnd={(e, { offset, velocity }) => {
            if (offset.y > 140 || velocity.y > 500) {
              onClose();
            }
          }}
        >
          <motion.button 
            className="modal-close-btn" 
            onClick={onClose} 
            aria-label="Close modal"
            whileHover={{ scale: 1.15, rotate: 90 }}
            whileTap={{ scale: 0.9 }}
            transition={{ type: "spring", stiffness: 450, damping: 20 }}
          >
            <X size={20} />
          </motion.button>

          {isBookingSuccess ? (
            <div style={{ textAlign: 'center', padding: '44px 32px' }}>
              <motion.div 
                style={{ width: 72, height: 72, background: '#DCFCE7', color: '#16A34A', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}
                initial={{ scale: 0, rotate: -45 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 400, damping: 20, delay: 0.1 }}
              >
                <CheckCircle2 size={40} strokeWidth={2.5} />
              </motion.div>

              <h2 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: 8 }}>1-on-1 Strategy Call Confirmed!</h2>
              <p style={{ color: '#64748B', fontSize: '0.98rem', marginBottom: 24 }}>
                Thank you <strong>{item.creatorName}</strong>! Your packaging audit session is locked in for <strong>{item.preferredDate}</strong> at <strong>{item.preferredTime}</strong>.
              </p>

              <div style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: 16, padding: 20, textAlign: 'left', marginBottom: 24, fontSize: '0.92rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
                  <span style={{ color: '#64748B' }}>Selected Plan:</span>
                  <span style={{ fontWeight: 800, color: '#50B1FF' }}>{item.planTitle || 'Strategy Session'} ({item.amount || '₹1,999'})</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
                  <span style={{ color: '#64748B' }}>Creator Channel:</span>
                  <span style={{ fontWeight: 700 }}>{item.channelUrl}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
                  <span style={{ color: '#64748B' }}>Calendar Invite:</span>
                  <span style={{ fontWeight: 700, color: '#0F172A' }}>{item.email}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: '#64748B' }}>Status:</span>
                  <span style={{ fontWeight: 700, color: '#16A34A' }}>Payment & Slot Confirmed ✓</span>
                </div>
              </div>

              <motion.button 
                className="btn btn-primary" 
                style={{ width: '100%', justifyContent: 'center' }} 
                onClick={onClose}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                Awesome, See You Soon! 🚀
              </motion.button>
            </div>
          ) : (
            <div style={{ position: 'relative', overflow: 'hidden', background: '#0F172A' }}>
              <img
                src={item.image}
                alt={item.title || 'Thumbnail preview'}
                className="modal-hero-img"
                style={{ width: '100%', height: 'auto', maxHeight: '85vh', objectFit: 'contain', display: 'block' }}
              />
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

