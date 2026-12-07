import { useState } from 'react';
import { Send, MessageCircle, CheckCircle2, AlertCircle } from 'lucide-react';
import { BUSINESS_INFO, SERVICES } from '../data/services';

const INITIAL_FORM = {
  fullName: '',
  phone: '',
  email: '',
  service: '',
  message: '',
};

export default function EnquiryForm({ selectedService, onSelectService }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const currentService = selectedService || form.service;

  const validate = () => {
    const nextErrors = {};

    if (!form.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }

    const digits = form.phone.replace(/\D/g, '');
    if (!form.phone.trim()) {
      nextErrors.phone = 'Please enter your phone number.';
    } else if (digits.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }

    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!currentService.trim()) {
      nextErrors.service = 'Please select a spa treatment.';
    }

    if (!form.message.trim()) {
      nextErrors.message = 'Please enter a brief message or preference.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'service') {
      onSelectService?.(value);
    }
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (submittedNotice) {
      setSubmittedNotice(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const whatsappText = [
      `*New Spa Enquiry — ${BUSINESS_INFO.name}*`,
      ``,
      `*Full Name:* ${form.fullName.trim()}`,
      `*Phone Number:* ${form.phone.trim()}`,
      `*Email Address:* ${form.email.trim()}`,
      `*Selected Service:* ${currentService.trim()}`,
      `*Message:* ${form.message.trim()}`,
    ].join('\n');

    const encodedMessage = encodeURIComponent(whatsappText);
    const whatsappUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodedMessage}`;

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

    setForm(INITIAL_FORM);
    onSelectService?.('');
    setErrors({});
    setSubmittedNotice(true);
  };

  const directWhatsappUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${BUSINESS_INFO.name}, I would like to enquire about your spa treatments.`
  )}`;

  const inputBaseClass =
    'w-full rounded-xl bg-[#F7F2E8]/70 border px-4 py-3 text-sm text-[#28251F] placeholder-[#28251F]/45 focus:outline-none focus:ring-2 focus:ring-[#C8A96A] transition-all';

  return (
    <div className="rounded-2xl bg-white/85 backdrop-blur-sm border border-[#C8A96A]/35 p-6 sm:p-8 lg:p-10 shadow-[0_20px_50px_rgba(23,59,50,0.08)] hover:-translate-y-1 hover:border-[#C8A96A] hover:shadow-[0_26px_60px_rgba(23,59,50,0.14)] transition-all duration-500">
      <div className="mb-6">
        <span className="text-[11px] uppercase tracking-[0.26em] text-[#8C6D32] font-semibold">
          Reservation Request
        </span>
        <h3 className="font-serif text-2xl sm:text-3xl text-[#173B32] mt-1">
          Send an Enquiry
        </h3>
      </div>

      {submittedNotice && (
        <div
          role="status"
          className="mb-6 flex items-start gap-3 rounded-xl bg-[#173B32] text-[#F7F2E8] p-4 border border-[#C8A96A]/50"
        >
          <CheckCircle2 className="w-5 h-5 text-[#E4D4A4] shrink-0 mt-0.5" />
          <div className="text-sm leading-relaxed">
            <p className="font-semibold text-[#E4D4A4]">WhatsApp Enquiry Initiated</p>
            <p className="text-[#F7F2E8]/85 mt-0.5">
              Your enquiry details have been prepared in WhatsApp. Please send the message in the
              opened WhatsApp window to confirm with our concierge.
            </p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* Full Name */}
          <div>
            <label
              htmlFor="fullName"
              className="block text-xs uppercase tracking-[0.16em] text-[#173B32] font-semibold mb-2"
            >
              Full Name <span className="text-[#9E2A2B]">*</span>
            </label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              value={form.fullName}
              onChange={handleChange}
              placeholder="Your full name"
              className={`${inputBaseClass} ${
                errors.fullName ? 'border-[#9E2A2B]' : 'border-[#C8A96A]/45'
              }`}
            />
            {errors.fullName && (
              <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9E2A2B]">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{errors.fullName}</span>
              </p>
            )}
          </div>

          {/* Phone Number */}
          <div>
            <label
              htmlFor="phone"
              className="block text-xs uppercase tracking-[0.16em] text-[#173B32] font-semibold mb-2"
            >
              Phone Number <span className="text-[#9E2A2B]">*</span>
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              value={form.phone}
              onChange={handleChange}
              placeholder="e.g. 9876543210"
              className={`${inputBaseClass} ${
                errors.phone ? 'border-[#9E2A2B]' : 'border-[#C8A96A]/45'
              }`}
            />
            {errors.phone && (
              <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9E2A2B]">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{errors.phone}</span>
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* Email Address */}
          <div>
            <label
              htmlFor="email"
              className="block text-xs uppercase tracking-[0.16em] text-[#173B32] font-semibold mb-2"
            >
              Email Address <span className="text-[#9E2A2B]">*</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className={`${inputBaseClass} ${
                errors.email ? 'border-[#9E2A2B]' : 'border-[#C8A96A]/45'
              }`}
            />
            {errors.email && (
              <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9E2A2B]">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{errors.email}</span>
              </p>
            )}
          </div>

          {/* Select Service */}
          <div>
            <label
              htmlFor="service"
              className="block text-xs uppercase tracking-[0.16em] text-[#173B32] font-semibold mb-2"
            >
              Select Service <span className="text-[#9E2A2B]">*</span>
            </label>
            <select
              id="service"
              name="service"
              value={currentService}
              onChange={handleChange}
              className={`${inputBaseClass} ${
                errors.service ? 'border-[#9E2A2B]' : 'border-[#C8A96A]/45'
              }`}
            >
              <option value="">Choose a treatment</option>
              {SERVICES.map((svc) => (
                <option key={svc.id} value={svc.name}>
                  {svc.name}
                </option>
              ))}
            </select>
            {errors.service && (
              <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9E2A2B]">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{errors.service}</span>
              </p>
            )}
          </div>
        </div>

        {/* Message */}
        <div>
          <label
            htmlFor="message"
            className="block text-xs uppercase tracking-[0.16em] text-[#173B32] font-semibold mb-2"
          >
            Message <span className="text-[#9E2A2B]">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            value={form.message}
            onChange={handleChange}
            placeholder="Share any preferences, questions, or special requests..."
            className={`${inputBaseClass} resize-y ${
              errors.message ? 'border-[#9E2A2B]' : 'border-[#C8A96A]/45'
            }`}
          />
          {errors.message && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9E2A2B]">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.message}</span>
            </p>
          )}
        </div>

        {/* Form Actions */}
        <div className="pt-2 flex flex-col sm:flex-row gap-3.5">
          <button
            type="submit"
            className="flex-1 inline-flex items-center justify-center gap-2.5 py-3.5 px-6 rounded-full bg-[#173B32] text-[#F7F2E8] text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] hover:bg-[#C8A96A] hover:text-[#173B32] transition-all duration-300 shadow-[0_8px_24px_rgba(23,59,50,0.2)] cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span>Submit Enquiry</span>
          </button>

          <a
            href={directWhatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full border border-[#173B32]/35 text-[#173B32] text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] hover:bg-[#173B32]/8 transition-all duration-300"
          >
            <MessageCircle className="w-4 h-4 text-[#173B32]" />
            <span>Direct WhatsApp</span>
          </a>
        </div>
      </form>
    </div>
  );
}
