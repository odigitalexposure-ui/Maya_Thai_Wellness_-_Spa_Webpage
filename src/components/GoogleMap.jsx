import { BUSINESS_INFO } from '../data/services';

export default function GoogleMap() {
  return (
    <div className="mt-14 sm:mt-16">
      <div className="rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(23,59,50,0.12)] border border-[#C8A96A]/35 bg-[#EFE7D6]">
        <iframe
          src={BUSINESS_INFO.mapEmbedUrl}
          title="MAYA THAI WELLNESS & SPA Location Map — 233/3 AJC Bose Road, Kolkata"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="w-full h-[300px] sm:h-[380px] lg:h-[440px] border-0 block"
        />
      </div>
    </div>
  );
}
