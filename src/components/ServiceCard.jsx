import { motion, useReducedMotion } from 'framer-motion';
import {
  Sparkles,
  Sun,
  Heart,
  Droplets,
  Feather,
  Wind,
  Leaf,
  Shield,
  Flower2,
  Flame,
  Waves,
  ArrowUpRight,
} from 'lucide-react';

const ICON_MAP = {
  Sparkles,
  Sun,
  Heart,
  Droplets,
  Feather,
  Wind,
  Leaf,
  Shield,
  Flower2,
  Flame,
  Waves,
};

export default function ServiceCard({ service, index, onBookService }) {
  const shouldReduceMotion = useReducedMotion();
  const Icon = ICON_MAP[service.icon] || Sparkles;

  const isReversed = index % 2 === 1;

  return (
    <motion.article
      initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay: (index % 4) * 0.07, ease: 'easeOut' }}
      className={`group relative flex flex-col ${
        isReversed ? 'md:flex-row-reverse' : 'md:flex-row'
      } w-full rounded-2xl bg-[#F7F2E8] text-[#28251F] border border-[#C8A96A]/35 overflow-hidden shadow-[0_14px_40px_rgba(10,28,23,0.22)] hover:border-[#E4D4A4] hover:-translate-y-1.5 hover:shadow-[0_24px_55px_rgba(200,169,106,0.28)] transition-all duration-500`}
    >
      {/* Subtle Gold Sheen Sweep on Hover */}
      <div className="pointer-events-none absolute inset-0 z-10 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-[#C8A96A]/15 to-transparent" />

      {/* Landscape Service Image */}
      <div className="relative w-full md:w-[44%] lg:w-[42%] aspect-[16/10] md:aspect-[16/11] shrink-0 overflow-hidden bg-[#102B24]">
        <img
          src={service.image}
          alt={service.alt}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#173B32]/45 via-transparent to-transparent opacity-70 group-hover:opacity-45 transition-opacity duration-500" />

        {/* Category Tag */}
        <span className="absolute top-4 left-4 px-3.5 py-1 rounded-full bg-[#173B32]/85 backdrop-blur-sm border border-[#C8A96A]/45 text-[10px] uppercase tracking-[0.22em] text-[#E4D4A4]">
          {service.tag}
        </span>
      </div>

      {/* Landscape Card Body */}
      <div className="flex flex-col justify-between flex-1 p-6 sm:p-8 lg:p-10">
        <div>
          <div className="flex items-center justify-between gap-4">
            <h3 className="font-serif text-2xl sm:text-3xl text-[#173B32] font-semibold tracking-tight group-hover:text-[#8C6D32] transition-colors duration-300">
              {service.name}
            </h3>

            {/* Unclipped Icon Accent */}
            <div className="w-11 h-11 rounded-full bg-[#173B32] border-2 border-[#C8A96A] text-[#E4D4A4] flex items-center justify-center shrink-0 shadow-md transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 group-hover:bg-[#C8A96A] group-hover:text-[#173B32]">
              <Icon className="w-4 h-4" />
            </div>
          </div>

          <div className="w-12 h-px bg-[#C8A96A]/75 my-4 transition-all duration-300 group-hover:w-20" />

          <p className="text-sm sm:text-base text-[#28251F]/80 leading-relaxed max-w-2xl">
            {service.description}
          </p>
        </div>

        <div className="mt-7 pt-5 border-t border-[#C8A96A]/25 flex items-center justify-between gap-4">
          <span className="text-[11px] uppercase tracking-[0.22em] text-[#8C6D32] font-semibold hidden sm:inline">
            Personalized Spa Ritual
          </span>
          <button
            type="button"
            onClick={() => onBookService(service.name)}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 py-3 px-7 rounded-full bg-[#173B32] text-[#F7F2E8] text-xs font-semibold uppercase tracking-[0.18em] hover:bg-[#C8A96A] hover:text-[#173B32] transition-all duration-300 cursor-pointer"
          >
            <span>Book Now</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}
