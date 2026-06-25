'use client';

import { ROSE_COLORS } from '@/lib/constants';
import { drawPetal, getResponsiveCount, random, randomPick, setupCanvas } from '@/lib/utils';
import { useCallback, useEffect, useRef } from 'react';

interface RosePetalsProps {
  count?: number;
  windStrength?: number;
  className?: string;
  colors?: string[];
}

interface Petal {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  rotationSpeed: number;
  color: string;
  opacity: number;
  depth: number;
  phase: number;
  phaseSpeed: number;
  /** Gravity multiplier per depth */
  gravity: number;
}

function createPetal(
  width: number,
  height: number,
  windStrength: number,
  colors: string[],
  startAbove: boolean
): Petal {
  const depth = random(0.3, 1);
  return {
    x: random(-50, width + 50),
    y: startAbove ? random(-height * 0.3, -10) : random(0, height),
    vx: random(-0.2, 0.5) * windStrength,
    vy: random(0.4, 1.5) * depth,
    size: random(6, 14) * depth,
    rotation: random(0, Math.PI * 2),
    rotationSpeed: random(-0.02, 0.02),
    color: randomPick(colors),
    opacity: random(0.4, 0.9) * (0.5 + depth * 0.5),
    depth,
    phase: random(0, Math.PI * 2),
    phaseSpeed: random(0.008, 0.025),
    gravity: 0.01 * depth,
  };
}

export default function RosePetals({
  count,
  windStrength = 1,
  className = '',
  colors = ROSE_COLORS,
}: RosePetalsProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const petalsRef = useRef<Petal[]>([]);

  const initPetals = useCallback(
    (width: number, height: number) => {
      const total = count ?? getResponsiveCount(80, 150, 250);
      const pool = petalsRef.current;
      pool.length = 0;
      for (let i = 0; i < total; i++) {
        pool.push(createPetal(width, height, windStrength, colors, false));
      }
    },
    [count, windStrength, colors]
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const parent = canvas.parentElement ?? document.body;
    let width = parent.clientWidth;
    let height = parent.clientHeight;
    let ctx = setupCanvas(canvas, width, height);
    if (!ctx) return;

    initPetals(width, height);

    const handleResize = () => {
      width = parent.clientWidth;
      height = parent.clientHeight;
      ctx = setupCanvas(canvas, width, height);
      initPetals(width, height);
    };

    window.addEventListener('resize', handleResize);

    const animate = () => {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);

      const petals = petalsRef.current;
      for (let i = 0; i < petals.length; i++) {
        const p = petals[i];

        // Physics
        p.phase += p.phaseSpeed;
        p.vy += p.gravity;
        p.x += p.vx + Math.sin(p.phase) * 0.6 * windStrength;
        p.y += p.vy;
        p.rotation += p.rotationSpeed;

        // Recycle
        if (p.y > height + 30 || p.x > width + 80 || p.x < -80) {
          const fresh = createPetal(width, height, windStrength, colors, true);
          Object.assign(p, fresh);
        }

        // Draw
        drawPetal(ctx, p.x, p.y, p.size, p.rotation, p.color, p.opacity);
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);
    const cleanupRaf = rafRef.current;
    const cleanupPetals = petalsRef.current;

    return () => {
      cancelAnimationFrame(cleanupRaf);
      window.removeEventListener('resize', handleResize);
      cleanupPetals.length = 0;
    };
  }, [initPetals, windStrength, colors]);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none absolute inset-0 ${className}`}
      aria-hidden="true"
    />
  );
}
