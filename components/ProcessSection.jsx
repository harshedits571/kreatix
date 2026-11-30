'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check, Sparkles, Layers, Palette } from 'lucide-react';

const cardVariants = {
  hidden: { opacity: 0, y: 35 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      delay: i * 0.15,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
};

export default function ProcessSection() {
  return (
    <section className="process-section" id="process">
      <div className="container">
        <motion.div 
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="section-badge">Streamlined Workflow</span>
          <h2 className="section-title">My <span className="highlight">Process</span></h2>
          <p className="section-desc">How we turn your raw ideas into viral, high-converting thumbnail masterpieces in 3 simple steps.</p>
        </motion.div>

        <div className="process-grid">
          
          {/* Step 01: Share video idea and title */}
          <motion.div 
            className="process-card"
            custom={0}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            whileHover={{ y: -8, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 350, damping: 25 }}
          >
            <div className="process-card-step-badge step-1-badge">01</div>
            <div className="process-visual-box">
              <motion.div 
                style={{ 
                  position: 'relative', 
                  height: '94%', 
                  aspectRatio: '4/5', 
                  borderRadius: '14px', 
                  overflow: 'hidden', 
                  boxShadow: '0 8px 24px rgba(0, 0, 0, 0.08)',
                  background: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
              >
                <img 
                  src="/Kreatix.in Chat Card Design.webp" 
                  alt="Share video idea and title" 
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                />
              </motion.div>
            </div>
            <h3 className="process-card-title">Share video idea and title</h3>
            <p className="process-card-desc">You share the video concept, script outline, and title options with us.</p>
          </motion.div>

          <motion.div 
            className="process-arrow process-arrow-1"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            animate={{ x: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
          >
            <ArrowRight size={32} strokeWidth={2.5} />
          </motion.div>

          {/* Step 02: Research and sketch */}
          <motion.div 
            className="process-card"
            custom={1}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            whileHover={{ y: -8, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 350, damping: 25 }}
          >
            <div className="process-card-step-badge step-2-badge">02</div>
            <div className="process-visual-box">
              <motion.div 
                style={{ 
                  position: 'relative', 
                  height: '94%', 
                  aspectRatio: '4/5', 
                  borderRadius: '14px', 
                  overflow: 'hidden', 
                  boxShadow: '0 8px 24px rgba(0, 0, 0, 0.08)',
                  background: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
              >
                <img 
                  src="/2.png" 
                  alt="Research and sketch" 
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                />
              </motion.div>
            </div>
            <h3 className="process-card-title">Research and sketch</h3>
            <p className="process-card-desc">We research competitor gaps and sketch multiple storyboard concepts for you to choose.</p>
          </motion.div>

          <motion.div 
            className="process-arrow process-arrow-2"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            animate={{ x: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 2.2, delay: 0.3, ease: "easeInOut" }}
          >
            <ArrowRight size={32} strokeWidth={2.5} />
          </motion.div>

          {/* Step 03: Final thumbnail */}
          <motion.div 
            className="process-card"
            custom={2}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            whileHover={{ y: -8, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 350, damping: 25 }}
          >
            <div className="process-card-step-badge step-3-badge">03</div>
            <div className="process-visual-box">
              <motion.div 
                style={{ 
                  position: 'relative', 
                  height: '94%', 
                  aspectRatio: '4/5', 
                  borderRadius: '14px', 
                  overflow: 'hidden', 
                  boxShadow: '0 8px 24px rgba(0, 0, 0, 0.08)',
                  background: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
              >
                <img 
                  src="/3rd.png" 
                  alt="Final thumbnail" 
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                />
              </motion.div>
            </div>
            <h3 className="process-card-title">Final thumbnail</h3>
            <p className="process-card-desc">We render 4k high CTR driven thumbnail.</p>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
