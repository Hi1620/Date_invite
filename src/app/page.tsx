'use client';

import SceneController from '@/components/scenes/SceneController';
import MusicToggle from '@/components/ui/MusicToggle';
import ProgressIndicator from '@/components/ui/ProgressIndicator';
import { initEmailJS } from '@/lib/emailjs';
import { useJourneyStore } from '@/stores/journeyStore';
import { useEffect } from 'react';

export default function Home() {
  const setLoaded = useJourneyStore((state) => state.setLoaded);

  useEffect(() => {
    initEmailJS();
    setLoaded(true);

    const updateVh = () => {
      document.documentElement.style.setProperty('--vh', `${window.innerHeight * 0.01}px`);
    };

    updateVh();
    window.addEventListener('resize', updateVh);
    return () => window.removeEventListener('resize', updateVh);
  }, [setLoaded]);

  return (
    <main className="relative min-h-screen-safe w-full overflow-hidden bg-[#04050f] text-white">
      <SceneController />
      <MusicToggle />
      <ProgressIndicator />
    </main>
  );
}
