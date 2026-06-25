'use client';

import NoButton from '@/components/interactive/NoButton';
import AnimatedText from '@/components/ui/AnimatedText';
import { useSceneTransition } from '@/hooks/useSceneTransition';

export default function SceneNoButtonChallenge() {
  const { advance } = useSceneTransition();

  return (
    <section className="relative flex min-h-screen-safe flex-col items-center justify-center overflow-hidden bg-[#08101e] px-6 py-10 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.05),_transparent_22%)]" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/80 to-black" />

      <div className="relative z-10 flex w-full max-w-4xl flex-col items-center gap-10 text-center">
        <AnimatedText variant="luxury" className="text-4xl sm:text-5xl xl:text-6xl font-semibold text-glow-gold">
          The No Button Challenge
        </AnimatedText>
        <p className="max-w-2xl text-white/70 text-base sm:text-lg">
          The no button is feeling nervous — and the yes button is ready to celebrate.
        </p>

        <div className="relative w-full min-h-[360px] rounded-[3rem] border border-white/10 bg-black/40 px-4 py-8 shadow-[0_0_60px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:px-8">
          <NoButton onYes={advance} />
        </div>
      </div>
    </section>
  );
}
