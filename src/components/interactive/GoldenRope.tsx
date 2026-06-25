'use client';

import { useState, useRef, useCallback, useEffect } from 'react';
import { motion, useMotionValue, useTransform, useAnimation } from 'framer-motion';

interface GoldenRopeProps {
  onPull: () => void;
  className?: string;
}

export default function GoldenRope({ onPull, className = '' }: GoldenRopeProps) {
  const [isPulled, setIsPulled] = useState(false);
  const constraintsRef = useRef<HTMLDivElement>(null);
  const controls = useAnimation();
  const y = useMotionValue(0);
  const ropeLength = useTransform(y, [0, 150], [200, 350]);
  const glow = useTransform(y, [0, 150], [0, 1]);

  const handleDragEnd = useCallback(() => {
    if (y.get() > 100) {
      setIsPulled(true);
      controls.start({
        scale: [1, 1.2, 0],
        opacity: [1, 1, 0],
        transition: { duration: 0.8, ease: 'easeInOut' },
      });
      setTimeout(() => onPull(), 600);
    } else {
      // Snap back
      controls.start({ y: 0, transition: { type: 'spring', stiffness: 300, damping: 20 } });
    }
  }, [y, onPull, controls]);

  // Rope swing idle animation
  useEffect(() => {
    if (isPulled) return;
    const interval = setInterval(() => {
      controls.start({
        x: [0, 3, -3, 2, 0],
        transition: { duration: 4, ease: 'easeInOut' },
      });
    }, 5000);
    return () => clearInterval(interval);
  }, [isPulled, controls]);

  if (isPulled) return null;

  return (
    <div ref={constraintsRef} className={`relative flex flex-col items-center ${className}`}>
      {/* Ceiling mount */}
      <div className="w-4 h-4 rounded-full bg-gradient-to-b from-amber-300 to-amber-600 shadow-[0_0_15px_rgba(255,215,0,0.5)]" />

      {/* Rope */}
      <motion.div
        style={{ height: ropeLength }}
        className="w-[3px] bg-gradient-to-b from-amber-400 via-amber-500 to-amber-600 relative"
      >
        {/* Rope texture lines */}
        <div className="absolute inset-0 opacity-30">
          {Array.from({ length: 20 }).map((_, i) => (
            <div
              key={i}
              className="w-full h-px bg-amber-300/50"
              style={{ position: 'absolute', top: `${i * 5}%` }}
            />
          ))}
        </div>
      </motion.div>

      {/* Pull handle */}
      <motion.div
        drag="y"
        dragConstraints={{ top: 0, bottom: 150 }}
        dragElastic={0.1}
        onDragEnd={handleDragEnd}
        animate={controls}
        style={{ y }}
        whileHover={{ scale: 1.1 }}
        className="cursor-grab active:cursor-grabbing"
      >
        {/* Tassel */}
        <motion.div
          style={{ opacity: glow }}
          className="absolute -inset-4 bg-amber-400/20 rounded-full blur-xl"
        />
        <div className="w-8 h-12 relative">
          <div className="w-8 h-8 rounded-full bg-gradient-to-b from-amber-300 to-amber-600 shadow-[0_0_20px_rgba(255,215,0,0.4)] flex items-center justify-center">
            <div className="w-3 h-3 rounded-full bg-amber-200" />
          </div>
          {/* Tassel threads */}
          <div className="flex justify-center gap-[2px] mt-1">
            {[0, 1, 2, 3, 4].map((i) => (
              <motion.div
                key={i}
                className="w-[2px] h-4 bg-gradient-to-b from-amber-400 to-transparent rounded-full"
                animate={{ height: [16, 20, 16] }}
                transition={{ duration: 1.5, delay: i * 0.1, repeat: Infinity }}
              />
            ))}
          </div>
        </div>

        {/* Pull instruction */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.7, 0] }}
          transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
          className="text-amber-300/70 text-xs mt-4 whitespace-nowrap text-center"
        >
          ↓ Pull me ↓
        </motion.p>
      </motion.div>
    </div>
  );
}
