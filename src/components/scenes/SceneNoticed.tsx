'use client';

import AnimatedText from '@/components/ui/AnimatedText';
import GlassCard from '@/components/ui/GlassCard';
import LuxuryButton from '@/components/ui/LuxuryButton';
import { useSceneTransition } from '@/hooks/useSceneTransition';
import { NOTICED_CARDS } from '@/lib/constants';
import { useJourneyStore } from '@/stores/journeyStore';
import { useMemo } from 'react';

export default function SceneNoticed() {
  const { advance } = useSceneTransition();
  const setSeenCards = useJourneyStore((state) => state.setSeenCards);
  const cards = useMemo(() => NOTICED_CARDS, []);

  const handleContinue = () => {
    setSeenCards();
    advance();
  };

  return (
    <section className="relative flex min-h-screen-safe flex-col items-center justify-center overflow-hidden bg-[#0c0911] px-6 py-10 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,215,160,0.08),_transparent_22%),radial-gradient(circle_at_bottom,_rgba(136,77,255,0.08),_transparent_20%)] pointer-events-none" />
      <div className="absolute inset-0 opacity-30 bg-[linear-gradient(180deg,_rgba(255,255,255,0.03),_transparent_60%)]" />

      <div className="relative z-10 flex w-full max-w-6xl flex-col items-center gap-10 text-center">
        <AnimatedText variant="luxury" className="text-4xl sm:text-5xl xl:text-6xl font-semibold text-glow-gold">
          Things I Noticed
        </AnimatedText>
        <p className="max-w-3xl text-white/70 text-base sm:text-lg">
          Every detail of you feels like a beautiful page in a story I want to keep reading.
        </p>

        <div className="grid w-full gap-6 sm:grid-cols-2">
          {cards.map((card, index) => (
            <GlassCard key={card.title} gradient={card.gradient} delay={index * 0.1}>
              <div className="p-6">
                <div className="text-4xl mb-4">{card.emoji}</div>
                <h3 className="text-xl font-semibold text-white">{card.title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/70">{card.description}</p>
              </div>
            </GlassCard>
          ))}
        </div>

        <div className="w-full max-w-xs">
          <LuxuryButton onClick={handleContinue} variant="gold" size="lg">
            Continue the story
          </LuxuryButton>
        </div>
      </div>
    </section>
  );
}
