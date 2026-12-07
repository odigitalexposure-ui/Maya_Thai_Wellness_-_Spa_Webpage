import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Phone, ArrowUp, Headphones, Volume2, VolumeX } from 'lucide-react';
import { BUSINESS_INFO } from '../data/services';
import { spaSoundscape } from '../utils/spaSoundscape';

function WhatsAppIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M16.004 2.667C8.65 2.667 2.667 8.65 2.667 16.004c0 2.35.614 4.643 1.78 6.663L2.667 29.333l6.835-1.792a13.28 13.28 0 0 0 6.502 1.693h.005c7.352 0 13.324-5.983 13.324-13.336 0-3.562-1.387-6.911-3.906-9.43a13.25 13.25 0 0 0-9.423-3.801Zm0 24.422h-.004a11.05 11.05 0 0 1-5.636-1.543l-.404-.24-4.057 1.064 1.083-3.955-.263-.418a11.036 11.036 0 0 1-1.691-5.893c0-6.103 4.966-11.069 11.072-11.069 2.956 0 5.735 1.152 7.824 3.243a11.002 11.002 0 0 1 3.242 7.829c0 6.104-4.967 11.072-11.166 11.072Zm6.073-8.293c-.333-.167-1.97-.972-2.275-1.083-.305-.111-.527-.167-.749.167-.222.333-.86 1.083-1.055 1.305-.194.222-.389.25-.722.083-.333-.167-1.406-.518-2.678-1.653-.99-.883-1.658-1.974-1.852-2.307-.194-.333-.021-.513.146-.68.15-.149.333-.389.499-.583.167-.194.222-.333.333-.555.111-.222.056-.417-.028-.583-.083-.167-.749-1.805-1.027-2.472-.27-.65-.546-.562-.749-.572l-.638-.011c-.222 0-.583.083-.888.417-.305.333-1.166 1.139-1.166 2.777s1.194 3.221 1.36 3.443c.167.222 2.349 3.587 5.691 5.03.795.343 1.415.548 1.899.701.798.254 1.525.218 2.099.132.64-.096 1.97-.805 2.248-1.583.278-.777.278-1.444.194-1.583-.083-.139-.305-.222-.638-.389Z" />
    </svg>
  );
}

export default function FloatingActions() {
  const shouldReduceMotion = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [soundPlaying, setSoundPlaying] = useState(true);
  const [needsUnlock, setNeedsUnlock] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 360);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    spaSoundscape.start();

    const checkState = () => {
      if (spaSoundscape.isSuspended()) {
        setNeedsUnlock(true);
      } else {
        setNeedsUnlock(false);
      }
    };

    // Check shortly after mount whether browser autoplay allowed immediate playback
    const initTimer = setTimeout(checkState, 150);

    const unlockAudio = async () => {
      if (!spaSoundscape.isPlaying) return;
      const running = await spaSoundscape.resumeIfNeeded();
      if (running) {
        setNeedsUnlock(false);
        window.removeEventListener('pointerdown', unlockAudio);
        window.removeEventListener('touchstart', unlockAudio);
        window.removeEventListener('click', unlockAudio);
        window.removeEventListener('keydown', unlockAudio);
      }
    };

    window.addEventListener('pointerdown', unlockAudio, { passive: true });
    window.addEventListener('touchstart', unlockAudio, { passive: true });
    window.addEventListener('click', unlockAudio, { passive: true });
    window.addEventListener('keydown', unlockAudio, { passive: true });

    return () => {
      clearTimeout(initTimer);
      window.removeEventListener('pointerdown', unlockAudio);
      window.removeEventListener('touchstart', unlockAudio);
      window.removeEventListener('click', unlockAudio);
      window.removeEventListener('keydown', unlockAudio);
      spaSoundscape.stop();
    };
  }, []);

  const toggleSound = async () => {
    if (soundPlaying && !spaSoundscape.isSuspended()) {
      spaSoundscape.stop();
      setSoundPlaying(false);
      setNeedsUnlock(false);
    } else {
      const started = spaSoundscape.start();
      if (started) {
        await spaSoundscape.resumeIfNeeded();
        setSoundPlaying(true);
        setNeedsUnlock(spaSoundscape.isSuspended());
      }
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: shouldReduceMotion ? 'auto' : 'smooth' });
  };

  const whatsappUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${BUSINESS_INFO.name}, I would like to book a spa experience.`
  )}`;

  return (
    <div className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-20 lg:z-40 flex flex-col items-end gap-2.5">
      {/* Scroll-to-Top Up Arrow (visible in middle / bottom of page) */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            type="button"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.9 }}
            transition={{ duration: 0.25 }}
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#173B32]/90 backdrop-blur-md border border-[#C8A96A]/55 text-[#E4D4A4] hover:bg-[#C8A96A] hover:text-[#173B32] shadow-[0_10px_28px_rgba(0,0,0,0.28)] flex items-center justify-center transition-colors duration-300 cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Relaxation Sound Mute / Unmute Button */}
      <div className="relative flex items-center gap-2.5">
        <AnimatePresence>
          {soundPlaying && needsUnlock && (
            <motion.span
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: 8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 8 }}
              className="hidden sm:inline-block px-3 py-1.5 rounded-full bg-[#102B24]/90 backdrop-blur-md border border-[#C8A96A]/45 text-[10px] uppercase tracking-[0.18em] text-[#E4D4A4] whitespace-nowrap shadow-lg"
            >
              Tap anywhere for sound
            </motion.span>
          )}
        </AnimatePresence>

        <button
          type="button"
          onClick={toggleSound}
          aria-label={soundPlaying ? 'Mute spa relaxation sound' : 'Unmute spa relaxation sound'}
          title={soundPlaying ? 'Mute relaxation sound' : 'Play relaxation sound'}
          className={`relative w-11 h-11 sm:w-12 sm:h-12 rounded-full backdrop-blur-md border shadow-[0_10px_28px_rgba(0,0,0,0.28)] flex items-center justify-center transition-all duration-300 cursor-pointer ${
            soundPlaying
              ? 'bg-[#173B32] border-[#E4D4A4] text-[#E4D4A4] shadow-[0_0_20px_rgba(200,169,106,0.4)]'
              : 'bg-[#173B32]/85 border-[#C8A96A]/45 text-[#F7F2E8]/75 hover:border-[#C8A96A] hover:text-[#E4D4A4]'
          }`}
        >
          {soundPlaying ? (
            <Volume2 className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
          ) : (
            <VolumeX className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
          )}
        </button>
      </div>

      {/* Global Hover-Expandable Call & WhatsApp Floating Concierge */}
      <div
        className="relative flex flex-col items-end"
        onMouseEnter={() => setMenuOpen(true)}
        onMouseLeave={() => setMenuOpen(false)}
      >
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.96 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="mb-3 w-60 rounded-2xl bg-[#102B24]/95 backdrop-blur-xl border border-[#C8A96A]/50 shadow-[0_20px_50px_rgba(0,0,0,0.45)] p-2.5 space-y-1.5"
            >
              <p className="px-3 pt-1 pb-1.5 text-[10px] uppercase tracking-[0.24em] text-[#C8A96A] border-b border-[#C8A96A]/20">
                Connect With Us
              </p>

              {/* Calling Number 1 */}
              <a
                href={BUSINESS_INFO.phoneHref}
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-[#173B32]/70 hover:bg-[#C8A96A] text-[#F7F2E8] hover:text-[#173B32] transition-colors duration-200 group"
              >
                <span className="w-8 h-8 rounded-full bg-[#102B24] border border-[#C8A96A]/45 text-[#E4D4A4] flex items-center justify-center shrink-0">
                  <Phone className="w-3.5 h-3.5" />
                </span>
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase tracking-[0.16em] opacity-75">
                    Call Desk 1
                  </span>
                  <span className="text-xs font-semibold tracking-wider">
                    {BUSINESS_INFO.phone}
                  </span>
                </div>
              </a>

              {/* Calling Number 2 */}
              <a
                href={BUSINESS_INFO.secondaryPhoneHref}
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-[#173B32]/70 hover:bg-[#C8A96A] text-[#F7F2E8] hover:text-[#173B32] transition-colors duration-200 group"
              >
                <span className="w-8 h-8 rounded-full bg-[#102B24] border border-[#C8A96A]/45 text-[#E4D4A4] flex items-center justify-center shrink-0">
                  <Phone className="w-3.5 h-3.5" />
                </span>
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase tracking-[0.16em] opacity-75">
                    Call Desk 2
                  </span>
                  <span className="text-xs font-semibold tracking-wider">
                    {BUSINESS_INFO.secondaryPhone}
                  </span>
                </div>
              </a>

              {/* WhatsApp Button with Original WhatsApp Icon */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-[#25D366]/18 hover:bg-[#25D366] border border-[#25D366]/45 text-[#F7F2E8] hover:text-[#0B1D18] transition-colors duration-200"
              >
                <span className="w-8 h-8 rounded-full bg-[#25D366] text-white flex items-center justify-center shrink-0">
                  <WhatsAppIcon className="w-4 h-4" />
                </span>
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase tracking-[0.16em] opacity-80">
                    WhatsApp
                  </span>
                  <span className="text-xs font-semibold tracking-wider">
                    {BUSINESS_INFO.phone}
                  </span>
                </div>
              </a>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Icon-Only Trigger Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Open call and WhatsApp options"
          aria-expanded={menuOpen}
          className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-gradient-to-r from-[#C8A96A] to-[#E4D4A4] text-[#173B32] shadow-[0_12px_32px_rgba(16,43,36,0.45)] border border-[#F7F2E8]/40 hover:brightness-105 hover:scale-105 flex items-center justify-center transition-all duration-300 cursor-pointer"
        >
          <Headphones className="w-5 h-5 shrink-0" />
        </button>
      </div>
    </div>
  );
}
