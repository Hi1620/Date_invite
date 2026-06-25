'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface CountdownProps {
  start?: number;
  onComplete?: () => void;
}

export default function Countdown({ start = 5, onComplete }: CountdownProps) {
  const [count, setCount] = useState(start);

  useEffect(() => {
    if (count <= 0) {
      onComplete?.();
      return;
    }

    const timeout = window.setTimeout(() => setCount((current) => current - 1), 900);
    return () => window.clearTimeout(timeout);
  }, [count, onComplete]);

  return (
    <div className="relative flex items-center justify-center">
      <AnimatePresence mode="wait">
        <motion.div
          key={count}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.5 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="relative flex h-[140px] w-[140px] items-center justify-center rounded-full bg-white/10 text-6xl font-bold text-white shadow-[0_0_40px_rgba(255,255,255,0.2)]"
        >
          {count === 0 ? '✨' : count}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
