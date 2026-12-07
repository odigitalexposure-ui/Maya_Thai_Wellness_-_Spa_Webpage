import { useEffect, useState } from 'react';
import { Menu, X, Phone, ChevronDown, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import LotusLogo from './LotusLogo';
import { BUSINESS_INFO } from '../data/services';

const NAV_LINKS = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Services', href: '#services', id: 'services' },
  { label: 'Gallery', href: '#gallery', id: 'gallery' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.id);
    const observers = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id);
          }
        },
        { rootMargin: '-40% 0px -45% 0px', threshold: 0.01 }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (e, href, id) => {
    e.preventDefault();
    setMobileOpen(false);
    if (id) setActiveSection(id);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          mobileOpen
            ? 'px-0 pt-0'
            : scrolled
              ? 'px-3 sm:px-6 lg:px-10 pt-3 sm:pt-4 pb-2 bg-gradient-to-b from-[#102B24]/80 via-[#102B24]/45 to-transparent backdrop-blur-md'
              : 'px-3 sm:px-6 lg:px-10 pt-3 sm:pt-4 pb-2 bg-gradient-to-b from-[#102B24]/55 via-[#102B24]/20 to-transparent backdrop-blur-[6px]'
        }`}
      >
        <div
          className={`max-w-7xl mx-auto transition-all duration-500 flex items-center justify-between ${
            mobileOpen
              ? 'bg-[#173B32] border-b border-[#C8A96A]/25 px-5 sm:px-8 py-4 rounded-none'
              : scrolled
                ? 'bg-[#102B24]/88 backdrop-blur-xl border border-[#C8A96A]/40 shadow-[0_14px_40px_rgba(0,0,0,0.38)] rounded-full px-4 sm:px-6 py-2.5'
                : 'bg-[#102B24]/55 backdrop-blur-md border border-[#C8A96A]/25 shadow-[0_10px_30px_rgba(0,0,0,0.22)] rounded-full px-4 sm:px-6 py-2.5'
          }`}
        >
          {/* Brand Identity */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home', 'home')}
            className="flex items-center gap-3 group focus:outline-none pr-2"
            aria-label="MAYA THAI WELLNESS & SPA Home"
          >
            <div className="relative flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#173B32]/80 border border-[#C8A96A]/40 group-hover:border-[#E4D4A4] transition-colors duration-300">
              <LotusLogo
                className="w-6 h-6 sm:w-7 sm:h-7 transition-transform duration-500 group-hover:scale-110"
                color="#E4D4A4"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-base sm:text-lg tracking-[0.18em] text-[#F7F2E8] font-semibold leading-none">
                MAYA
              </span>
              <span className="text-[9px] sm:text-[10px] tracking-[0.26em] uppercase text-[#C8A96A] mt-1 leading-none">
                Thai Wellness &amp; Spa
              </span>
            </div>
          </a>

          {/* Center Architectural Navigation Pill */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-1 bg-[#173B32]/70 border border-[#C8A96A]/25 rounded-full p-1.5 shadow-inner"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href, link.id)}
                  className={`relative px-4 py-1.5 rounded-full text-[11px] uppercase tracking-[0.2em] transition-all duration-300 ${
                    isActive
                      ? 'bg-[#C8A96A] text-[#173B32] font-semibold shadow-[0_2px_12px_rgba(200,169,106,0.35)]'
                      : 'text-[#F7F2E8]/85 hover:text-[#E4D4A4] hover:bg-[#102B24]/50'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Desktop CTA with Hover Call Dropdown */}
          <div className="hidden lg:flex items-center gap-2.5">
            <div className="relative group">
              <button
                type="button"
                aria-label="Call MAYA Thai Wellness & Spa"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#C8A96A]/50 bg-[#173B32]/60 text-[#E4D4A4] text-[11px] font-medium uppercase tracking-[0.18em] hover:bg-[#C8A96A]/20 hover:border-[#E4D4A4] hover:text-[#F7F2E8] transition-all duration-300 cursor-pointer"
              >
                <Phone className="w-3.5 h-3.5 text-[#C8A96A]" />
                <span>Call</span>
                <ChevronDown className="w-3.5 h-3.5 text-[#C8A96A] transition-transform duration-300 group-hover:rotate-180" />
              </button>

              {/* Hover / Focus Popover with Both Numbers */}
              <div className="invisible opacity-0 translate-y-2 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:visible group-focus-within:opacity-100 group-focus-within:translate-y-0 transition-all duration-250 absolute right-0 top-full pt-3 z-50">
                <div className="w-52 rounded-2xl bg-[#102B24]/95 backdrop-blur-xl border border-[#C8A96A]/45 shadow-[0_18px_45px_rgba(0,0,0,0.5)] p-2 space-y-1">
                  <p className="px-3 pt-1 pb-1.5 text-[10px] uppercase tracking-[0.22em] text-[#C8A96A] border-b border-[#C8A96A]/20">
                    Call Concierge
                  </p>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs tracking-[0.12em] text-[#F7F2E8] hover:bg-[#173B32] hover:text-[#E4D4A4] transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#C8A96A] shrink-0" />
                    <span>{BUSINESS_INFO.phone}</span>
                  </a>
                  <a
                    href={BUSINESS_INFO.secondaryPhoneHref}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs tracking-[0.12em] text-[#F7F2E8] hover:bg-[#173B32] hover:text-[#E4D4A4] transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#C8A96A] shrink-0" />
                    <span>{BUSINESS_INFO.secondaryPhone}</span>
                  </a>
                </div>
              </div>
            </div>

            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact', 'contact')}
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-gradient-to-r from-[#C8A96A] to-[#E4D4A4] text-[#173B32] text-[11px] font-semibold uppercase tracking-[0.18em] hover:brightness-105 hover:-translate-y-0.5 transition-all duration-300 shadow-[0_4px_18px_rgba(200,169,106,0.35)]"
            >
              <span>Book Now</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile & Tablet Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-full border border-[#C8A96A]/35 bg-[#173B32]/60 text-[#E4D4A4] hover:text-[#F7F2E8] hover:border-[#C8A96A] transition-colors focus:outline-none focus:ring-2 focus:ring-[#C8A96A]"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile & Tablet Fullscreen Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="lg:hidden fixed inset-0 z-30 bg-[#173B32] pt-24 pb-8 px-6 sm:px-10 flex flex-col justify-between overflow-y-auto"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-5 mt-2">
              {NAV_LINKS.map((link, idx) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href, link.id)}
                  className="font-serif text-3xl text-[#F7F2E8] hover:text-[#C8A96A] transition-colors flex items-baseline gap-4 border-b border-[#C8A96A]/15 pb-4"
                >
                  <span className="text-xs font-sans tracking-[0.2em] text-[#C8A96A]">
                    0{idx + 1}
                  </span>
                  <span>{link.label}</span>
                </a>
              ))}
            </nav>

            <div className="pt-8 space-y-3.5 max-w-md w-full mx-auto lg:mx-0">
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, '#contact', 'contact')}
                className="block w-full text-center py-3.5 rounded-full bg-[#C8A96A] text-[#173B32] text-xs font-semibold uppercase tracking-[0.2em]"
              >
                Book Your Experience
              </a>
              <div className="flex items-center justify-center gap-2 py-3 px-4 rounded-full border border-[#C8A96A]/50 text-[#E4D4A4] text-xs tracking-[0.14em]">
                <Phone className="w-4 h-4 shrink-0" />
                <a href={BUSINESS_INFO.phoneHref} className="hover:text-[#F7F2E8]">
                  {BUSINESS_INFO.phone}
                </a>
                <span className="text-[#C8A96A]/60">/</span>
                <a href={BUSINESS_INFO.secondaryPhoneHref} className="hover:text-[#F7F2E8]">
                  {BUSINESS_INFO.secondaryPhone}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
