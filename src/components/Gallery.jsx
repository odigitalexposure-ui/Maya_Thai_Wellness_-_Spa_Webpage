import { useState, useCallback } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Expand, ChevronDown, ChevronUp } from 'lucide-react';
import { GALLERY_IMAGES } from '../data/services';
import GalleryModal from './GalleryModal';
import MotionTexture from './MotionTexture';

const INITIAL_GALLERY_COUNT = 4;

export default function Gallery() {
  const shouldReduceMotion = useReducedMotion();
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [showAll, setShowAll] = useState(false);

  const visibleImages = showAll
    ? GALLERY_IMAGES
    : GALLERY_IMAGES.slice(0, INITIAL_GALLERY_COUNT);
  const hasMore = GALLERY_IMAGES.length > INITIAL_GALLERY_COUNT;

  const handleClose = useCallback(() => {
    setSelectedIndex(null);
  }, []);

  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + visibleImages.length) % visibleImages.length
    );
  }, [visibleImages.length]);

  const handleNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % visibleImages.length
    );
  }, [visibleImages.length]);

  return (
    <section
      id="gallery"
      className="relative bg-[#F7F2E8] text-[#28251F] py-20 sm:py-28 lg:py-32 overflow-hidden"
    >
      <MotionTexture variant="light" />
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="w-8 h-px bg-[#C8A96A]" />
            <span className="text-xs uppercase tracking-[0.28em] text-[#173B32]/80 font-semibold">
              Visual Gallery
            </span>
            <span className="w-8 h-px bg-[#C8A96A]" />
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl lg:text-[52px] text-[#173B32] font-normal leading-tight">
            Moments of <span className="italic text-[#8C6D32]">Tranquility</span>
          </h2>

          <p className="mt-4 text-sm sm:text-base text-[#28251F]/75 leading-relaxed">
            Step inside our serene treatment suites, candlelit sanctuaries, and restorative rituals.
          </p>
        </motion.div>

        {/* Responsive Landscape Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
          {visibleImages.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: (idx % 4) * 0.06, ease: 'easeOut' }}
              onClick={() => setSelectedIndex(idx)}
              aria-label={`View ${item.title} in fullscreen`}
              className="group relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-[#C8A96A]/35 bg-[#173B32] text-left cursor-pointer shadow-[0_12px_32px_rgba(23,59,50,0.12)] hover:-translate-y-1.5 hover:border-[#C8A96A] hover:shadow-[0_22px_50px_rgba(23,59,50,0.24)] transition-all duration-500 focus:outline-none focus:ring-2 focus:ring-[#C8A96A]"
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
              />

              {/* Hover Gradient & Caption */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#102B24]/80 via-[#173B32]/15 to-transparent opacity-70 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-400" />

              <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#173B32]/85 border border-[#C8A96A]/50 text-[#E4D4A4] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 scale-90 group-hover:scale-100">
                <Expand className="w-4 h-4" />
              </div>

              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 translate-y-1 sm:translate-y-3 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100 transition-all duration-400">
                <span className="text-[10px] uppercase tracking-[0.24em] text-[#E4D4A4]">
                  {item.category}
                </span>
                <p className="font-serif text-xl sm:text-2xl text-[#F7F2E8] mt-0.5">
                  {item.title}
                </p>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Show More / Show Less Toggle */}
        {hasMore && (
          <div className="mt-12 text-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              aria-expanded={showAll}
              className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-[#173B32] text-[#F7F2E8] border border-[#C8A96A]/50 text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] hover:bg-[#C8A96A] hover:text-[#173B32] hover:-translate-y-0.5 transition-all duration-300 shadow-[0_8px_24px_rgba(23,59,50,0.18)] cursor-pointer"
            >
              <span>
                {showAll
                  ? 'Show Less Photos'
                  : `Show More Photos (${GALLERY_IMAGES.length - INITIAL_GALLERY_COUNT} More)`}
              </span>
              {showAll ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
          </div>
        )}
      </div>

      {/* Interactive Lightbox Modal */}
      <GalleryModal
        images={visibleImages}
        currentIndex={selectedIndex}
        onClose={handleClose}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </section>
  );
}
