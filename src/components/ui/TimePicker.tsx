'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { TIME_OPTIONS } from '@/lib/constants';

interface TimePickerProps {
  value: string | null;
  onChange: (time: string) => void;
}

export default function TimePicker({ value, onChange }: TimePickerProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <label className="block text-sm text-amber-300/80 mb-2 font-medium">
        🕐 Pick a Time
      </label>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`
          w-full px-4 py-3.5 rounded-xl bg-white/5 border text-left
          transition-all duration-300
          ${isOpen ? 'border-amber-400/50' : 'border-white/10'}
          ${value ? 'text-white' : 'text-white/30'}
        `}
      >
        {value || 'Select a time...'}
      </button>

      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="absolute top-full left-0 right-0 mt-2 max-h-48 overflow-y-auto rounded-xl bg-gray-900/95 backdrop-blur-xl border border-white/10 shadow-2xl z-30"
        >
          {TIME_OPTIONS.map((time) => (
            <button
              key={time}
              onClick={() => {
                onChange(time);
                setIsOpen(false);
              }}
              className={`
                w-full px-4 py-2.5 text-left text-sm transition-colors
                hover:bg-amber-400/10
                ${value === time ? 'bg-amber-400/15 text-amber-300' : 'text-white/70'}
              `}
            >
              {time}
            </button>
          ))}
        </motion.div>
      )}
    </div>
  );
}
