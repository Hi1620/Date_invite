// ============================================================
// A Little Journey For Ritika ❤️ — GSAP Configuration
// ============================================================

'use client';

import { gsap } from 'gsap';

// Register plugins
// Note: ScrollTrigger and Draggable will be imported where needed
// to avoid SSR issues. This file sets global defaults.

gsap.defaults({
  ease: 'power2.inOut',
  duration: 0.8,
});

// Custom eases for luxury feel
gsap.registerEase('luxuryIn', (progress: number) => {
  return 1 - Math.pow(1 - progress, 4);
});

gsap.registerEase('luxuryOut', (progress: number) => {
  return Math.pow(progress, 4);
});

gsap.registerEase('luxuryInOut', (progress: number) => {
  return progress < 0.5
    ? 8 * Math.pow(progress, 4)
    : 1 - Math.pow(-2 * progress + 2, 4) / 2;
});

export { gsap };
