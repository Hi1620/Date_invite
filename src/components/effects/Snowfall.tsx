'use client';

import { getResponsiveCount, random, setupCanvas } from '@/lib/utils';
import { useCallback, useEffect, useRef } from 'react';

interface SnowfallProps {
  intensity?: 'light' | 'medium' | 'heavy';
  className?: string;
}

interface Snowflake {
  x: number;
  y: number;
  radius: number;
  vy: number;
  wobbleAmp: number;
  wobbleFreq: number;
  phase: number;
  opacity: number;
  /** Depth layer 0-1, smaller = further away */
  depth: number;
}

const INTENSITY_MAP = {
  light: { mobile: 15, tablet: 25, desktop: 30 },
  medium: { mobile: 25, tablet: 40, desktop: 60 },
  heavy: { mobile: 40, tablet: 70, desktop: 100 },
};

function createSnowflake(width: number, height: number, startAtTop: boolean): Snowflake {
  const depth = random(0.2, 1);
  return {
    x: random(0, width),
    y: startAtTop ? random(-height * 0.1, 0) : random(0, height),
    radius: random(1, 3.5) * depth,
    vy: random(0.3, 1.2) * depth,
    wobbleAmp: random(20, 60),
    wobbleFreq: random(0.002, 0.006),
    phase: random(0, Math.PI * 2),
    opacity: random(0.4, 0.95) * depth,
    depth,
  };
}

export default function Snowfall({ intensity = 'medium', className = '' }: SnowfallProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const snowflakesRef = useRef<Snowflake[]>([]);

  const cfg = INTENSITY_MAP[intensity];

  const initSnowflakes = useCallback(
    (width: number, height: number) => {
      const total = getResponsiveCount(cfg.mobile, cfg.tablet, cfg.desktop);
      const pool = snowflakesRef.current;
      pool.length = 0;
      for (let i = 0; i < total; i++) {
        pool.push(createSnowflake(width, height, false));
      }
    },
    [cfg]
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const parent = canvas.parentElement ?? document.body;
    let width = parent.clientWidth;
    let height = parent.clientHeight;
    let ctx = setupCanvas(canvas, width, height);
    if (!ctx) return;

    initSnowflakes(width, height);

    const handleResize = () => {
      width = parent.clientWidth;
      height = parent.clientHeight;
      ctx = setupCanvas(canvas, width, height);
      initSnowflakes(width, height);
    };

    window.addEventListener('resize', handleResize);

    const animate = () => {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);

      const flakes = snowflakesRef.current;
      for (let i = 0; i < flakes.length; i++) {
        const s = flakes[i];

        s.phase += s.wobbleFreq;
        s.y += s.vy;
        const wobbleX = Math.sin(s.phase) * s.wobbleAmp * 0.01;
        s.x += wobbleX;

        // Recycle when off-screen
        if (s.y > height + s.radius * 2) {
          const fresh = createSnowflake(width, height, true);
          Object.assign(s, fresh);
        }
        // Wrap horizontally
        if (s.x < -10) s.x = width + 10;
        if (s.x > width + 10) s.x = -10;

        // Draw
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${s.opacity})`;
        ctx.fill();

        // Soft glow for larger flakes
        if (s.radius > 2) {
          const gradient = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.radius * 3);
          gradient.addColorStop(0, `rgba(200, 220, 255, ${s.opacity * 0.3})`);
          gradient.addColorStop(1, 'rgba(200, 220, 255, 0)');
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.radius * 3, 0, Math.PI * 2);
          ctx.fillStyle = gradient;
          ctx.fill();
        }
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);
    const cleanupRaf = rafRef.current;
    const cleanupSnowflakes = snowflakesRef.current;

    return () => {
      cancelAnimationFrame(cleanupRaf);
      window.removeEventListener('resize', handleResize);
      cleanupSnowflakes.length = 0;
    };
  }, [initSnowflakes]);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none absolute inset-0 ${className}`}
      aria-hidden="true"
    />
  );
}
