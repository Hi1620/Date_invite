'use client';

import EnvelopeOpen from '@/components/interactive/EnvelopeOpen';
import AnimatedText from '@/components/ui/AnimatedText';
import { useSceneTransition } from '@/hooks/useSceneTransition';
import { useJourneyStore } from '@/stores/journeyStore';
import { motion } from 'framer-motion';
import { useEffect } from 'react';

export default function SceneEnvelope() {
  const { advance } = useSceneTransition();
  const debugMode = useJourneyStore((s) => s.debugMode);

  useEffect(() => {
    console.info('[SceneEnvelope] mounted');
    return () => console.info('[SceneEnvelope] unmounted');
  }, []);

  return (
    <section className={`relative flex min-h-screen-safe flex-col items-center justify-center overflow-hidden bg-[#1b130f] px-6 py-10 text-white ${
      debugMode ? 'border-2 border-dashed border-amber-300' : ''
    }`}>
      <div className="absolute inset-0 wood-texture bg-cover opacity-95" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent pointer-events-none" />
      <div className="absolute top-16 left-10 hidden h-28 w-28 rounded-full bg-white/5 blur-2xl sm:block" />
      <div className="absolute bottom-16 right-10 hidden h-28 w-28 rounded-full bg-amber-400/10 blur-2xl sm:block" />

      <div className="relative z-10 flex w-full max-w-5xl flex-col items-center gap-10 text-center">
        <AnimatedText variant="luxury" className="text-4xl sm:text-5xl xl:text-6xl font-semibold text-glow-gold">
          A letter waiting on a warm desk
        </AnimatedText>
        <AnimatedText variant="fadeUp" delay={0.2} className="text-base sm:text-lg text-white/70 max-w-2xl">
          The moment is ready. Touch the seal and feel the paper come alive.
        </AnimatedText>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="relative flex w-full max-w-lg flex-col items-center justify-center gap-8 rounded-[2.5rem] border border-white/10 bg-black/30 p-8 shadow-[0_30px_80px_rgba(0,0,0,0.45)] backdrop-blur-xl"
        >
          <div className="absolute -top-10 left-6 w-16 h-16 rounded-full bg-amber-300/10 blur-2xl" />
          <div className="absolute -bottom-10 right-8 w-20 h-20 rounded-full bg-white/10 blur-2xl" />
          <EnvelopeOpen onOpen={advance} />
          <p className="max-w-sm text-sm text-white/70">
            Tap the seal to open the envelope and reveal the story inside.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
