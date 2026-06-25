'use client';

import ParticleField from '@/components/effects/ParticleField';
import RosePetals from '@/components/effects/RosePetals';
import AnimatedText from '@/components/ui/AnimatedText';
import LuxuryButton from '@/components/ui/LuxuryButton';
import { useSceneTransition } from '@/hooks/useSceneTransition';
import { useJourneyStore } from '@/stores/journeyStore';
import { motion } from 'framer-motion';
import { useEffect } from 'react';

export default function SceneRoseReveal() {
  const { advance } = useSceneTransition();
  const debugMode = useJourneyStore((s) => s.debugMode);

  useEffect(() => {
    console.info('[SceneRoseReveal] mounted');
    return () => console.info('[SceneRoseReveal] unmounted');
  }, []);

  return (
    <section className={`relative flex min-h-screen-safe flex-col items-center justify-center overflow-hidden bg-[#12081a] px-6 py-12 text-white ${
      debugMode ? 'border-2 border-dashed border-rose-400' : ''
    }`}>
      <RosePetals count={250} windStrength={1.3} className="opacity-90" />
      <ParticleField count={70} speed={0.5} className="opacity-90" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,_rgba(255,255,255,0.05),_transparent_25%)] pointer-events-none" />

      <div className="relative z-10 max-w-4xl text-center">
        <AnimatedText variant="luxury" className="text-4xl sm:text-5xl xl:text-6xl font-semibold text-glow-gold">
          Some stories begin quietly...
        </AnimatedText>
        <motion.p
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.9 }}
          className="mt-6 text-white/70 text-base sm:text-lg leading-8"
        >
          Under starlight and whispers, a memory takes shape.
        </motion.p>
        <AnimatedText variant="fadeUp" delay={0.6} className="mt-10 text-3xl sm:text-4xl font-semibold text-rose-200 text-glow-rose">
          And become unforgettable.
        </AnimatedText>

        <motion.div className="mt-12 flex justify-center">
          <LuxuryButton onClick={advance} variant="rose" size="lg">
            Continue the journey ✨
          </LuxuryButton>
        </motion.div>
      </div>
    </section>
  );
}
