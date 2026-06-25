// ============================================================
// A Little Journey For Ritika ❤️ — Zustand Store
// ============================================================

import type { SceneId } from '@/types';
import { create } from 'zustand';

interface JourneyState {
  // Navigation
  currentScene: SceneId;
  sceneHistory: SceneId[];
  isTransitioning: boolean;

  // User Interactions
  hasClickedCatPaw: boolean;
  hasOpenedEnvelope: boolean;
  hasReadLetter: boolean;
  hasSeenCards: boolean;
  noButtonLevel: number;
  hasClickedYes: boolean;

  // Date Selection
  selectedDate: string | null;
  selectedTime: string | null;
  selectedRestaurant: string | null;

  // Email
  emailSent: boolean;
  emailError: string | null;

  // Audio
  isMusicPlaying: boolean;
  musicVolume: number;

  // UI
  isLoaded: boolean;
  hasReducedMotion: boolean;
  // Debug
  debugMode: boolean;

  // Actions
  goToScene: (scene: SceneId) => void;
  nextScene: () => void;
  prevScene: () => void;
  setTransitioning: (value: boolean) => void;
  setClickedCatPaw: () => void;
  setOpenedEnvelope: () => void;
  setReadLetter: () => void;
  setSeenCards: () => void;
  setNoButtonLevel: (level: number) => void;
  setClickedYes: () => void;
  setDateSelection: (date: string | null, time: string | null, restaurant: string | null) => void;
  setEmailSent: (sent: boolean) => void;
  setEmailError: (error: string | null) => void;
  toggleMusic: () => void;
  setMusicVolume: (volume: number) => void;
  setLoaded: (loaded: boolean) => void;
  setReducedMotion: (value: boolean) => void;
  // Debug actions
  toggleDebug: () => void;
}

export const useJourneyStore = create<JourneyState>((set) => ({
  // Initial State
  currentScene: 0,
  sceneHistory: [0],
  isTransitioning: false,

  hasClickedCatPaw: false,
  hasOpenedEnvelope: false,
  hasReadLetter: false,
  hasSeenCards: false,
  noButtonLevel: 0,
  hasClickedYes: false,

  selectedDate: null,
  selectedTime: null,
  selectedRestaurant: null,

  emailSent: false,
  emailError: null,

  isMusicPlaying: false,
  musicVolume: 0.3,

  isLoaded: false,
  hasReducedMotion: false,
  // Debug
  debugMode: false,

  // Actions
  goToScene: (scene) =>
    set((state) => ({
      currentScene: scene,
      sceneHistory: [...state.sceneHistory, scene],
      isTransitioning: true,
    })),

  nextScene: () =>
    set((state) => {
      const next = Math.min(state.currentScene + 1, 12) as SceneId;
      return {
        currentScene: next,
        sceneHistory: [...state.sceneHistory, next],
        isTransitioning: true,
      };
    }),

  prevScene: () =>
    set((state) => {
      const prev = Math.max(state.currentScene - 1, 0) as SceneId;
      return {
        currentScene: prev,
        sceneHistory: [...state.sceneHistory, prev],
        isTransitioning: true,
      };
    }),

  setTransitioning: (value) => set({ isTransitioning: value }),
  setClickedCatPaw: () => set({ hasClickedCatPaw: true }),
  setOpenedEnvelope: () => set({ hasOpenedEnvelope: true }),
  setReadLetter: () => set({ hasReadLetter: true }),
  setSeenCards: () => set({ hasSeenCards: true }),
  setNoButtonLevel: (level) => set({ noButtonLevel: level }),
  setClickedYes: () => set({ hasClickedYes: true }),

  setDateSelection: (date, time, restaurant) =>
    set({
      selectedDate: date,
      selectedTime: time,
      selectedRestaurant: restaurant,
    }),

  setEmailSent: (sent) => set({ emailSent: sent }),
  setEmailError: (error) => set({ emailError: error }),
  toggleMusic: () => set((state) => ({ isMusicPlaying: !state.isMusicPlaying })),
  setMusicVolume: (volume) => set({ musicVolume: volume }),
  setLoaded: (loaded) => set({ isLoaded: loaded }),
  setReducedMotion: (value) => set({ hasReducedMotion: value }),
  // Debug actions
  // Toggleable debug mode to show overlays and logs in development
  toggleDebug: () => set((state) => ({ debugMode: !state.debugMode })),
}));
