'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Quote, Star } from 'lucide-react';

export default function Testimonials({ testimonials = [] }) {
  const [imgErrors, setImgErrors] = useState({});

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
        <motion.div 
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="section-badge">Client Proof</span>
          <h2 className="section-title">Loved by <span className="highlight">Top Creators</span></h2>
          <p className="section-desc">Hear what leading YouTubers and production houses say about partnering with Aryan & Kreatix.</p>
        </motion.div>

        <div className="testimonials-grid">
          {testimonials.map((item, idx) => (
            <motion.div 
              className="testimonial-card" 
              key={item.id || idx}
              initial={{ opacity: 0, y: 30, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -6, boxShadow: "0 20px 48px -10px rgba(80, 177, 255, 0.16)" }}
            >
              <div className="testimonial-card-top">
                <div className="testimonial-stars" aria-label="5 stars">
                  {[...Array(item.rating || 5)].map((_, sIdx) => (
                    <Star key={sIdx} size={16} fill="#F59E0B" color="#F59E0B" />
                  ))}
                </div>
                <div className="testimonial-quote-icon">
                  <Quote size={20} />
                </div>
              </div>

              <p className="testimonial-text">
                "{item.text}"
              </p>

              <div className="testimonial-author">
                {item.avatar && !imgErrors[item.id] ? (
                  <img 
                    src={item.avatar} 
                    alt={item.author} 
                    className="author-avatar" 
                    onError={() => handleImgError(item.id)}
                  />
                ) : (
                  <div className="author-avatar-fallback">
                    {getInitials(item.author)}
                  </div>
                )}
                <div className="author-info">
                  <div className="author-name">
                    <span>{item.author}</span>
                    <CheckCircle2 size={15} className="verified-badge-inline" color="#50B1FF" />
                  </div>
                  <div className="author-channel-badge">{item.channel}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
