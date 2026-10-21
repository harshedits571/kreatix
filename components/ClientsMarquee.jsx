'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

export default function ClientsMarquee({ clients = [] }) {
  const duplicatedClients = [...clients, ...clients, ...clients, ...clients];

  return (
    <section className="clients-section" id="clients">
      <motion.div 
        className="clients-title"
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        Worked with:
      </motion.div>
      <div className="client-track" id="clients-track">
        {duplicatedClients.map((c, i) => (
          <motion.div 
            className="client-item" 
            key={`${c.id}-${i}`}
            whileHover={{ y: -3, scale: 1.04, borderColor: '#0066FF' }}
            transition={{ type: "spring", stiffness: 400, damping: 20 }}
          >
            <img 
              src={c.avatar} 
              alt={c.name} 
              className="client-avatar" 
              loading="lazy" 
              onError={(e) => {
                e.target.src = "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100";
              }}
            />
            <div className="client-item-info">
              <div className="client-name">
                <span>{c.name}</span>
                <CheckCircle2 size={16} className="verified-icon" color="#0066FF" />
              </div>
              <div className="client-subscribers">{c.subs}</div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
