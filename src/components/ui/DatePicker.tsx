'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

interface DatePickerProps {
  value: string | null;
  onChange: (date: string) => void;
}

export default function DatePicker({ value, onChange }: DatePickerProps) {
  const [isFocused, setIsFocused] = useState(false);

  // Get minimum date (today)
  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="relative">
      <label className="block text-sm text-amber-300/80 mb-2 font-medium">
        📅 Pick a Date
      </label>
      <motion.div
        animate={{
          boxShadow: isFocused
            ? '0 0 30px rgba(255,215,0,0.2)'
            : '0 0 0px rgba(255,215,0,0)',
        }}
        className="relative rounded-xl overflow-hidden"
      >
        <input
          type="date"
          min={today}
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className={`
            w-full px-4 py-3.5 rounded-xl bg-white/5 border
            text-white placeholder-white/30
            focus:outline-none transition-all duration-300
            [color-scheme:dark]
            ${isFocused ? 'border-amber-400/50' : 'border-white/10'}
          `}
        />
      </motion.div>
    </div>
  );
}
