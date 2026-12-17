'use client';

import React, { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';

export default function SplashScreen() {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith('/admin');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (isAdmin || typeof window === 'undefined') return;
    if (sessionStorage.getItem('kreatix_splash_shown') === '1') return;

    setVisible(true);
    sessionStorage.setItem('kreatix_splash_shown', '1');

    const timer = setTimeout(() => {
      setVisible(false);
    }, 950);

    return () => clearTimeout(timer);
  }, [isAdmin]);

  if (isAdmin) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="kreatix-splash-overlay"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
          aria-hidden="true"
        >
          <motion.div
            className="kreatix-splash-inner"
            initial={{ opacity: 0, scale: 0.92, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.03 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="kreatix-splash-brand">
              <img
                src="/logo.png"
                alt="Kreatix"
                width={44}
                height={44}
                style={{ borderRadius: 12, objectFit: 'cover', display: 'block' }}
              />
              <span className="kreatix-splash-wordmark">KREATIX</span>
            </div>
            <div className="kreatix-splash-bar-track">
              <motion.div
                className="kreatix-splash-bar-fill"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
