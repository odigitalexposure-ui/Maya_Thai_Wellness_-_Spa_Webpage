import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import LotusLogo from './LotusLogo';

export default function CurtainIntro({ onComplete }) {
  const shouldReduceMotion = useReducedMotion();
  const [phase, setPhase] = useState(shouldReduceMotion ? 'done' : 'brand');

  useEffect(() => {
    if (shouldReduceMotion) {
      onComplete?.();
      return;
    }

    const openTimer = setTimeout(() => {
      setPhase('opening');
    }, 950);

    const doneTimer = setTimeout(() => {
      setPhase('done');
      onComplete?.();
    }, 2050);

    return () => {
      clearTimeout(openTimer);
      clearTimeout(doneTimer);
    };
  }, [shouldReduceMotion, onComplete]);

  if (phase === 'done') return null;

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 pointer-events-none overflow-hidden flex"
        aria-hidden="true"
      >
        {/* Left Curtain Panel */}
        <motion.div
          initial={{ x: '0%' }}
          animate={{ x: phase === 'opening' ? '-100%' : '0%' }}
          transition={{ duration: 1.05, ease: [0.77, 0, 0.175, 1] }}
          className="relative w-1/2 h-full bg-[#173B32] border-r border-[#C8A96A]/45 shadow-[inset_-24px_0_60px_rgba(16,43,36,0.75)]"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_100%_50%,rgba(200,169,106,0.12),transparent_65%)]" />
          <div className="absolute top-6 bottom-6 right-4 w-px bg-gradient-to-b from-transparent via-[#C8A96A]/40 to-transparent" />
        </motion.div>

        {/* Right Curtain Panel */}
        <motion.div
          initial={{ x: '0%' }}
          animate={{ x: phase === 'opening' ? '100%' : '0%' }}
          transition={{ duration: 1.05, ease: [0.77, 0, 0.175, 1] }}
          className="relative w-1/2 h-full bg-[#173B32] border-l border-[#C8A96A]/45 shadow-[inset_24px_0_60px_rgba(16,43,36,0.75)]"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_0%_50%,rgba(200,169,106,0.12),transparent_65%)]" />
          <div className="absolute top-6 bottom-6 left-4 w-px bg-gradient-to-b from-transparent via-[#C8A96A]/40 to-transparent" />
        </motion.div>

        {/* Center Brand Crest */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{
            opacity: phase === 'opening' ? 0 : 1,
            scale: phase === 'opening' ? 1.04 : 1,
          }}
          transition={{ duration: phase === 'opening' ? 0.45 : 0.65, ease: 'easeOut' }}
          className="absolute inset-0 flex flex-col items-center justify-center text-center px-6"
        >
          <div className="flex flex-col items-center">
            <LotusLogo className="w-16 h-16 sm:w-20 sm:h-20 mb-5" color="#E4D4A4" />
            <div className="w-16 h-px bg-gradient-to-r from-transparent via-[#C8A96A] to-transparent mb-5" />
            <p className="font-serif text-2xl sm:text-4xl tracking-[0.22em] text-[#F7F2E8] font-medium uppercase">
              MAYA THAI WELLNESS &amp; SPA
            </p>
            <p className="mt-3 text-xs sm:text-sm tracking-[0.35em] uppercase text-[#C8A96A]">
              An Experience Within
            </p>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
