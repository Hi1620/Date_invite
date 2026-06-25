'use client';

import ParticleField from '@/components/effects/ParticleField';
import RosePetals from '@/components/effects/RosePetals';
import AnimatedText from '@/components/ui/AnimatedText';
import { motion } from 'framer-motion';

export default function SceneGrandFinale() {
  return (
    <section className="relative flex min-h-screen-safe items-center justify-center overflow-hidden bg-[#04050a] px-6 py-10 text-white">
      <RosePetals count={180} windStrength={0.6} className="opacity-90" colors={['#ffc2d1', '#ffd7e5', '#ffe7f1', '#ffb6c1']} />
      <ParticleField count={50} speed={0.35} className="opacity-80" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,201,111,0.12),_transparent_20%),radial-gradient(circle_at_bottom,_rgba(255,255,255,0.06),_transparent_25%)] pointer-events-none" />
      <div className="absolute inset-0 bg-black/60" />

      <div className="relative z-10 flex w-full max-w-4xl flex-col gap-10 text-center">
        <AnimatedText variant="luxury" className="text-4xl sm:text-5xl xl:text-6xl font-semibold text-glow-gold">
          Dear Ritika,
        </AnimatedText>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="rounded-[2.5rem] border border-white/10 bg-black/40 p-10 text-left shadow-[0_25px_90px_rgba(0,0,0,0.45)] backdrop-blur-xl"
        >
          <p className="mb-4 text-lg text-white/90">Thank you for taking this little journey.</p>
          <p className="mb-4 text-white/70 leading-8">The No button has officially retired. A beautiful memory has now begun. See you soon ❤️</p>
          <p className="text-white/60">— Dhanush</p>
        </motion.div>

        <p className="text-xl font-semibold text-rose-200 text-glow-rose">💖 THE END 💖</p>
      </div>
    </section>
  );
}
