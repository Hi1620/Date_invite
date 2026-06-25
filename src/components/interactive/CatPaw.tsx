'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface CatPawProps {
  className?: string;
}

export default function CatPaw({ className = '' }: CatPawProps) {
  const [isRevealed, setIsRevealed] = useState(false);
  const [showMessage, setShowMessage] = useState(false);

  const handleClick = () => {
    if (isRevealed) return;
    setIsRevealed(true);
    setShowMessage(true);
    setTimeout(() => setShowMessage(false), 3000);
  };

  return (
    <div className={`relative ${className}`}>
      {/* Hidden paw button */}
      <motion.button
        onClick={handleClick}
        whileHover={{ scale: 1.2, rotate: 10 }}
        whileTap={{ scale: 0.9 }}
        className="relative w-10 h-10 flex items-center justify-center cursor-pointer opacity-30 hover:opacity-80 transition-opacity"
        aria-label="Hidden cat paw easter egg"
      >
        <span className="text-2xl">🐾</span>
      </motion.button>

      {/* Reveal message */}
      <AnimatePresence>
        {showMessage && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.8 }}
            className="absolute -top-16 left-1/2 -translate-x-1/2 whitespace-nowrap
              px-4 py-2 rounded-xl glass text-amber-300 text-sm font-medium"
          >
            Of course I remembered cats 🐾
            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-white/5 rotate-45 border-b border-r border-white/10" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sparkle effect on reveal */}
      <AnimatePresence>
        {isRevealed && (
          <>
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0, opacity: 1 }}
                animate={{
                  scale: [0, 1.5],
                  opacity: [1, 0],
                  x: Math.cos((i / 6) * Math.PI * 2) * 30,
                  y: Math.sin((i / 6) * Math.PI * 2) * 30,
                }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, delay: i * 0.05 }}
                className="absolute top-1/2 left-1/2 w-1.5 h-1.5 rounded-full bg-amber-400"
              />
            ))}
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
