'use client';

import { useJourneyStore } from '@/stores/journeyStore';
import { SCENES } from '@/lib/constants';
import { motion } from 'framer-motion';

export default function ProgressIndicator() {
  const currentScene = useJourneyStore((s) => s.currentScene);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 2 }}
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex gap-1.5"
    >
      {SCENES.map((scene) => (
        <div
          key={scene.id}
          className={`
            w-2 h-2 rounded-full transition-all duration-500
            ${
              scene.id === currentScene
                ? 'w-6 bg-gradient-to-r from-amber-400 to-yellow-300 shadow-[0_0_10px_rgba(255,215,0,0.5)]'
                : scene.id < currentScene
                ? 'bg-amber-500/50'
                : 'bg-white/20'
            }
          `}
        />
      ))}
    </motion.div>
  );
}
