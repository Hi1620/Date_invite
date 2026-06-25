'use client';

import { motion } from 'framer-motion';
import { RESTAURANTS } from '@/lib/constants';

interface RestaurantCardProps {
  restaurantId: string;
  isSelected: boolean;
  onSelect: (id: string) => void;
}

export default function RestaurantCard({
  restaurantId,
  isSelected,
  onSelect,
}: RestaurantCardProps) {
  const restaurant = RESTAURANTS.find((r) => r.id === restaurantId);
  if (!restaurant) return null;

  return (
    <motion.button
      whileHover={{ scale: 1.05, y: -3 }}
      whileTap={{ scale: 0.95 }}
      onClick={() => onSelect(restaurant.id)}
      className={`
        relative p-4 rounded-xl text-left transition-all duration-300
        backdrop-blur-xl border overflow-hidden
        ${
          isSelected
            ? 'border-amber-400/50 bg-amber-400/10 shadow-[0_0_30px_rgba(255,215,0,0.15)]'
            : 'border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/8'
        }
      `}
    >
      {/* Selection indicator */}
      {isSelected && (
        <motion.div
          layoutId="restaurant-selection"
          className="absolute inset-0 border-2 border-amber-400/40 rounded-xl"
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        />
      )}

      {/* Colored accent */}
      <div
        className="absolute top-0 left-0 w-full h-1 rounded-t-xl"
        style={{ backgroundColor: restaurant.color }}
      />

      <div className="text-3xl mb-2">{restaurant.emoji}</div>
      <div className="font-semibold text-white text-sm">{restaurant.name}</div>
      <div className="text-white/50 text-xs mt-1">{restaurant.description}</div>

      {isSelected && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute top-3 right-3 w-5 h-5 bg-amber-400 rounded-full flex items-center justify-center"
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="3">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </motion.div>
      )}
    </motion.button>
  );
}
