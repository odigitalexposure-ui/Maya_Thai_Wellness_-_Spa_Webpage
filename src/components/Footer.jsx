import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import LotusLogo from "./LotusLogo";
import { BUSINESS_INFO } from "../data/services";
import MotionTexture from "./MotionTexture";

const FOOTER_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const whatsappUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${BUSINESS_INFO.name}, I would like to connect with your spa.`,
  )}`;

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <footer className="relative overflow-hidden bg-[#173B32] text-[#F7F2E8] border-t border-[#C8A96A]/35">
      <MotionTexture variant="dark" />
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
          {/* Left Side: Brand */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3.5">
              <LotusLogo className="w-11 h-11" color="#C8A96A" />
              <div>
                <p className="font-serif text-xl sm:text-2xl tracking-[0.14em] text-[#F7F2E8] font-semibold">
                  {BUSINESS_INFO.name}
                </p>
                <p className="text-xs uppercase tracking-[0.26em] text-[#C8A96A] mt-0.5">
                  {BUSINESS_INFO.tagline}
                </p>
              </div>
            </div>
            <p className="text-sm text-[#F7F2E8]/75 leading-relaxed max-w-sm">
              A serene Thai-inspired wellness destination in Kolkata dedicated
              to restoring balance, tranquility, and mindful rejuvenation.
            </p>
          </div>

          {/* Middle: Navigation Links */}
          <div className="md:col-span-3">
            <h3 className="text-xs uppercase tracking-[0.26em] text-[#C8A96A] font-semibold mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="text-sm text-[#F7F2E8]/85 hover:text-[#E4D4A4] transition-colors inline-flex items-center gap-2 group"
                  >
                    <span className="w-0 h-px bg-[#C8A96A] transition-all duration-300 group-hover:w-3" />
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Side: Contact Information */}
          <div className="md:col-span-4">
            <h3 className="text-xs uppercase tracking-[0.26em] text-[#C8A96A] font-semibold mb-4">
              Contact
            </h3>
            <ul className="space-y-3 text-sm text-[#F7F2E8]/85">
              <li className="flex items-center gap-3 flex-wrap">
                <Phone className="w-4 h-4 text-[#C8A96A] shrink-0" />
                <span>Phone:</span>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="hover:text-[#E4D4A4] transition-colors"
                >
                  {BUSINESS_INFO.phone}
                </a>
                <span className="text-[#C8A96A]/60">/</span>
                <a
                  href={BUSINESS_INFO.secondaryPhoneHref}
                  className="hover:text-[#E4D4A4] transition-colors"
                >
                  {BUSINESS_INFO.secondaryPhone}
                </a>
              </li>
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 hover:text-[#E4D4A4] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#C8A96A] shrink-0" />
                  <span>WhatsApp: {BUSINESS_INFO.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_INFO.emailHref}
                  className="inline-flex items-center gap-3 hover:text-[#E4D4A4] transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-[#C8A96A] shrink-0" />
                  <span>{BUSINESS_INFO.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#C8A96A] shrink-0 mt-0.5" />
                <span>{BUSINESS_INFO.shortAddress}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Premium Footer Banner (No copyright text, symbol, or year) */}
      <div className="relative z-10 bg-[#102B24]/90 border-t border-[#C8A96A]/20 py-4 px-5">
        <div className="max-w-7xl mx-auto text-center text-xs sm:text-sm text-[#F7F2E8]/80">
          <span>Designed & Developed By</span>
          <a
            href="https://www.teamdeoskolkata.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold hover:text-red-700 transition-colors duration-300 ml-1"
          >
            Digital Exposure Online Services
          </a>
        </div>
      </div>
    </footer>
  );
}
