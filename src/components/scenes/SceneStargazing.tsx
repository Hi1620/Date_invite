'use client';

import FogLayer from '@/components/effects/FogLayer';
import ParticleField from '@/components/effects/ParticleField';
import StarField from '@/components/effects/StarField';
import AnimatedText from '@/components/ui/AnimatedText';
import LuxuryButton from '@/components/ui/LuxuryButton';
import { useSceneTransition } from '@/hooks/useSceneTransition';
import { motion } from 'framer-motion';
import { useState } from 'react';

export default function SceneStargazing() {
  const { advance } = useSceneTransition();
  const [selectedStar, setSelectedStar] = useState(0);

  return (
    <section className="relative flex min-h-screen-safe flex-col items-center justify-center overflow-hidden bg-[#04050c] px-6 py-10 text-white">
      <StarField className="opacity-95" />
      <ParticleField count={45} speed={0.35} className="opacity-70" />
      <FogLayer opacity={0.12} speed={35} />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.05),_transparent_20%)] pointer-events-none" />

      <div className="relative z-10 flex w-full max-w-5xl flex-col items-center gap-10 text-center">
        <AnimatedText variant="luxury" className="text-4xl sm:text-5xl xl:text-6xl font-semibold text-glow-gold">
          Some dreams deserve a beautiful view.
        </AnimatedText>

        <div className="grid w-full gap-4 sm:grid-cols-3">
          {['Shooting Star', 'Night Glow', 'Wish'].map((label, index) => (
            <motion.button
              key={label}
              whileHover={{ scale: 1.03 }}
              onClick={() => setSelectedStar(index + 1)}
              className={`rounded-3xl border border-white/10 bg-black/30 px-6 py-5 text-left text-white/80 transition ${selectedStar === index + 1 ? 'border-amber-300/50 bg-amber-400/10 text-white' : 'hover:border-white/20 hover:bg-white/5'}`}
            >
              <span className="text-3xl block mb-3">{['✨', '🌙', '🌠'][index]}</span>
              <span className="font-semibold text-lg">{label}</span>
              <span className="mt-2 block text-sm text-white/60">Touch the sky and find the next step.</span>
            </motion.button>
          ))}
        </div>

        <LuxuryButton onClick={advance} size="lg">
          Would you come on a date with me?
        </LuxuryButton>
      </div>
    </section>
  );
}
