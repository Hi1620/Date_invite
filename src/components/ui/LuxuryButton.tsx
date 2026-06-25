'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface LuxuryButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: 'gold' | 'rose' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  disabled?: boolean;
  id?: string;
}

const variants = {
  gold: {
    bg: 'bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500',
    text: 'text-black',
    shadow: 'shadow-[0_0_30px_rgba(255,215,0,0.3)]',
    hoverShadow: '0 0 50px rgba(255,215,0,0.5), 0 0 100px rgba(255,215,0,0.2)',
  },
  rose: {
    bg: 'bg-gradient-to-r from-rose-500 via-pink-500 to-rose-500',
    text: 'text-white',
    shadow: 'shadow-[0_0_30px_rgba(255,77,109,0.3)]',
    hoverShadow: '0 0 50px rgba(255,77,109,0.5), 0 0 100px rgba(255,77,109,0.2)',
  },
  ghost: {
    bg: 'bg-white/5 border border-white/20',
    text: 'text-white',
    shadow: '',
    hoverShadow: '0 0 30px rgba(255,255,255,0.1)',
  },
};

const sizes = {
  sm: 'px-6 py-2.5 text-sm',
  md: 'px-8 py-3.5 text-base',
  lg: 'px-12 py-4.5 text-lg',
};

export default function LuxuryButton({
  children,
  onClick,
  variant = 'gold',
  size = 'md',
  className = '',
  disabled = false,
  id,
}: LuxuryButtonProps) {
  const style = variants[variant];

  return (
    <motion.button
      id={id}
      onClick={onClick}
      disabled={disabled}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{
        scale: 1.05,
        boxShadow: style.hoverShadow,
      }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 400, damping: 17 }}
      className={`
        relative overflow-hidden rounded-full font-medium tracking-wide
        ${style.bg} ${style.text} ${style.shadow} ${sizes[size]}
        disabled:opacity-50 disabled:cursor-not-allowed
        transition-all duration-300 no-select
        ${className}
      `}
    >
      {/* Animated shine */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
        initial={{ x: '-100%' }}
        animate={{ x: '200%' }}
        transition={{
          duration: 2,
          repeat: Infinity,
          repeatDelay: 3,
          ease: 'easeInOut',
        }}
      />

      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
      </span>
    </motion.button>
  );
}
