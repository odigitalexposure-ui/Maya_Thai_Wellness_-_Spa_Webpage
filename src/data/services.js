import bodyScrubImg from "../assets/Golden Spa Exfoliation with Plumeria.png";
import fullBodyPolishingImg from "../assets/Luxurious Floral Spa Glow.png";
import coupleSpaImg from "../assets/Romantic Candlelit Spa Retreat.png";
import creamMassageImg from "../assets/Tranquil Plumeria Spa Massage.png";
import fourHandsImg from "../assets/Golden Four-Hands Spa Massage.png";
import thaiDryImg from "../assets/thai-dry-massage.jpg";
import cocowineImg from "../assets/cocowine-massage.jpg";
import deepTissueImg from "../assets/deep-tissue-massage.jpg";
import balineseImg from "../assets/balinese-massage.jpg";
import aromaImg from "../assets/aroma-massage.jpg";
import swedishImg from "../assets/swedish-massage.jpg";
import coconutOilImg from "../assets/Coconut Oil Spa Massage Bliss.png";
import heroSanctuaryImg from "../assets/hero-sanctuary.jpg";
import heroCourtyardImg from "../assets/hero-courtyard.jpg";
import heroSuiteImg from "../assets/hero-suite.jpg";
import heroLoungeImg from "../assets/hero-lounge.jpg";
import aboutSanctuaryImg from "../assets/about-sanctuary.jpg";

export const HERO_SLIDES = [
  {
    id: "sanctuary",
    src: heroSanctuaryImg,
    alt: "MAYA Thai Wellness & Spa candlelit water retreat in Kolkata",
    label: "Candlelit Water Retreat",
  },
  {
    id: "courtyard",
    src: heroCourtyardImg,
    alt: "Open-air Thai spa courtyard pavilion with brass lanterns and lotus reflecting pool",
    label: "Twilight Lotus Courtyard",
  },
  {
    id: "suite",
    src: heroSuiteImg,
    alt: "Luxury Thai wellness treatment suite with plush ivory beds and sheer silk drapery",
    label: "Private Wellness Suite",
  },
  {
    id: "lounge",
    src: heroLoungeImg,
    alt: "Peaceful Thai herbal tea and relaxation lounge overlooking candlelit garden",
    label: "Serenity Tea Lounge",
  },
];

export const BUSINESS_INFO = {
  name: "MAYA THAI WELLNESS & SPA",
  tagline: "An Experience Within",
  addressLine1: "233/3 AJC Bose Road, 2nd Floor,",
  addressLine2: "Kolkata, West Bengal – 700020, India",
  shortAddress: "233/3 AJC Bose Road, 2nd Floor, Kolkata – 700020",
  phone: "7980200096",
  phoneHref: "tel:+917980200096",
  secondaryPhone: "8240026146",
  secondaryPhoneHref: "tel:+918240026146",
  whatsappNumber: "917980200096",
  email: "bapikhamaru7@gmail.com",
  emailHref: "mailto:bapikhamaru7@gmail.com",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3968.1055494830603!2d88.35020297529962!3d22.541216979514353!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjLCsDMyJzI4LjQiTiA4OMKwMjEnMTAuMCJF!5e1!3m2!1sen!2sin!4v1796631788515!5m2!1sen!2sin",
};

export const SERVICES = [
  {
    id: "body-scrub",
    name: "Body Scrub",
    description:
      "A refreshing exfoliation treatment to remove dead skin cells, improve skin texture and reveal a softer, brighter and healthier glow.",
    image: bodyScrubImg,
    alt: "Body Scrub exfoliation treatment with plumeria flower at MAYA Thai Wellness & Spa",
    icon: "Sparkles",
    tag: "Exfoliation Ritual",
    options: [
      { duration: "60 minutes", price: "₹ 2,500" },
      { duration: "90 minutes", price: "₹ 3,000" },
    ],
  },
  {
    id: "full-body-polishing",
    name: "Full Body Polishing",
    description:
      "A complete skin renewal treatment combining exfoliation and nourishing care to leave your skin smooth, radiant and rejuvenated.",
    image: fullBodyPolishingImg,
    alt: "Full Body Polishing luxury floral skin renewal treatment at MAYA Thai Wellness & Spa",
    icon: "Sun",
    tag: "Skin Renewal",
    options: [{ duration: "60 minutes", price: "₹ 5,000" }],
  },
  {
    id: "couple-spa",
    name: "Couple Spa",
    description:
      "Share a blissful spa experience with your special someone in a serene and private setting. The perfect way to relax, reconnect and rejuvenate together.",
    image: coupleSpaImg,
    alt: "Private candlelit Couple Spa suite at MAYA Thai Wellness & Spa in Kolkata",
    icon: "Heart",
    tag: "Private Suite",
    options: [
      { duration: "60 minutes", price: "₹ 4,000" },
      { duration: "90 minutes", price: "₹ 5,000" },
    ],
  },
  {
    id: "cream-massage",
    name: "Cream Massage",
    description:
      "A rich and creamy massage that deeply moisturises the skin while easing muscle tension and promoting relaxation.",
    image: creamMassageImg,
    alt: "Rich moisturizing Cream Massage therapy with plumeria flower in a tranquil spa suite",
    icon: "Droplets",
    tag: "Nourishing Touch",
    options: [
      { duration: "60 minutes", price: "₹ 3,000" },
      { duration: "90 minutes", price: "₹ 3,800" },
    ],
  },
  {
    id: "four-hands-massage",
    name: "Four Hands Massage",
    description:
      "A deeply relaxing experience with two therapists working in harmony to release tension, balance energy and provide unparalleled relaxation.",
    image: fourHandsImg,
    alt: "Synchronized Four Hands Massage performed by two therapists in golden ambient light",
    icon: "Feather",
    tag: "Synchronized Harmony",
    options: [
      { duration: "60 minutes", price: "₹ 3,500" },
      { duration: "90 minutes", price: "₹ 4,200" },
    ],
  },
  {
    id: "thai-dry-massage",
    name: "Thai Dry Massage",
    description:
      "An ancient Thai technique using rhythmic pressure and stretching without oil to improve flexibility, release tension and boost energy.",
    image: thaiDryImg,
    alt: "Traditional Thai Dry Massage stretching and acupressure on a serene floor mat",
    icon: "Wind",
    tag: "Traditional Thai",
    options: [
      { duration: "60 minutes", price: "₹ 2,200" },
      { duration: "90 minutes", price: "₹ 2,800" },
    ],
  },
  {
    id: "cocowine-massage",
    name: "Cocowine Massage",
    description:
      "A luxurious massage using a nourishing blend of coconut and wine extracts to hydrate the skin, improve circulation and leave you feeling deeply relaxed.",
    image: cocowineImg,
    alt: "Cocowine Massage with golden coconut oil and red wine grape extracts in candlelit spa",
    icon: "Leaf",
    tag: "Botanical Elixir",
    options: [
      { duration: "60 minutes", price: "₹ 2,500" },
      { duration: "90 minutes", price: "₹ 3,199" },
    ],
  },
  {
    id: "deep-tissue-massage",
    name: "Deep Tissue Massage",
    description:
      "A more intensive massage targeting deeper layers of muscle to relieve chronic tension, stiffness and fatigue.",
    image: deepTissueImg,
    alt: "Focused Deep Tissue Massage therapy relieving chronic muscle tension",
    icon: "Shield",
    tag: "Restorative Relief",
    options: [
      { duration: "60 minutes", price: "₹ 3,000" },
      { duration: "90 minutes", price: "₹ 3,800" },
    ],
  },
  {
    id: "balinese-massage",
    name: "Balinese Massage",
    description:
      "A traditional Indonesian technique combining gentle stretches, acupressure and aromatherapy to restore balance and energy.",
    image: balineseImg,
    alt: "Traditional Balinese Massage with frangipani flower and aromatherapy in candlelit suite",
    icon: "Flower2",
    tag: "Indonesian Ritual",
    options: [
      { duration: "60 minutes", price: "₹ 2,600" },
      { duration: "90 minutes", price: "₹ 3,200" },
    ],
  },
  {
    id: "aroma-massage",
    name: "Aroma Massage",
    description:
      "A soothing full body massage using aromatic essential oils to relax the mind, ease muscle tension and improve overall wellbeing.",
    image: aromaImg,
    alt: "Aroma Massage using soothing essential oils in a warm candlelit spa room",
    icon: "Flame",
    tag: "Essential Oils",
    options: [
      { duration: "60 minutes", price: "₹ 2,500" },
      { duration: "90 minutes", price: "₹ 3,200" },
    ],
  },
  {
    id: "swedish-massage",
    name: "Swedish Massage",
    description:
      "A gentle yet effective massage using long flowing strokes to improve circulation, relieve stress and promote overall relaxation.",
    image: swedishImg,
    alt: "Swedish Massage with long flowing strokes and warm spa stones",
    icon: "Waves",
    tag: "Classic Relaxation",
    options: [
      { duration: "60 minutes", price: "₹ 3,000" },
      { duration: "90 minutes", price: "₹ 3,500" },
    ],
  },
];

export const GALLERY_IMAGES = [
  {
    id: "couple-suite",
    src: coupleSpaImg,
    title: "Private Couple Suite",
    category: "Couple Spa",
    alt: "Romantic candlelit private suite prepared for Couple Spa experience",
  },
  {
    id: "four-hands",
    src: fourHandsImg,
    title: "Synchronized Four Hands Ritual",
    category: "Therapy",
    alt: "Two therapists performing a harmonious Four Hands Massage",
  },
  {
    id: "floral-glow",
    src: fullBodyPolishingImg,
    title: "Luminous Floral Renewal",
    category: "Polishing",
    alt: "Luxury floral body polishing treatment for radiant skin",
  },
  {
    id: "thai-dry",
    src: thaiDryImg,
    title: "Traditional Thai Stretching",
    category: "Thai Therapy",
    alt: "Traditional Thai Dry Massage on a tranquil ivory linen floor mat",
  },
  {
    id: "coconut-bliss",
    src: coconutOilImg,
    title: "Warm Botanical Essence",
    category: "Oil Ritual",
    alt: "Nourishing oil massage in a serene spa suite",
  },
  {
    id: "plumeria-scrub",
    src: bodyScrubImg,
    title: "Golden Plumeria Exfoliation",
    category: "Body Scrub",
    alt: "Botanical body scrub ritual garnished with fresh plumeria flowers",
  },
  {
    id: "balinese-ritual",
    src: balineseImg,
    title: "Balinese Aromatherapy",
    category: "Balinese Massage",
    alt: "Traditional Balinese Massage with frangipani flower and aromatherapy",
  },
  {
    id: "aroma-calm",
    src: aromaImg,
    title: "Essential Oil Serenity",
    category: "Aroma Massage",
    alt: "Soothing Aroma Massage in warm candlelight",
  },
];

export { heroSanctuaryImg, aboutSanctuaryImg };
