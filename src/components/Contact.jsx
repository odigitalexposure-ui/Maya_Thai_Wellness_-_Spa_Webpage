import { motion, useReducedMotion } from 'framer-motion';
import { MapPin, Phone, Mail, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../data/services';
import EnquiryForm from './EnquiryForm';
import GoogleMap from './GoogleMap';
import MotionTexture from './MotionTexture';

export default function Contact({ selectedService, onSelectService }) {
  const shouldReduceMotion = useReducedMotion();

  const whatsappDirectUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${BUSINESS_INFO.name}, I would like to book an appointment.`
  )}`;

  return (
    <section
      id="contact"
      className="relative bg-[#EFE7D6]/55 text-[#28251F] py-20 sm:py-28 lg:py-32 border-t border-[#C8A96A]/25 overflow-hidden"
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
              Reservations &amp; Concierge
            </span>
            <span className="w-8 h-px bg-[#C8A96A]" />
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl lg:text-[52px] text-[#173B32] font-normal leading-tight">
            Begin Your <span className="italic text-[#8C6D32]">Wellness Journey</span>
          </h2>

          <p className="mt-4 text-sm sm:text-base text-[#28251F]/75 leading-relaxed">
            Have a question or wish to book your spa experience? Get in touch with us.
          </p>
        </motion.div>

        {/* Responsive Two-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column — Contact Information Card */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="lg:col-span-5 rounded-2xl bg-[#173B32] text-[#F7F2E8] p-7 sm:p-9 border border-[#C8A96A]/40 shadow-[0_24px_60px_rgba(16,43,36,0.24)] hover:-translate-y-1 hover:border-[#C8A96A] hover:shadow-[0_28px_65px_rgba(23,59,50,0.34)] transition-all duration-500"
          >
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#C8A96A]">
              Visit Our Spa
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl text-[#F7F2E8] mt-2">
              {BUSINESS_INFO.name}
            </h3>
            <p className="mt-2 text-xs tracking-[0.2em] uppercase text-[#A5B5A0]">
              {BUSINESS_INFO.tagline}
            </p>

            <div className="w-14 h-px bg-[#C8A96A]/60 my-6" />

            <div className="space-y-6">
              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#102B24] border border-[#C8A96A]/40 text-[#E4D4A4] flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-[#C8A96A] font-semibold">
                    Address
                  </p>
                  <p className="mt-1 text-sm text-[#F7F2E8]/90 leading-relaxed">
                    {BUSINESS_INFO.addressLine1}
                    <br />
                    {BUSINESS_INFO.addressLine2}
                  </p>
                </div>
              </div>

              {/* Mobile */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#102B24] border border-[#C8A96A]/40 text-[#E4D4A4] flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-[#C8A96A] font-semibold">
                    Mobile
                  </p>
                  <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm tracking-wide">
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="text-[#F7F2E8] hover:text-[#E4D4A4] transition-colors"
                    >
                      {BUSINESS_INFO.phone}
                    </a>
                    <span className="text-[#C8A96A]/60">/</span>
                    <a
                      href={BUSINESS_INFO.secondaryPhoneHref}
                      className="text-[#F7F2E8] hover:text-[#E4D4A4] transition-colors"
                    >
                      {BUSINESS_INFO.secondaryPhone}
                    </a>
                  </div>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#102B24] border border-[#C8A96A]/40 text-[#E4D4A4] flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs uppercase tracking-[0.18em] text-[#C8A96A] font-semibold">
                    Email
                  </p>
                  <a
                    href={BUSINESS_INFO.emailHref}
                    className="mt-1 inline-block text-sm text-[#F7F2E8] hover:text-[#E4D4A4] transition-colors break-all"
                  >
                    {BUSINESS_INFO.email}
                  </a>
                </div>
              </div>
            </div>

            {/* WhatsApp Contact Button */}
            <div className="mt-8 pt-6 border-t border-[#C8A96A]/25">
              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 py-3.5 px-6 rounded-full bg-[#C8A96A] text-[#173B32] text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] hover:bg-[#E4D4A4] transition-all duration-300 shadow-[0_8px_24px_rgba(200,169,106,0.28)]"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column — Enquiry Form */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.1, ease: 'easeOut' }}
            className="lg:col-span-7"
          >
            <EnquiryForm
              selectedService={selectedService}
              onSelectService={onSelectService}
            />
          </motion.div>
        </div>

        {/* Google Map Section */}
        <GoogleMap />
      </div>
    </section>
  );
}
