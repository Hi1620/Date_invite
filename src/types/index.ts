// ============================================================
// A Little Journey For Ritika ❤️ — TypeScript Types
// ============================================================

export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  rotation: number;
  rotationSpeed: number;
  depth: number;
  color: string;
  life: number;
  maxLife: number;
}

export interface RosePetal extends Particle {
  swayAmplitude: number;
  swaySpeed: number;
  petalShape: number; // 0-2 for variety
}

export interface SnowParticle extends Particle {
  wobble: number;
  wobbleSpeed: number;
}

export interface StarParticle {
  x: number;
  y: number;
  size: number;
  opacity: number;
  twinkleSpeed: number;
  twinklePhase: number;
  isInteractive: boolean;
  isClicked: boolean;
  color: string;
}

export interface ConfettiParticle extends Particle {
  shape: 'rect' | 'circle' | 'heart';
  gravity: number;
  friction: number;
}

export interface SakuraPetal extends RosePetal {
  curl: number;
}

export type SceneId = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;

export interface SceneConfig {
  id: SceneId;
  name: string;
  backgroundColor: string;
  duration?: number; // auto-advance duration in ms
}

export interface Restaurant {
  id: string;
  name: string;
  emoji: string;
  description: string;
  color: string;
}

export interface DateSelection {
  date: string;
  time: string;
  restaurant: string;
}

export interface EmailData {
  name: string;
  response: string;
  date: string;
  time: string;
  restaurant: string;
  timestamp: string;
}

export interface NoButtonLevel {
  level: number;
  behavior: 'slow' | 'fast' | 'teleport' | 'shrink' | 'disappear';
  message: string;
}

export interface CardData {
  emoji: string;
  title: string;
  description: string;
  gradient: string;
}
