'use client';

import { GOLDEN_COLORS } from '@/lib/constants';
import { getResponsiveCount, hexToRgba, random, randomPick, setupCanvas } from '@/lib/utils';
import { useCallback, useEffect, useRef } from 'react';

interface ParticleFieldProps {
  count?: number;
  colors?: string[];
  speed?: number;
  className?: string;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  opacity: number;
  glowSize: number;
  phase: number;
  phaseSpeed: number;
}

function createParticle(width: number, height: number, colors: string[], speed: number): Particle {
  return {
    x: random(0, width),
    y: random(0, height),
    vx: random(-0.3, 0.3) * speed,
    vy: random(-0.5, -0.15) * speed,
    size: random(1.5, 4),
    color: randomPick(colors),
    opacity: random(0.3, 0.9),
    glowSize: random(8, 20),
    phase: random(0, Math.PI * 2),
    phaseSpeed: random(0.005, 0.02),
  };
}

function resetParticle(p: Particle, width: number, height: number, colors: string[], speed: number): void {
  p.x = random(0, width);
  p.y = height + random(10, 50);
  p.vx = random(-0.3, 0.3) * speed;
  p.vy = random(-0.5, -0.15) * speed;
  p.size = random(1.5, 4);
  p.color = randomPick(colors);
  p.opacity = random(0.3, 0.9);
  p.glowSize = random(8, 20);
  p.phase = random(0, Math.PI * 2);
  p.phaseSpeed = random(0.005, 0.02);
}

export default function ParticleField({
  count,
  colors = GOLDEN_COLORS,
  speed = 1,
  className = '',
}: ParticleFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const particlesRef = useRef<Particle[]>([]);

  const initParticles = useCallback(
    (width: number, height: number) => {
      const total = count ?? getResponsiveCount(30, 60, 100);
      const pool = particlesRef.current;
      pool.length = 0;
      for (let i = 0; i < total; i++) {
        pool.push(createParticle(width, height, colors, speed));
      }
    },
    [count, colors, speed]
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const parent = canvas.parentElement ?? document.body;
    let width = parent.clientWidth;
    let height = parent.clientHeight;
    let ctx = setupCanvas(canvas, width, height);
    if (!ctx) return;

    initParticles(width, height);

    const handleResize = () => {
      width = parent.clientWidth;
      height = parent.clientHeight;
      ctx = setupCanvas(canvas, width, height);
      initParticles(width, height);
    };

    window.addEventListener('resize', handleResize);

    const animate = () => {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);

      const particles = particlesRef.current;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Update phase for twinkle
        p.phase += p.phaseSpeed;

        // Horizontal drift via sine
        p.x += p.vx + Math.sin(p.phase) * 0.2;
        p.y += p.vy;

        // Recycle when off-screen
        if (p.y < -p.glowSize || p.x < -p.glowSize || p.x > width + p.glowSize) {
          resetParticle(p, width, height, colors, speed);
        }

        // Twinkle opacity
        const twinkle = 0.5 + 0.5 * Math.sin(p.phase);
        const alpha = p.opacity * (0.6 + 0.4 * twinkle);

        // Glow
        const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.glowSize);
        gradient.addColorStop(0, hexToRgba(p.color, alpha));
        gradient.addColorStop(0.4, hexToRgba(p.color, alpha * 0.4));
        gradient.addColorStop(1, hexToRgba(p.color, 0));

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.glowSize, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();

        // Core dot
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = hexToRgba(p.color, alpha);
        ctx.fill();
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);
    const cleanupRaf = rafRef.current;
    const cleanupParticles = particlesRef.current;

    return () => {
      cancelAnimationFrame(cleanupRaf);
      window.removeEventListener('resize', handleResize);
      cleanupParticles.length = 0;
    };
  }, [initParticles, colors, speed]);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none absolute inset-0 ${className}`}
      aria-hidden="true"
    />
  );
}
