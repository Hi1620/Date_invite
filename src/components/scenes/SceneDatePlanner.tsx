'use client';

import AnimatedText from '@/components/ui/AnimatedText';
import DatePicker from '@/components/ui/DatePicker';
import LuxuryButton from '@/components/ui/LuxuryButton';
import RestaurantCard from '@/components/ui/RestaurantCard';
import TimePicker from '@/components/ui/TimePicker';
import { useSceneTransition } from '@/hooks/useSceneTransition';
import { RESTAURANTS } from '@/lib/constants';
import { useJourneyStore } from '@/stores/journeyStore';
import { useEffect, useMemo } from 'react';

export default function SceneDatePlanner() {
  const { transitionTo } = useSceneTransition();
  const selectedDate = useJourneyStore((state) => state.selectedDate);
  const selectedTime = useJourneyStore((state) => state.selectedTime);
  const selectedRestaurant = useJourneyStore((state) => state.selectedRestaurant);
  const setDateSelection = useJourneyStore((state) => state.setDateSelection);
  useEffect(() => {
  if (!selectedDate && !selectedTime && !selectedRestaurant) {
    setDateSelection(
      '2026-06-28',
      '7:00 PM',
      'roof-asian'
    );
  }
}, []);
  const isReady = !!selectedDate && !!selectedTime && !!selectedRestaurant;
  const selectedRestaurantData = useMemo(
    () => RESTAURANTS.find((item) => item.id === selectedRestaurant),
    [selectedRestaurant]
  );

  return (
    <section className="relative flex min-h-screen-safe flex-col items-center justify-center overflow-hidden bg-[#0f121e] px-6 py-10 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,215,0,0.1),_transparent_18%),radial-gradient(circle_at_bottom_right,_rgba(81,155,255,0.1),_transparent_20%)] pointer-events-none" />
      <div className="absolute inset-0 bg-black/70" />

      <div className="relative z-10 flex w-full max-w-6xl flex-col gap-10 text-center">
        <AnimatedText variant="luxury" className="text-4xl sm:text-5xl xl:text-6xl font-semibold text-glow-gold">
          Our Perfect Evening Together ❤️
        </AnimatedText>

        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-6 rounded-[2rem] border border-white/10 bg-black/30 p-8 shadow-[0_20px_80px_rgba(0,0,0,0.45)] backdrop-blur-xl">
            <DatePicker value={selectedDate} onChange={(value) => setDateSelection(value, selectedTime, selectedRestaurant)} />
            <TimePicker value={selectedTime} onChange={(value) => setDateSelection(selectedDate, value, selectedRestaurant)} />
          </div>

          <div className="space-y-6 rounded-[2rem] border border-white/10 bg-black/30 p-8 shadow-[0_20px_80px_rgba(0,0,0,0.45)] backdrop-blur-xl">
            <h2 className="text-xl font-semibold text-white">Select restaurant</h2>
            <div className="grid gap-4 max-h-96 overflow-y-auto max-h-96 overflow-y-auto">
              {RESTAURANTS.map((restaurant) => (
                <RestaurantCard
                  key={restaurant.id}
                  restaurantId={restaurant.id}
                  isSelected={selectedRestaurant === restaurant.id}
                  onSelect={(id) => setDateSelection(selectedDate, selectedTime, id)}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-[2rem] border border-white/10 bg-black/25 p-6 shadow-[0_20px_80px_rgba(0,0,0,0.35)] backdrop-blur-xl">
          <p className="text-white/70 mb-4">Here's our little plan for a memorable evening together ❤️</p>
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-4 text-left">
              <span className="block text-sm text-amber-300">Date</span>
              <strong className="block mt-2 text-white">{selectedDate ?? 'Not selected'}</strong>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-4 text-left">
              <span className="block text-sm text-amber-300">Time</span>
              <strong className="block mt-2 text-white">{selectedTime ?? 'Not selected'}</strong>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-4 text-left">
              <span className="block text-sm text-amber-300">Restaurant</span>
              <strong className="block mt-2 text-white">{selectedRestaurantData?.name ?? 'Not selected'}</strong>
            </div>
          </div>
        </div>

        <div className="flex justify-center">
          <LuxuryButton onClick={() => transitionTo(11)} disabled={!isReady} size="lg">
            Confirm Our Date ❤️
          </LuxuryButton>
        </div>
      </div>
    </section>
  );
}
