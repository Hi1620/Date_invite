'use client';

import { useGSAP } from '@gsap/react';
import { AnimatePresence, motion } from 'framer-motion';
import { gsap } from 'gsap';
import { useRef, useState } from 'react';

interface EnvelopeOpenProps {
  onOpen: () => void;
  className?: string;
}

export default function EnvelopeOpen({ onOpen, className = '' }: EnvelopeOpenProps) {
  const [stage, setStage] = useState<'sealed' | 'opening' | 'opened'>('sealed');
  const containerRef = useRef<HTMLDivElement>(null);
  const envelopeRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (stage !== 'opening' || !envelopeRef.current) return;

    const tl = gsap.timeline({
      onComplete: () => {
        setStage('opened');
        setTimeout(() => onOpen(), 500);
      },
    });

    tl.to(envelopeRef.current, {
      scale: 1.1,
      duration: 0.5,
      ease: 'power2.out',
    })
    .to('.envelope-flap', {
      rotateX: 180,
      duration: 0.8,
      ease: 'power2.inOut',
    })
    .to('.envelope-glow', {
      opacity: 1,
      scale: 1.5,
      duration: 0.6,
    }, '-=0.3')
    .to('.envelope-letter', {
      y: -80,
      opacity: 1,
      duration: 0.8,
      ease: 'power2.out',
    }, '-=0.2')
    .to(envelopeRef.current, {
      scale: 0.9,
      opacity: 0,
      duration: 0.5,
      delay: 0.3,
    });
  }, { dependencies: [stage], scope: containerRef });

  return (
    <div ref={containerRef} className={`relative flex items-center justify-center ${className}`}>
      <motion.div
        ref={envelopeRef}
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        onClick={() => stage === 'sealed' && setStage('opening')}
        className={`relative w-64 h-44 sm:w-80 sm:h-56 ${stage === 'sealed' ? 'cursor-pointer' : ''}`}
      >
        {/* Envelope glow */}
        <div className="envelope-glow absolute inset-0 bg-amber-400/0 rounded-2xl blur-3xl scale-100 opacity-0" />

        {/* Envelope body */}
        <div className="absolute inset-0 bg-gradient-to-b from-amber-50 to-amber-100 rounded-lg shadow-2xl overflow-hidden">
          {/* Inner shadow */}
          <div className="absolute inset-0 bg-gradient-to-t from-amber-200/30 to-transparent" />

          {/* Decorative border */}
          <div className="absolute inset-2 border border-amber-300/30 rounded" />

          {/* Letter inside */}
          <div className="envelope-letter absolute bottom-4 left-1/2 -translate-x-1/2 w-[85%] h-[70%] bg-white rounded shadow-lg opacity-0 flex items-center justify-center">
            <p className="text-amber-800/60 text-sm italic font-serif">Dear Ritika...</p>
          </div>
        </div>

        {/* Envelope flap (top triangle) */}
        <div
          className="envelope-flap absolute top-0 left-0 right-0 h-1/2 origin-top"
          style={{ perspective: '800px', transformStyle: 'preserve-3d' }}
        >
          <div className="absolute inset-0">
            <svg viewBox="0 0 320 112" className="w-full h-full">
              <path
                d="M0,0 L160,112 L320,0 Z"
                fill="url(#flapGradient)"
                stroke="rgba(180,150,100,0.3)"
                strokeWidth="1"
              />
              <defs>
                <linearGradient id="flapGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f5e6cc" />
                  <stop offset="100%" stopColor="#e8d5b0" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>

        {/* Wax seal */}
        <AnimatePresence>
          {stage === 'sealed' && (
            <motion.div
              exit={{ scale: 1.5, opacity: 0, rotate: 45 }}
              transition={{ duration: 0.4 }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
            >
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-rose-600 to-rose-800 shadow-lg flex items-center justify-center border-2 border-rose-500/50">
                <span className="text-2xl">🐾</span>
              </div>
              {/* Seal glow */}
              <div className="absolute inset-0 rounded-full animate-pulse-glow" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Click hint */}
        {stage === 'sealed' && (
          <motion.p
            animate={{ opacity: [0.4, 0.8, 0.4] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-amber-300/60 text-xs whitespace-nowrap"
          >
            Tap to open ✨
          </motion.p>
        )}
      </motion.div>
    </div>
  );
}
