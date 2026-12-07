import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Sparkles, Leaf, HeartHandshake } from "lucide-react";
import { aboutSanctuaryImg, SERVICES } from "../data/services";
import aboutHerbalImg from "../assets/about-herbal-compress.jpg";
import aboutCornerImg from "../assets/about-wellness-corner.jpg";
import MotionTexture from "./MotionTexture";

const PILLARS = [
  {
    title: "Relax",
    subtitle: "Quiet the noise within",
    icon: Leaf,
  },
  {
    title: "Rejuvenate",
    subtitle: "Awaken skin & spirit",
    icon: Sparkles,
  },
  {
    title: "Restore",
    subtitle: "Balanced harmony",
    icon: HeartHandshake,
  },
];

const MAIN_ABOUT_SLIDES = [
  {
    id: "about-sanctuary",
    src: aboutSanctuaryImg,
    alt: "Serene Thai wellness lounge with brass singing bowl and orchids",
  },
  {
    id: "about-herbal-compress",
    src: aboutHerbalImg,
    alt: "Steamed Thai herbal compress bundles with hammered brass bowl and lotus petals",
  },
  {
    id: "about-aroma",
    src: SERVICES[9].image,
    alt: SERVICES[9].alt,
  },
  {
    id: "about-wellness-corner",
    src: aboutCornerImg,
    alt: "Warm candlelit Thai wellness corner with carved teak wood and amber lanterns",
  },
  {
    id: "about-balinese",
    src: SERVICES[8].image,
    alt: SERVICES[8].alt,
  },
];

const SECONDARY_ABOUT_SLIDES = SERVICES.map((service) => ({
  id: `about-sec-${service.id}`,
  src: service.image,
  alt: service.alt,
}));

const SLIDE_INTERVAL_MS = 3000;

export default function About() {
  const shouldReduceMotion = useReducedMotion();
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    if (shouldReduceMotion) return;
    const timer = setInterval(() => {
      setSlideIndex((prev) => prev + 1);
    }, SLIDE_INTERVAL_MS);

    return () => clearInterval(timer);
  }, [shouldReduceMotion]);

  const activeMain = MAIN_ABOUT_SLIDES[slideIndex % MAIN_ABOUT_SLIDES.length];
  const activeSecondary =
    SECONDARY_ABOUT_SLIDES[(slideIndex + 2) % SECONDARY_ABOUT_SLIDES.length];

  return (
    <section
      id="about"
      className="relative bg-[#F7F2E8] text-[#28251F] py-20 sm:py-28 lg:py-32 overflow-hidden"
    >
      <MotionTexture variant="light" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Asymmetric Editorial Image Composition with 3s Auto-Sliding */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-6 relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-[0_24px_60px_rgba(23,59,50,0.14)] border border-[#C8A96A]/30 aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/5] bg-[#173B32]">
              <AnimatePresence mode="sync">
                <motion.img
                  key={activeMain.id}
                  src={activeMain.src}
                  alt={activeMain.alt}
                  initial={
                    shouldReduceMotion
                      ? { opacity: 1 }
                      : { opacity: 0, scale: 1.04 }
                  }
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.85, ease: "easeInOut" }}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </AnimatePresence>
            </div>

            {/* Overlapping Secondary Accent Card (Auto-Sliding, No Buttons/Dots) */}
            {activeSecondary && (
              <div className="hidden sm:block absolute -bottom-8 -right-6 lg:-right-10 w-44 md:w-52 rounded-xl overflow-hidden border-2 border-[#F7F2E8] shadow-[0_18px_40px_rgba(23,59,50,0.2)] aspect-square bg-[#173B32]">
                <AnimatePresence mode="sync">
                  <motion.img
                    key={activeSecondary.id}
                    src={activeSecondary.src}
                    alt={activeSecondary.alt}
                    initial={
                      shouldReduceMotion
                        ? { opacity: 1 }
                        : { opacity: 0, scale: 1.05 }
                    }
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.85, ease: "easeInOut" }}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </AnimatePresence>
              </div>
            )}

            {/* Editorial Wellness Badge */}
            <div className="absolute top-6 left-6 bg-[#173B32]/90 backdrop-blur-sm text-[#F7F2E8] px-4 py-2.5 rounded-full border border-[#C8A96A]/40">
              <span className="text-[11px] uppercase tracking-[0.24em] text-[#E4D4A4]">
                Thai-Inspired Wellness
              </span>
            </div>
          </motion.div>

          {/* Editorial Content */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.12, ease: "easeOut" }}
            className="lg:col-span-6 lg:pl-6"
          >
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="w-8 h-px bg-[#C8A96A]" />
              <span className="text-xs uppercase tracking-[0.28em] text-[#173B32]/80 font-semibold">
                About Maya
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl lg:text-[52px] text-[#173B32] leading-[1.12] font-normal">
              Your Haven of{" "}
              <span className="italic text-[#8C6D32]">Serenity</span>
            </h2>

            <div className="mt-7 space-y-5 text-base sm:text-[17px] text-[#28251F]/85 leading-relaxed">
              <p>
                At MAYA THAI WELLNESS &amp; SPA, we believe true wellness begins
                with balance. Our spa offers a peaceful retreat where
                traditional Thai-inspired therapies meet a refined wellness
                experience.
              </p>
              <p>
                Every treatment is thoughtfully designed to help you unwind,
                rejuvenate, and restore harmony to your body and mind. Step away
                from the everyday rush and immerse yourself in a calming
                atmosphere of relaxation, warmth, and care.
              </p>
            </div>

            {/* Three Wellness Pillars */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="group relative overflow-hidden rounded-xl bg-[#EFE7D6]/85 border border-[#C8A96A]/30 p-4 sm:p-5 transition-all duration-400 hover:-translate-y-1.5 hover:border-[#C8A96A] hover:bg-[#F7F2E8] hover:shadow-[0_16px_36px_rgba(23,59,50,0.14)]"
                  >
                    <div className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-[#C8A96A]/15 to-transparent" />
                    <div className="w-9 h-9 rounded-full bg-[#173B32] text-[#E4D4A4] flex items-center justify-center mb-3 transition-all duration-300 group-hover:scale-110 group-hover:bg-[#C8A96A] group-hover:text-[#173B32]">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="font-serif text-xl text-[#173B32] font-medium">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#28251F]/70 tracking-wide">
                      {pillar.subtitle}
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
