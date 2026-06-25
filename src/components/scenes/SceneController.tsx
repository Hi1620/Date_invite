'use client';

import { useJourneyStore } from '@/stores/journeyStore';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import SceneAnimeInterlude from './SceneAnimeInterlude';
import SceneDatePlanner from './SceneDatePlanner';
import SceneEmailConfirm from './SceneEmailConfirm';
import SceneEnvelope from './SceneEnvelope';
import SceneGrandFinale from './SceneGrandFinale';
import SceneLetter from './SceneLetter';
import SceneLoader from './SceneLoader';
import SceneNoButtonChallenge from './SceneNoButtonChallenge';
import SceneNoticed from './SceneNoticed';
import SceneRoseReveal from './SceneRoseReveal';
import SceneStargazing from './SceneStargazing';
import SceneSwitzerland from './SceneSwitzerland';
import SceneYesCelebration from './SceneYesCelebration';

const sceneMap = {
  0: SceneLoader,
  1: SceneSwitzerland,
  2: SceneRoseReveal,
  3: SceneEnvelope,
  4: SceneLetter,
  5: SceneNoticed,
  6: SceneAnimeInterlude,
  7: SceneStargazing,
  8: SceneNoButtonChallenge,
  9: SceneYesCelebration,
  10: SceneDatePlanner,
  11: SceneEmailConfirm,
  12: SceneGrandFinale,
} as const;

export default function SceneController() {
  const currentScene = useJourneyStore((state) => state.currentScene);
  const debugMode = useJourneyStore((state) => state.debugMode);
  const nextScene = useJourneyStore((s) => s.nextScene);
  const prevScene = useJourneyStore((s) => s.prevScene);
  const goToScene = useJourneyStore((s) => s.goToScene);
  const [noAnim, setNoAnim] = useState(false);
  const SceneComponent = sceneMap[currentScene];

  // Local visibility guard: if a scene doesn't render within 500ms, show fallback
  const [sceneRendered, setSceneRendered] = useState(false);
  const [showFallback, setShowFallback] = useState(false);

  useEffect(() => {
    // Reset state when scene changes
    setSceneRendered(false);
    setShowFallback(false);

    // Set a fallback timeout if scene doesn't render quickly
    const fallbackTimer = window.setTimeout(() => {
      setShowFallback(true);
    }, 500);

    // Aggressive DOM visibility check: run immediately and multiple times
    const checkDOM = () => {
      try {
        const el = document.querySelector(`[data-debug-scene="${currentScene}"]`);
        if (el) {
          const style = getComputedStyle(el as Element);
          const rect = (el as Element).getBoundingClientRect();
          const isVisible = 
            style.visibility !== 'hidden' && 
            style.display !== 'none' && 
            Number(style.opacity || 1) > 0.02 && 
            rect.width > 0 && 
            rect.height > 0;
          
          if (isVisible) {
            setSceneRendered(true);
            setShowFallback(false);
            window.clearTimeout(fallbackTimer);
            console.info('[SceneController] Scene visible:', currentScene);
            return true;
          }
        }
      } catch (e) {
        // ignore
      }
      return false;
    };

    // Check DOM visibility multiple times with staggered intervals
    checkDOM();
    const t1 = window.setTimeout(checkDOM, 50);
    const t2 = window.setTimeout(checkDOM, 100);
    const t3 = window.setTimeout(checkDOM, 200);
    const t4 = window.setTimeout(checkDOM, 400);

    return () => {
      window.clearTimeout(fallbackTimer);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
    };
  }, [currentScene]);

  return (
    <div className="relative min-h-screen-safe w-full overflow-hidden">
      {/* Debug Panel */}
      {debugMode && (
        <div className="fixed top-4 right-4 z-50 w-72 p-3 bg-black/60 text-white text-xs rounded-lg backdrop-blur">
          <div className="font-semibold">Debug Panel</div>
          <div>Scene: {currentScene}</div>
          <div>Name: {SceneComponent?.name || 'unknown'}</div>
          <div>Rendered: {sceneRendered ? 'yes' : 'no'}</div>
          <div className="mt-2 flex gap-2">
            <button onClick={() => prevScene()} className="px-2 py-1 bg-white/10 rounded">Prev</button>
            <button onClick={() => nextScene()} className="px-2 py-1 bg-white/10 rounded">Next</button>
            <button onClick={() => goToScene(0)} className="px-2 py-1 bg-white/10 rounded">Go 0</button>
            <button onClick={() => goToScene(1)} className="px-2 py-1 bg-white/10 rounded">Go 1</button>
            <button
              onClick={() => {
                const next = !noAnim;
                setNoAnim(next);
                if (next) document.body.classList.add('no-animations');
                else document.body.classList.remove('no-animations');
              }}
              className="px-2 py-1 bg-white/10 rounded"
            >
              Toggle Anim
            </button>
          </div>
        </div>
      )}

      <AnimatePresence mode="wait">
        <motion.div
          key={currentScene}
          initial={{ opacity: 0, scale: 0.98, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.98, y: -24 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 h-screen"
          onAnimationComplete={() => {
            // Ensure fallback is cleared when animation completes
            setSceneRendered(true);
            setShowFallback(false);
            console.info('[SceneController] animation complete:', currentScene);
          }}
        >
          <div
            data-debug-scene={currentScene}
            className={debugMode ? 'absolute inset-0 border-2 border-dashed border-pink-500' : 'absolute inset-0'}
          >
            {/* Defensive rendering: try to render the scene with console logs */}
            <SceneComponent />
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Emergency fallback shown if content doesn't appear (should rarely trigger now) */}
      {showFallback && !sceneRendered && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black text-white p-6">
          <div className="text-center">
            <h1 className="text-2xl font-semibold">A Little Journey For Ritika ❤️</h1>
            <p className="mt-3 text-sm text-white/80">Loading...</p>
            <button
              onClick={() => {
                // Recover by going to the loader
                goToScene(0);
              }}
              className="mt-6 px-6 py-2 bg-amber-400 text-black rounded-md"
            >
              Restart
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
