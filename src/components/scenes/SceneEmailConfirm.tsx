'use client';

import AnimatedText from '@/components/ui/AnimatedText';
import LuxuryButton from '@/components/ui/LuxuryButton';
import { sendDateConfirmation } from '@/lib/emailjs';
import { formatDate } from '@/lib/utils';
import { useJourneyStore } from '@/stores/journeyStore';
import { useEffect, useState } from 'react';

export default function SceneEmailConfirm() {
  const selectedDate = useJourneyStore((state) => state.selectedDate);
  const selectedTime = useJourneyStore((state) => state.selectedTime);
  const selectedRestaurant = useJourneyStore((state) => state.selectedRestaurant);
  const setEmailSent = useJourneyStore((state) => state.setEmailSent);
  const setEmailError = useJourneyStore((state) => state.setEmailError);
  const emailSent = useJourneyStore((state) => state.emailSent);
  const emailError = useJourneyStore((state) => state.emailError);
  const goToScene = useJourneyStore((state) => state.goToScene);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!selectedDate || !selectedTime || !selectedRestaurant) return;

    const sendEmail = async () => {
      setIsLoading(true);
      const success = await sendDateConfirmation({
        name: 'Ritika',
        response: 'YES',
        date: selectedDate,
        time: selectedTime,
        restaurant: selectedRestaurant,
        timestamp: new Date().toISOString(),
      });

      setEmailSent(success);
      setEmailError(success ? null : 'We could not send the email. Please try again.');
      setIsLoading(false);
    };

    sendEmail();
  }, [selectedDate, selectedRestaurant, selectedTime, setEmailError, setEmailSent]);

  const handleRetry = async () => {
    setIsLoading(true);
    const success = await sendDateConfirmation({
      name: 'Ritika',
      response: 'YES',
      date: selectedDate ?? '',
      time: selectedTime ?? '',
      restaurant: selectedRestaurant ?? '',
      timestamp: new Date().toISOString(),
    });

    setEmailSent(success);
    setEmailError(success ? null : 'The email still could not be sent. Please check your setup.');
    setIsLoading(false);
  };

  if (!selectedDate || !selectedTime || !selectedRestaurant) {
    return (
      <section className="relative flex min-h-screen-safe items-center justify-center overflow-hidden bg-[#0d1018] px-6 text-white">
        <div className="relative z-10 text-center max-w-xl rounded-[2rem] border border-white/10 bg-black/40 p-10 shadow-[0_20px_60px_rgba(0,0,0,0.5)] backdrop-blur-xl">
          <AnimatedText variant="luxury" className="text-3xl font-semibold text-glow-gold">
            Something is missing.
          </AnimatedText>
          <p className="mt-4 text-white/70">
            Please choose a date, time and restaurant before sending the invitation.
          </p>
          <div className="mt-8">
            <LuxuryButton onClick={() => goToScene(10)} size="lg">
              Return to planner
            </LuxuryButton>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative flex min-h-screen-safe items-center justify-center overflow-hidden bg-[#080a11] px-6 py-10 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,215,160,0.08),_transparent_22%),radial-gradient(circle_at_bottom,_rgba(98,149,255,0.08),_transparent_22%)] pointer-events-none" />
      <div className="absolute inset-0 bg-black/80" />

      <div className="relative z-10 flex w-full max-w-4xl flex-col items-center gap-8 rounded-[2rem] border border-white/10 bg-black/50 p-10 shadow-[0_25px_80px_rgba(0,0,0,0.45)] backdrop-blur-xl">
        <AnimatedText variant="luxury" className="text-4xl sm:text-5xl font-semibold text-glow-gold">
          Sending your invitation
        </AnimatedText>
        <p className="max-w-3xl text-center text-white/70 text-base leading-7">
          Confirming our date details and sending a message so this moment becomes a beautiful memory.
        </p>

        <div className="grid w-full gap-4 sm:grid-cols-3">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-5 text-left">
            <span className="text-sm text-amber-300">Date</span>
            <div className="mt-3 text-lg text-white">{formatDate(selectedDate)}</div>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/5 p-5 text-left">
            <span className="text-sm text-amber-300">Time</span>
            <div className="mt-3 text-lg text-white">{selectedTime}</div>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/5 p-5 text-left">
            <span className="text-sm text-amber-300">Restaurant</span>
            <div className="mt-3 text-lg text-white">{selectedRestaurant}</div>
          </div>
        </div>

        {isLoading && (
          <div className="rounded-3xl border border-white/10 bg-white/5 px-6 py-4 text-sm text-white/70">
            Sending... please hold the magic.
          </div>
        )}

        {!isLoading && emailError && (
          <div className="rounded-3xl border border-red-400/20 bg-red-500/10 px-6 py-4 text-sm text-red-200">
            {emailError}
          </div>
        )}

        {!isLoading && emailSent && (
          <div className="rounded-3xl border border-emerald-400/20 bg-emerald-500/10 px-6 py-4 text-sm text-emerald-100">
            Email sent successfully! You are ready for the finale.
          </div>
        )}

        <div className="flex flex-col items-center gap-4 sm:flex-row">
          {!emailSent && (
            <LuxuryButton onClick={handleRetry} variant="rose" size="md">
              Retry Sending
            </LuxuryButton>
          )}
          <LuxuryButton onClick={() => goToScene(12)} disabled={!emailSent} size="lg">
            Continue to the grand finale
          </LuxuryButton>
        </div>
      </div>
    </section>
  );
}
