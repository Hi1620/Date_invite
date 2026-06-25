'use client';

import { motion } from 'framer-motion';

interface FogLayerProps {
  className?: string;
  opacity?: number;
  speed?: number;
}

export default function FogLayer({ className = '', opacity = 0.18, speed = 25 }: FogLayerProps) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ x: '0%' }}
      animate={{ x: ['0%', '-30%', '0%'] }}
      transition={{ duration: speed, ease: 'easeInOut', repeat: Infinity }}
      className={
        `pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent blur-3xl ` +
        className
      }
      style={{ opacity }}
    />
  );
}
