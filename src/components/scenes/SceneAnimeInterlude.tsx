'use client';

import AnimatedText from '@/components/ui/AnimatedText';
import Countdown from '@/components/ui/Countdown';
import LottieAnimation from '@/components/ui/LottieAnimation';
import LuxuryButton from '@/components/ui/LuxuryButton';
import { useSceneTransition } from '@/hooks/useSceneTransition';
import { COUNTDOWN_LOTTIE } from '@/lib/lottieData';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function SceneAnimeInterlude() {
  const { advance } = useSceneTransition();
  const [hasCompleted, setHasCompleted] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setHasCompleted(true), 5600);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <section className="relative flex min-h-screen-safe flex-col items-center justify-center overflow-hidden bg-[#190621] px-6 py-10 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,116,183,0.16),_transparent_24%),radial-gradient(circle_at_bottom_right,_rgba(71,153,255,0.12),_transparent_20%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,_rgba(0,0,0,0.32),_transparent_45%)]" />

      <div className="relative z-10 flex w-full max-w-5xl flex-col items-center gap-10 text-center">
        <AnimatedText variant="luxury" className="text-4xl sm:text-5xl xl:text-6xl font-semibold text-glow-gold">
          Dhanush <span className="text-rose-300">❤️</span> Ritika
        </AnimatedText>

        <div className="relative flex items-center justify-center">
          <LottieAnimation animationData={COUNTDOWN_LOTTIE} className="h-[260px] w-[260px]" />
          <div className="absolute inset-0 flex items-center justify-center">
            <Countdown />
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="max-w-2xl text-white/70 text-base sm:text-lg"
        >
          The heart of the story is counting down to the most important question.
        </motion.div>

        <div className="w-full max-w-xs">
          <LuxuryButton onClick={advance} disabled={!hasCompleted} size="lg">
            {hasCompleted ? 'Reveal the question' : 'Waiting...'}
          </LuxuryButton>
        </div>
      </div>
    </section>
  );
}
