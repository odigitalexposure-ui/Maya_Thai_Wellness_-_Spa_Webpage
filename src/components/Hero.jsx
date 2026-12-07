import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowDownRight,
  MessageCircle,
  ChevronDown,
} from 'lucide-react';
import { BUSINESS_INFO, HERO_SLIDES } from '../data/services';

gsap.registerPlugin(ScrollTrigger);

const SLIDE_INTERVAL_MS = 3000;

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const [activeSlide, setActiveSlide] = useState(0);
  const bgRef = useRef(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    if (shouldReduceMotion || !bgRef.current || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(bgRef.current, {
        yPercent: 14,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [shouldReduceMotion]);

  // Auto-slide every 3 seconds; reset timer whenever activeSlide changes
  useEffect(() => {
    if (shouldReduceMotion) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL_MS);

    return () => clearInterval(timer);
  }, [activeSlide, shouldReduceMotion]);

  const scrollToSection = (selector) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const whatsappQuickUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hello MAYA THAI WELLNESS & SPA, I would like to book a spa experience.'
  )}`;

  const currentSlide = HERO_SLIDES[activeSlide];

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-[100svh] flex items-center justify-center overflow-hidden bg-[#102B24] text-[#F7F2E8] pt-24 pb-20"
    >
      {/* Auto-Sliding Background Images with Lighter Overlay */}
      <div
        ref={bgRef}
        className="absolute inset-0 -top-12 -bottom-12 pointer-events-none will-change-transform"
      >
        <AnimatePresence mode="sync">
          <motion.img
            key={currentSlide.id}
            src={currentSlide.src}
            alt={currentSlide.alt}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.9, ease: 'easeInOut' }}
            className="absolute inset-0 w-full h-full object-cover object-center"
            fetchPriority="high"
          />
        </AnimatePresence>

        {/* Decreased Overlay Opacity so the Sanctuary Photography Shines Through */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#102B24]/45 via-[#173B32]/20 to-[#102B24]/60" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,43,36,0.34)_0%,rgba(16,43,36,0.18)_55%,rgba(16,43,36,0.48)_100%)]" />
      </div>

      {/* Subtle Corner Architectural Borders */}
      <div className="pointer-events-none absolute inset-5 sm:inset-8 lg:inset-10 border border-[#C8A96A]/25 rounded-2xl" />

      {/* Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 sm:px-14 text-center">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.15, ease: 'easeOut' }}
          className="inline-flex items-center gap-3 mb-6"
        >
          <span className="w-8 sm:w-12 h-px bg-[#C8A96A]/80" />
          <span className="text-[11px] sm:text-xs uppercase tracking-[0.34em] text-[#E4D4A4] drop-shadow-sm">
            Kolkata &bull; AJC Bose Road
          </span>
          <span className="w-8 sm:w-12 h-px bg-[#C8A96A]/80" />
        </motion.div>

        <motion.p
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease: 'easeOut' }}
          className="font-serif text-lg sm:text-2xl tracking-[0.2em] uppercase text-[#E4D4A4] mb-3 drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]"
        >
          MAYA THAI WELLNESS &amp; SPA
        </motion.p>

        <motion.h1
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease: 'easeOut' }}
          className="font-serif text-4xl sm:text-6xl lg:text-7xl font-normal tracking-tight text-[#F7F2E8] leading-[1.08] drop-shadow-[0_4px_20px_rgba(0,0,0,0.45)]"
        >
          An Experience <span className="italic text-[#E4D4A4]">Within</span>
        </motion.h1>

        <motion.p
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.45, ease: 'easeOut' }}
          className="mt-6 max-w-2xl mx-auto text-sm sm:text-base lg:text-lg text-[#F7F2E8]/95 leading-relaxed font-light drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)]"
        >
          Discover the art of relaxation through authentic Thai-inspired wellness therapies,
          rejuvenating spa rituals, and personalized treatments designed to restore harmony to your
          body and mind.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.55, ease: 'easeOut' }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            type="button"
            onClick={() => scrollToSection('#services')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#C8A96A] text-[#173B32] text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] hover:bg-[#E4D4A4] hover:-translate-y-0.5 transition-all duration-300 shadow-[0_8px_28px_rgba(200,169,106,0.35)] cursor-pointer"
          >
            <span>Explore Our Treatments</span>
            <ArrowDownRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => scrollToSection('#contact')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#173B32]/55 backdrop-blur-sm border border-[#C8A96A]/80 text-[#F7F2E8] text-xs sm:text-sm font-medium uppercase tracking-[0.18em] hover:bg-[#C8A96A]/25 hover:border-[#E4D4A4] hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
          >
            <span>Book Your Experience</span>
          </button>
        </motion.div>

        {/* WhatsApp Booking Shortcut */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-6"
        >
          <a
            href={whatsappQuickUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs tracking-[0.18em] uppercase text-[#E4D4A4] hover:text-[#F7F2E8] transition-colors drop-shadow-sm"
          >
            <MessageCircle className="w-4 h-4 text-[#C8A96A]" />
            <span>Instant WhatsApp Concierge</span>
          </a>
        </motion.div>
      </div>

      {/* Bottom Slide Controls + Scroll Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-3">
        {/* Slide Indicator Dots */}
        <div className="flex items-center gap-2.5 bg-[#102B24]/55 backdrop-blur-md border border-[#C8A96A]/35 rounded-full px-3.5 py-1.5">
          {HERO_SLIDES.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setActiveSlide(idx)}
              aria-label={`Show slide ${idx + 1}: ${slide.label}`}
              aria-current={idx === activeSlide ? 'true' : 'false'}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                idx === activeSlide
                  ? 'w-6 bg-[#C8A96A]'
                  : 'w-2 bg-[#F7F2E8]/45 hover:bg-[#E4D4A4]'
              }`}
            />
          ))}
        </div>

        {/* Scroll Indicator */}
        <button
          type="button"
          onClick={() => scrollToSection('#about')}
          aria-label="Scroll to About section"
          className="flex items-center gap-1.5 text-[#E4D4A4]/85 hover:text-[#E4D4A4] transition-colors cursor-pointer"
        >
          <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
          <motion.span
            animate={shouldReduceMotion ? {} : { y: [0, 4, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ChevronDown className="w-3.5 h-3.5 text-[#C8A96A]" />
          </motion.span>
        </button>
      </div>
    </section>
  );
}
