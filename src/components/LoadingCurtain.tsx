import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SongHyCrest } from './Ornaments';
import { WEDDING_DATA } from '../data/weddingData';

interface LoadingCurtainProps {
  onComplete: () => void;
}

const CRITICAL_ASSETS = ['/images/a4.webp'];

export const LoadingCurtain: React.FC<LoadingCurtainProps> = ({ onComplete }) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      setVisible(false);
      window.setTimeout(onComplete, 480);
    };

    // Preload critical images without ever blocking the guest longer than 1.2s
    const preloadPromises = CRITICAL_ASSETS.map(
      (src) =>
        new Promise<void>((resolve) => {
          const img = new Image();
          img.onload = () => resolve();
          img.onerror = () => resolve();
          img.src = src;
        }),
    );

    const minDelay = new Promise<void>((resolve) => window.setTimeout(resolve, 750));
    const maxTimeout = window.setTimeout(finish, 1300);

    Promise.all([Promise.all(preloadPromises), minDelay]).then(() => {
      window.clearTimeout(maxTimeout);
      finish();
    });

    return () => window.clearTimeout(maxTimeout);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } }}
          className="red-silk-texture paper-grain fixed inset-0 z-[90] flex flex-col items-center justify-center px-6 text-center"
          role="status"
          aria-label="Đang mở thiệp cưới Hỷ Duyên"
        >
          <motion.div
            initial={{ scale: 0.86, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center"
          >
            <SongHyCrest className="h-20 w-20 sm:h-24 sm:w-24" fillColor="#D8B36A" />
            <p className="mt-5 font-display text-2xl tracking-[0.28em] text-[#FFFDF8] sm:text-3xl">
              {WEDDING_DATA.brand.name}
            </p>
            <p className="mt-2 font-serif text-xs italic tracking-[0.14em] text-[#ECD5A4]">
              {WEDDING_DATA.brand.tagline}
            </p>
            <div className="mt-6 h-[1px] w-32 overflow-hidden bg-[#D8B36A]/25">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ repeat: Infinity, duration: 1.1, ease: 'easeInOut' }}
                className="h-full w-1/2 bg-[#D8B36A]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
