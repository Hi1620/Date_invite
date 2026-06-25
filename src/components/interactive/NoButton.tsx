'use client';

import { NO_BUTTON_LEVELS } from '@/lib/constants';
import { random } from '@/lib/utils';
import { AnimatePresence, motion } from 'framer-motion';
import { useCallback, useEffect, useRef, useState } from 'react';

interface NoButtonProps {
  onYes: () => void;
  className?: string;
}

export default function NoButton({ onYes, className = '' }: NoButtonProps) {
  const [level, setLevel] = useState(0);
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const [noScale, setNoScale] = useState(1);
  const [noVisible, setNoVisible] = useState(true);
  const [message, setMessage] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);
  const messageTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showMessage = useCallback((msg: string) => {
    setMessage(msg);
    if (messageTimeoutRef.current) clearTimeout(messageTimeoutRef.current);
    messageTimeoutRef.current = setTimeout(() => setMessage(''), 3000);
  }, []);

  const moveNoButton = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const maxX = rect.width - 120;
    const maxY = rect.height - 60;

    const newLevel = Math.min(level + 1, 5);
    setLevel(newLevel);

    const levelConfig = NO_BUTTON_LEVELS[newLevel - 1];
    if (levelConfig) showMessage(levelConfig.message);

    switch (newLevel) {
      case 1: // Slow move
        setNoPos({ x: random(20, maxX), y: random(20, maxY) });
        break;
      case 2: // Fast move
        setNoPos({ x: random(10, maxX), y: random(10, maxY) });
        break;
      case 3: // Teleport
        setNoPos({ x: random(0, maxX), y: random(0, maxY) });
        break;
      case 4: // Shrink
        setNoPos({ x: random(0, maxX), y: random(0, maxY) });
        setNoScale(0.5);
        break;
      case 5: // Disappear
        setNoVisible(false);
        break;
    }
  }, [level, showMessage]);

  // Cleanup
  useEffect(() => {
    return () => {
      if (messageTimeoutRef.current) clearTimeout(messageTimeoutRef.current);
    };
  }, []);

  const getTransitionDuration = () => {
    switch (level) {
      case 0: return 0;
      case 1: return 0.6;
      case 2: return 0.2;
      case 3: return 0.05;
      default: return 0.3;
    }
  };

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-full min-h-[300px] flex flex-col items-center justify-center ${className}`}
    >
      {/* Message display */}
      <AnimatePresence>
        {message && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-8 left-1/2 -translate-x-1/2 px-6 py-3 rounded-full glass text-amber-300 text-sm sm:text-base font-medium whitespace-nowrap z-20"
          >
            {message}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Buttons container */}
      <div className="flex flex-col items-center gap-6">
        {/* YES Button - Always centered and growing */}
        <motion.button
          onClick={onYes}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          animate={{
            scale: 1 + level * 0.08,
          }}
          className="relative px-12 py-4 rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-rose-500 
            text-white font-bold text-lg sm:text-xl shadow-[0_0_40px_rgba(255,77,109,0.4)]
            hover:shadow-[0_0_60px_rgba(255,77,109,0.6)] transition-shadow z-10"
        >
          {/* Shine effect */}
          <motion.div
            className="absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-white/20 to-transparent"
            animate={{ x: ['-100%', '200%'] }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 2 }}
          />
          <span className="relative z-10">YES ❤️</span>
        </motion.button>

        {/* NO Button - The escaping one */}
        <AnimatePresence>
          {noVisible && (
            <motion.button
              onClick={moveNoButton}
              onMouseEnter={() => level >= 2 && moveNoButton()}
              animate={{
                x: noPos.x,
                y: noPos.y,
                scale: noScale,
              }}
              exit={{
                scale: 0,
                opacity: 0,
                rotate: 720,
              }}
              transition={{
                duration: getTransitionDuration(),
                type: level >= 3 ? 'tween' : 'spring',
                stiffness: 300,
                damping: 20,
              }}
              className={`
                ${level === 0 ? 'relative' : 'absolute'}
                px-8 py-3 rounded-full bg-white/10 border border-white/20
                text-white/60 font-medium hover:bg-white/15 transition-colors z-10
              `}
              style={{ touchAction: 'none' }}
            >
              NO 😈
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Level 5: Only YES remains message */}
      {!noVisible && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-8 text-amber-300/80 text-sm italic"
        >
          Looks like YES is the only option now 😏
        </motion.p>
      )}
    </div>
  );
}
