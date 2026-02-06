/* ─── JeevanRP Herbal Veda – Site Content ─── */

export interface Review {
  id: string;
  name: string;
  age: number;
  location: string;
  image: string;
  product: string;
  rating: number;
  review: string;
  improvements: {
    energy: number;
    stamina: number;
    strength: number;
  };
  duration: string;
  overallImprovement: number;
}

export const reviews: Review[] = [
  {
    id: "1",
    name: "R. Kumar",
    age: 35,
    location: "Delhi",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    product: "Vitality Plus Capsules",
    rating: 5,
    review: "After 3 weeks of consistent use, I noticed a significant improvement in my energy levels. The natural ingredients really work.",
    improvements: { energy: 78, stamina: 82, strength: 75 },
    duration: "8 weeks",
    overallImprovement: 78,
  },
  {
    id: "2",
    name: "A. Sharma",
    age: 42,
    location: "Mumbai",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
    product: "Power Plus Oil",
    rating: 5,
    review: "I was skeptical at first, but the results speak for themselves. My wife noticed the difference too!",
    improvements: { energy: 85, stamina: 88, strength: 80 },
    duration: "12 weeks",
    overallImprovement: 84,
  },
  {
    id: "3",
    name: "V. Patel",
    age: 38,
    location: "Gujarat",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    product: "Stamina Booster",
    rating: 5,
    review: "Best Ayurvedic product I've tried. Completely natural and the results are amazing.",
    improvements: { energy: 72, stamina: 76, strength: 70 },
    duration: "6 weeks",
    overallImprovement: 73,
  },
  {
    id: "4",
    name: "S. Gupta",
    age: 45,
    location: "Bangalore",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&h=150&fit=crop&crop=face",
    product: "Vitality Plus Capsules",
    rating: 4,
    review: "Good product with visible results. I've been using it for 2 months and feel much more energetic.",
    improvements: { energy: 68, stamina: 72, strength: 65 },
    duration: "8 weeks",
    overallImprovement: 68,
  },
];

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  title: string;
  quote: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Dr. Arvind Mehta",
    location: "Ayurvedic Practitioner, Jaipur",
    title: "Clinically Effective Formulations",
    quote: "I've been recommending JeevanRP products to my patients for the past year. The formulations are well-balanced and follow authentic Ayurvedic principles.",
  },
  {
    id: "2",
    name: "Rohit Kapoor",
    location: "Delhi",
    title: "Transformed My Daily Life",
    quote: "Within just a month of using the Vitality Plus capsules, I noticed significant changes. My energy levels are consistently higher.",
  },
  {
    id: "3",
    name: "Pradeep Nair",
    location: "Kerala",
    title: "Authentic Ayurvedic Quality",
    quote: "As someone from Kerala, I know authentic Ayurveda. JeevanRP products deliver genuine herbal benefits without any synthetic additives.",
  },
  {
    id: "4",
    name: "Pooja M",
    location: "Noida",
    title: "Finally Something Gentle For My Hair",
    quote:
      "My hair fall has reduced a lot after regular use. No harsh smell, no side effects. Even my scalp feels healthier and less itchy now.",
  },
  {
    id: "5",
    name: "Rahul S",
    location: "Delhi",
    title: "Didn't Expect This Quality",
    quote:
      "I was honestly skeptical at first, but the results surprised me. Energy levels are better and the quality feels premium.",
  },
  {
    id: "6",
    name: "Amit K.",
    location: "Jaipur",
    title: "Feels Genuine, Not Overhyped",
    quote:
      "Good packaging, quick delivery and responsive support. The product feels authentic and not over-marketed like many others.",
  },
  {
    id: "7",
    name: "Suresh V.",
    location: "Bengaluru",
    title: "Overall A Positive Experience",
    quote:
      "Using it for a few weeks now. Overall experience has been positive. Feels trustworthy compared to many online brands.",
  },
];

export interface Ingredient {
  name: string;
  description: string;
  image: string;
}

export const ingredients: Ingredient[] = [
  {
    name: "Ashwagandha",
    description: "Known as the king of Ayurvedic herbs, it helps reduce stress and boost energy levels.",
    image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=200&h=200&fit=crop",
  },
  {
    name: "Shilajit",
    description: "A powerful mineral compound that enhances stamina and overall vitality.",
    image: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=200&h=200&fit=crop",
  },
  {
    name: "Safed Musli",
    description: "A rare Ayurvedic herb known for improving strength and physical performance.",
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=200&h=200&fit=crop",
  },
  {
    name: "Kaunch Beej",
    description: "Traditional herb that supports hormonal balance and reproductive health.",
    image: "https://images.unsplash.com/photo-1515023115894-bacbf7f8d695?w=200&h=200&fit=crop",
  },
  {
    name: "Gokshura",
    description: "Ayurvedic herb that promotes vitality and supports urinary tract health.",
    image: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?w=200&h=200&fit=crop",
  },
  {
    name: "Shatavari",
    description: "The queen of herbs, known for its rejuvenating and adaptogenic properties.",
    image: "https://images.unsplash.com/photo-1518495973542-4542c06a5843?w=200&h=200&fit=crop",
  },
];

export interface FAQ {
  question: string;
  answer: string;
}

export const faqs: FAQ[] = [
  {
    question: "Are JeevanRP products safe to use?",
    answer:
      "Yes, all JeevanRP products are made from 100% natural Ayurvedic ingredients and are AYUSH certified. They have no known side effects when taken as directed. However, if you have any pre-existing medical conditions, we recommend consulting with your healthcare provider before starting any supplement.",
  },
  {
    question: "What is your return policy?",
    answer:
      "We offer a 30-day return policy on all products. Items must be unused and in their original packaging.",
  },
  {
    question: "How long does shipping take?",
    answer:
      "Standard shipping typically takes 5-7 business days. Express shipping options are available at checkout.",
  },
  {
    question: "Do you ship internationally?",
    answer:
      "Yes, we ship to most countries worldwide. Shipping costs and delivery times vary by location.",
  },
  {
    question: "Can I take multiple products together?",
    answer:
      "Yes, our products are designed to complement each other. For best results, you can combine the capsules for internal use with the oil for external application.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept all major credit cards, PayPal, and other secure payment methods at checkout.",
  },
];

export const stats = {
  herbs: "22+",
  customers: "8,400+",
  rating: "4.8",
  experience: "5+",
};

export const certifications = [
  { name: "AYUSH Certified", description: "Government approved" },
  { name: "WHO-GMP", description: "Global quality standards" },
  { name: "FSSAI Licensed", description: "Food safety certified" },
  { name: "ISO 9001:2015", description: "Quality management" },
];

/* ─── Additional data sourced from Aaushadhi Ayurveda ─── */

export interface Herb {
  name: string;
  description: string;
  image: string;
}

export const herbs: Herb[] = [
  {
    name: "Shilajit",
    description:
      "Enhances natural energy and endurance while providing essential minerals that support strength and recovery.",
    image:
      "https://cdn.shopify.com/s/files/1/0786/7337/9587/files/shiljit_1.webp?v=1765976491",
  },
  {
    name: "Brahmi",
    description:
      "Helps improve focus, memory, and mental clarity while supporting calmness and cognitive wellness.",
    image:
      "https://cdn.shopify.com/s/files/1/0786/7337/9587/files/brahmi_1.webp?v=1765977147",
  },
  {
    name: "Triphala",
    description:
      "A powerful Ayurvedic blend that supports digestion, detoxification, and long-term gut balance.",
    image:
      "https://cdn.shopify.com/s/files/1/0786/7337/9587/files/Triphala_1.webp?v=1765978092",
  },
  {
    name: "Ashwagandha",
    description:
      "Supports strength, stamina, and stress balance while helping improve energy levels and vitality.",
    image:
      "https://cdn.shopify.com/s/files/1/0786/7337/9587/files/Ashwagandha_1.webp?v=1765978227",
  },
  {
    name: "Kesar",
    description:
      "Supports natural vitality, improves mood, and helps enhance overall strength and stamina through its rich antioxidant properties.",
    image:
      "https://cdn.shopify.com/s/files/1/0786/7337/9587/files/kesar_F.webp?v=1766414643",
  },
  {
    name: "Dalchini",
    description:
      "Helps regulate metabolism, supports healthy blood sugar levels, and improves digestion and nutrient absorption.",
    image:
      "https://cdn.shopify.com/s/files/1/0786/7337/9587/files/dalchini_F.webp?v=1766414644",
  },
  {
    name: "Kaunch Beej",
    description:
      "Traditionally used to support male vitality, hormone balance, and physical performance while boosting natural energy.",
    image:
      "https://cdn.shopify.com/s/files/1/0786/7337/9587/files/kaunch_beej_F.webp?v=1766414644",
  },
  {
    name: "Safed Musli",
    description:
      "Known for enhancing endurance, muscle strength, and reproductive wellness, supporting overall vitality and stamina.",
    image:
      "https://cdn.shopify.com/s/files/1/0786/7337/9587/files/safed_musli_F.webp?v=1766414644",
  },
];

export const certificationBadges = [
  { name: "No Harmful Chemicals", image: "https://cdn.shopify.com/s/files/1/0786/7337/9587/files/ICON_5.webp?v=1766420136" },
  { name: "Trusted by Thousands", image: "https://cdn.shopify.com/s/files/1/0786/7337/9587/files/ICON_6.webp?v=1766420134" },
  { name: "Lab Tested", image: "https://cdn.shopify.com/s/files/1/0786/7337/9587/files/ICON_8.webp?v=1766420136" },
  { name: "Zero Side Effects", image: "https://cdn.shopify.com/s/files/1/0786/7337/9587/files/ICON_7.webp?v=1766420135" },
];

export const marqueeItems = [
  "Rooted In Ayurveda",
  "Ayurveda That Works",
  "No Chemicals",
  "No Compromise",
  "100% Natural",
  "Pure",
  "Plant-Based",
];

export const topBannerItems = [
  "Ayurvedic solutions for Diabetes, Hair Fall, Piles & Skin Problems",
  "Exclusive Discounts",
  "All India Delivery",
];

export const promoInfo = {
  code: "NEW10",
  text: "10% OFF On All Ayurveda Products, Don't Miss This!",
};
