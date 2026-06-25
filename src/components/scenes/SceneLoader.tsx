'use client';

import ParticleField from '@/components/effects/ParticleField';
import StarField from '@/components/effects/StarField';
import AnimatedText from '@/components/ui/AnimatedText';
import { useSceneTransition } from '@/hooks/useSceneTransition';
import { LOADING_TEXTS } from '@/lib/constants';
import { useJourneyStore } from '@/stores/journeyStore';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function SceneLoader() {
  const [textIndex, setTextIndex] = useState(0);
  const { advance } = useSceneTransition();
  const debugMode = useJourneyStore((s) => s.debugMode);

  useEffect(() => {
    console.info('[SceneLoader] mounted');
    return () => console.info('[SceneLoader] unmounted');
  }, []);

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setTextIndex((current) => Math.min(current + 1, LOADING_TEXTS.length - 1));
    }, 2300);

    if (textIndex === LOADING_TEXTS.length - 1) {
      const next = window.setTimeout(() => advance(), 2600);
      return () => {
        window.clearTimeout(timeout);
        window.clearTimeout(next);
      };
    }

    return () => window.clearTimeout(timeout);
  }, [advance, textIndex]);

  return (
    <section
      className={`relative flex min-h-screen-safe items-center justify-center overflow-hidden bg-[#05050d] text-white px-6 ${
        debugMode ? 'border-2 border-dashed border-amber-400' : ''
      }`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,216,100,0.08),_transparent_25%),radial-gradient(circle_at_bottom,_rgba(255,255,255,0.05),_transparent_20%)] pointer-events-none" />
      <StarField className="opacity-70" />
      <ParticleField count={80} speed={0.7} className="opacity-80" />

      <div className="relative z-10 max-w-3xl text-center">
        <p className="text-amber-200/70 uppercase tracking-[0.4em] text-xs mb-4">A Little Journey For Ritika ❤️</p>
        <AnimatedText
          variant="luxury"
          delay={0.2}
          className="text-4xl sm:text-5xl md:text-6xl font-semibold leading-tight text-white text-glow-gold"
        >
          {LOADING_TEXTS[textIndex]}
        </AnimatedText>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="mt-6 text-sm sm:text-base text-white/70 max-w-2xl mx-auto"
        >
          A premium invitation to a night designed with starlight, rose petals, and a little adventure.
        </motion.p>
      </div>
    </section>
  );
}
