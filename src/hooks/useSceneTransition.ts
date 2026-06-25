'use client';

import { useCallback } from 'react';
import { useJourneyStore } from '@/stores/journeyStore';
import type { SceneId } from '@/types';

export function useSceneTransition() {
  const { currentScene, isTransitioning, goToScene, nextScene, prevScene, setTransitioning } =
    useJourneyStore();

  const transitionTo = useCallback(
    (scene: SceneId) => {
      if (isTransitioning) return;
      goToScene(scene);
      // Auto-clear transitioning after animation completes
      setTimeout(() => setTransitioning(false), 1000);
    },
    [isTransitioning, goToScene, setTransitioning]
  );

  const advance = useCallback(() => {
    if (isTransitioning || currentScene >= 12) return;
    nextScene();
    setTimeout(() => setTransitioning(false), 1000);
  }, [isTransitioning, currentScene, nextScene, setTransitioning]);

  const goBack = useCallback(() => {
    if (isTransitioning || currentScene <= 0) return;
    prevScene();
    setTimeout(() => setTransitioning(false), 1000);
  }, [isTransitioning, currentScene, prevScene, setTransitioning]);

  return {
    currentScene,
    isTransitioning,
    transitionTo,
    advance,
    goBack,
  };
}
