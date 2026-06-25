'use client';

import { getResponsiveCount, hexToRgba, random, setupCanvas } from '@/lib/utils';
import { useCallback, useEffect, useRef } from 'react';

interface StarFieldProps {
  count?: number;
  interactive?: boolean;
  className?: string;
  onStarClick?: () => void;
}

interface Star {
  x: number;
  y: number;
  radius: number;
  baseOpacity: number;
  opacity: number;
  twinkleSpeed: number;
  phase: number;
  color: string;
  /** Pulse state: 0 = idle, >0 = pulse intensity decaying */
  pulse: number;
}

const STAR_COLORS = ['#FFFFFF', '#FFFDE7', '#E3F2FD', '#FFF8E1', '#F3E5F5', '#FFDDC1'];

function createStar(width: number, height: number): Star {
  const radius = random(0.5, 2.5);
  const baseOpacity = radius > 1.8 ? random(0.7, 1) : random(0.3, 0.8);
  return {
    x: random(0, width),
    y: random(0, height),
    radius,
    baseOpacity,
    opacity: baseOpacity,
    twinkleSpeed: random(0.008, 0.04),
    phase: random(0, Math.PI * 2),
    color: STAR_COLORS[Math.floor(random(0, STAR_COLORS.length))],
    pulse: 0,
  };
}

export default function StarField({
  count,
  interactive = true,
  className = '',
  onStarClick,
}: StarFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const starsRef = useRef<Star[]>([]);

  const initStars = useCallback(
    (width: number, height: number) => {
      const total = count ?? getResponsiveCount(60, 120, 200);
      const pool = starsRef.current;
      pool.length = 0;
      for (let i = 0; i < total; i++) {
        pool.push(createStar(width, height));
      }
    },
    [count]
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const parent = canvas.parentElement ?? document.body;
    let width = parent.clientWidth;
    let height = parent.clientHeight;
    let ctx = setupCanvas(canvas, width, height);
    if (!ctx) return;

    initStars(width, height);

    const handleResize = () => {
      width = parent.clientWidth;
      height = parent.clientHeight;
      ctx = setupCanvas(canvas, width, height);
      initStars(width, height);
    };

    const handleClick = (e: MouseEvent | TouchEvent) => {
      if (!interactive) return;
      const rect = canvas.getBoundingClientRect();
      let cx: number, cy: number;
      if ('touches' in e) {
        cx = e.touches[0].clientX - rect.left;
        cy = e.touches[0].clientY - rect.top;
      } else {
        cx = e.clientX - rect.left;
        cy = e.clientY - rect.top;
      }

      const stars = starsRef.current;
      let closestDist = Infinity;
      let closestIdx = -1;

      for (let i = 0; i < stars.length; i++) {
        const dx = stars[i].x - cx;
        const dy = stars[i].y - cy;
        const dist = dx * dx + dy * dy;
        if (dist < closestDist && dist < 900) {
          // Within 30px
          closestDist = dist;
          closestIdx = i;
        }
      }

      if (closestIdx >= 0) {
        stars[closestIdx].pulse = 1;
        onStarClick?.();
      }
    };

    window.addEventListener('resize', handleResize);
    if (interactive) {
      canvas.style.pointerEvents = 'auto';
      canvas.addEventListener('click', handleClick);
      canvas.addEventListener('touchstart', handleClick, { passive: true });
    }

    const animate = () => {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);

      const stars = starsRef.current;
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];

        // Twinkle
        s.phase += s.twinkleSpeed;
        const twinkle = 0.5 + 0.5 * Math.sin(s.phase);
        s.opacity = s.baseOpacity * (0.5 + 0.5 * twinkle);

        // Pulse decay
        if (s.pulse > 0) {
          s.pulse *= 0.96;
          if (s.pulse < 0.01) s.pulse = 0;
        }

        const effectiveRadius = s.radius + s.pulse * 6;
        const effectiveOpacity = Math.min(s.opacity + s.pulse * 0.5, 1);

        // Draw glow if pulsing or large
        if (s.pulse > 0.05 || effectiveRadius > 1.5) {
          const glowRadius = effectiveRadius * (3 + s.pulse * 8);
          const gradient = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, glowRadius);
          gradient.addColorStop(0, hexToRgba(s.color, effectiveOpacity * (0.4 + s.pulse)));
          gradient.addColorStop(1, hexToRgba(s.color, 0));
          ctx.beginPath();
          ctx.arc(s.x, s.y, glowRadius, 0, Math.PI * 2);
          ctx.fillStyle = gradient;
          ctx.fill();
        }

        // Core
        ctx.beginPath();
        ctx.arc(s.x, s.y, effectiveRadius, 0, Math.PI * 2);
        ctx.fillStyle = hexToRgba(s.color, effectiveOpacity);
        ctx.fill();
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);
    const cleanupRaf = rafRef.current;
    const cleanupStars = starsRef.current;

    return () => {
      cancelAnimationFrame(cleanupRaf);
      window.removeEventListener('resize', handleResize);
      canvas.removeEventListener('click', handleClick);
      canvas.removeEventListener('touchstart', handleClick);
      cleanupStars.length = 0;
    };
  }, [initStars, interactive, onStarClick]);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 ${interactive ? '' : 'pointer-events-none'} ${className}`}
      aria-hidden="true"
    />
  );
}
