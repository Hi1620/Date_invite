'use client';

import ConfettiCanvas from '@/components/effects/ConfettiCanvas';
import AnimatedText from '@/components/ui/AnimatedText';
import LottieAnimation from '@/components/ui/LottieAnimation';
import LuxuryButton from '@/components/ui/LuxuryButton';
import { useSceneTransition } from '@/hooks/useSceneTransition';
import { HEART_PULSE_LOTTIE } from '@/lib/lottieData';

export default function SceneYesCelebration() {
  const { advance } = useSceneTransition();

  return (
    <section className="relative flex min-h-screen-safe flex-col items-center justify-center overflow-hidden bg-[#17081c] px-6 py-10 text-white">
      <ConfettiCanvas className="opacity-90" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,209,123,0.18),_transparent_18%),radial-gradient(circle_at_bottom,_rgba(255,103,178,0.12),_transparent_15%)] pointer-events-none" />

      <div className="relative z-10 flex w-full max-w-4xl flex-col items-center gap-10 text-center">
        <LottieAnimation animationData={HEART_PULSE_LOTTIE} className="h-[180px] w-[180px]" />
        <AnimatedText variant="luxury" className="text-4xl sm:text-5xl xl:text-6xl font-semibold text-glow-gold">
          Achievement Unlocked ❤️
        </AnimatedText>
        <p className="max-w-2xl text-white/70 text-base sm:text-lg leading-8">
          Ritika said YES. Then it’s a date ☕✨ Let’s choose the perfect plan together.
        </p>

        <div className="w-full max-w-xs">
          <LuxuryButton onClick={advance} variant="gold" size="lg">
            Plan our date
          </LuxuryButton>
        </div>
      </div>
    </section>
  );
}
