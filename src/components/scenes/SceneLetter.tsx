'use client';

import AnimatedText from '@/components/ui/AnimatedText';
import LuxuryButton from '@/components/ui/LuxuryButton';
import TypewriterText from '@/components/ui/TypewriterText';
import { useSceneTransition } from '@/hooks/useSceneTransition';
import { LETTER_CONTENT } from '@/lib/constants';
import { motion } from 'framer-motion';
import { useState } from 'react';

export default function SceneLetter() {
  const { advance } = useSceneTransition();
  const [hasTyped, setHasTyped] = useState(false);

  return (
    <section className="relative flex min-h-screen-safe items-center justify-center overflow-hidden bg-[#1d1410] px-6 py-10 text-white">
      <div className="absolute inset-0 paper-texture bg-cover opacity-95" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/40 to-transparent pointer-events-none" />

      <div className="relative z-10 flex w-full max-w-4xl flex-col items-center rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-[0_25px_100px_rgba(0,0,0,0.5)] backdrop-blur-2xl">
        <AnimatedText variant="luxury" className="text-4xl sm:text-5xl font-semibold text-glow-gold">
          Dear Ritika
        </AnimatedText>

        <div className="mt-8 w-full rounded-3xl border border-white/10 bg-black/35 p-8 text-left text-white/90 shadow-inner shadow-black/30">
          <p className="mb-6 text-sm uppercase tracking-[0.35em] text-amber-200/70">A note written with warmth</p>
          <p className="text-base leading-8 sm:text-lg">
            <TypewriterText
              text={LETTER_CONTENT}
              speed={35}
              delay={300}
              className="whitespace-pre-line"
              onComplete={() => setHasTyped(true)}
            />
          </p>
        </div>

        <motion.div className="mt-10">
          <LuxuryButton onClick={advance} disabled={!hasTyped} size="lg">
            Continue The Journey ✨
          </LuxuryButton>
        </motion.div>
      </div>
    </section>
  );
}
