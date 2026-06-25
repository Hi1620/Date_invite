'use client';

import FogLayer from '@/components/effects/FogLayer';
import ParticleField from '@/components/effects/ParticleField';
import Snowfall from '@/components/effects/Snowfall';
import StarField from '@/components/effects/StarField';
import CatPaw from '@/components/interactive/CatPaw';
import GoldenRope from '@/components/interactive/GoldenRope';
import AnimatedText from '@/components/ui/AnimatedText';
import { useSceneTransition } from '@/hooks/useSceneTransition';
import { useJourneyStore } from '@/stores/journeyStore';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function SceneSwitzerland() {
  const { advance } = useSceneTransition();
  const [hasPulled, setHasPulled] = useState(false);
  const debugMode = useJourneyStore((s) => s.debugMode);

  useEffect(() => {
    console.info('[SceneSwitzerland] mounted');
    return () => console.info('[SceneSwitzerland] unmounted');
  }, []);

  const handleRopePull = () => {
    setHasPulled(true);
    window.setTimeout(() => advance(), 900);
  };

  return (
    <section
      className={`relative flex min-h-screen-safe flex-col items-center justify-center overflow-hidden bg-[#06050f] text-white px-6 py-10 ${
        debugMode ? 'border-2 border-dotted border-pink-500' : ''
      }`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,241,181,0.08),_transparent_35%),radial-gradient(circle_at_30%_30%,_rgba(255,255,255,0.05),_transparent_30%)]" />
      <StarField className="opacity-90" />
      <Snowfall className="opacity-70" />
      <ParticleField count={80} speed={0.7} className="opacity-80" />
      <FogLayer opacity={0.16} speed={30} />

      <div className="relative z-10 flex w-full max-w-5xl flex-col items-center gap-12 text-center">
        <div className="space-y-3">
          <AnimatedText variant="luxury" className="text-5xl sm:text-6xl xl:text-7xl font-semibold text-glow-gold leading-tight">
            A Little Pause
          </AnimatedText>
          <AnimatedText variant="fadeUp" delay={0.2} className="text-base sm:text-lg text-white/60 max-w-2xl mx-auto leading-relaxed">
            Some moments are worth waiting for.
          </AnimatedText>
        </div>

        <div className="relative flex w-full max-w-xl flex-col items-center justify-center gap-8 rounded-[2rem] border border-white/10 bg-black/30 p-8 shadow-[0_0_70px_rgba(0,0,0,0.4)] backdrop-blur-2xl mt-8">
          <div className="rounded-full bg-amber-300/10 px-5 py-2 text-amber-200 text-xs uppercase tracking-[0.35em] text-center">
            Pull the rope to reveal the next chapter
          </div>

          <GoldenRope onPull={handleRopePull} />

          <p className="text-xs uppercase tracking-[0.35em] text-white/40">Hidden paws and secret warmth live here.</p>
        </div>
      </div>

      <div className="absolute bottom-10 right-10 opacity-0 sm:opacity-100">
        <CatPaw />
      </div>

      {hasPulled && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-black/10 to-black/90"
        />
      )}
    </section>
  );
}
