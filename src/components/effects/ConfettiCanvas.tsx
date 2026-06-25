'use client';

import { CONFETTI_COLORS } from '@/lib/constants';
import { random, randomInt, setupCanvas } from '@/lib/utils';
import { useEffect, useRef } from 'react';

interface ConfettiCanvasProps {
  className?: string;
}

interface ConfettiParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  rotation: number;
  rotationSpeed: number;
}

function createConfetti(width: number, height: number): ConfettiParticle {
  return {
    x: random(0, width),
    y: random(-height * 0.2, height),
    vx: random(-0.8, 0.8),
    vy: random(1.2, 2.8),
    size: randomInt(6, 12),
    color: CONFETTI_COLORS[randomInt(0, CONFETTI_COLORS.length - 1)],
    rotation: random(0, Math.PI * 2),
    rotationSpeed: random(-0.08, 0.08),
  };
}

export default function ConfettiCanvas({ className = '' }: ConfettiCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const confettiRef = useRef<ConfettiParticle[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const parent = canvas.parentElement ?? document.body;
    let width = parent.clientWidth;
    let height = parent.clientHeight;
    let ctx = setupCanvas(canvas, width, height);
    if (!ctx) return;

    confettiRef.current = Array.from({ length: 70 }, () => createConfetti(width, height));

    const handleResize = () => {
      width = parent.clientWidth;
      height = parent.clientHeight;
      ctx = setupCanvas(canvas, width, height);
      confettiRef.current = Array.from({ length: 70 }, () => createConfetti(width, height));
    };

    window.addEventListener('resize', handleResize);

    const draw = () => {
      const context = ctx;
      if (!context) return;
      context.clearRect(0, 0, width, height);

      confettiRef.current.forEach((particle) => {
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.rotation += particle.rotationSpeed;

        if (particle.y > height + particle.size || particle.x < -particle.size || particle.x > width + particle.size) {
          Object.assign(particle, createConfetti(width, height));
          particle.y = -particle.size;
        }

        context.save();
        context.translate(particle.x, particle.y);
        context.rotate(particle.rotation);
        context.fillStyle = particle.color;
        context.fillRect(-particle.size / 2, -particle.size / 2, particle.size, particle.size * 0.4);
        context.restore();
      });

      rafRef.current = requestAnimationFrame(draw);
    };

    rafRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none absolute inset-0 ${className}`}
      aria-hidden="true"
    />
  );
}
