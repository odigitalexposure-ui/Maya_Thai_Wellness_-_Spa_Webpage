import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { SERVICES } from '../data/services';
import ServiceCard from './ServiceCard';
import MotionTexture from './MotionTexture';

const INITIAL_VISIBLE_COUNT = 4;

export default function Services({ onBookService }) {
  const shouldReduceMotion = useReducedMotion();
  const [showAll, setShowAll] = useState(false);

  const visibleServices = showAll ? SERVICES : SERVICES.slice(0, INITIAL_VISIBLE_COUNT);
  const hasMore = SERVICES.length > INITIAL_VISIBLE_COUNT;

  const handleToggle = () => {
    setShowAll((prev) => !prev);
  };

  return (
    <section
      id="services"
      className="relative bg-[#173B32] text-[#F7F2E8] py-20 sm:py-28 lg:py-32 overflow-hidden"
    >
      <MotionTexture variant="dark" />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="text-center max-w-3xl mx-auto mb-14 sm:mb-16"
        >
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="w-8 h-px bg-[#C8A96A]" />
            <span className="text-xs uppercase tracking-[0.28em] text-[#E4D4A4] font-medium">
              Curated Therapies
            </span>
            <span className="w-8 h-px bg-[#C8A96A]" />
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl lg:text-[52px] text-[#F7F2E8] font-normal leading-tight">
            Our Signature Spa <span className="italic text-[#E4D4A4]">Treatments</span>
          </h2>

          <p className="mt-4 text-sm sm:text-base text-[#F7F2E8]/80 leading-relaxed">
            Discover personalized wellness experiences crafted to relax, rejuvenate, and restore.
          </p>
        </motion.div>

        {/* Full-Width Landscape Service Cards Stack */}
        <div className="flex flex-col gap-6 sm:gap-8">
          {visibleServices.map((service, index) => (
            <ServiceCard
              key={service.id}
              service={service}
              index={index}
              onBookService={onBookService}
            />
          ))}
        </div>

        {/* Show More / Show Less Toggle */}
        {hasMore && (
          <div className="mt-12 text-center">
            <button
              type="button"
              onClick={handleToggle}
              aria-expanded={showAll}
              className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-[#C8A96A] text-[#173B32] text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] hover:bg-[#E4D4A4] hover:-translate-y-0.5 transition-all duration-300 shadow-[0_8px_28px_rgba(200,169,106,0.3)] cursor-pointer"
            >
              <span>{showAll ? 'Show Less Treatments' : `Show More Treatments (${SERVICES.length - INITIAL_VISIBLE_COUNT} More)`}</span>
              {showAll ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
