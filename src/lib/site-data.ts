import apex from "@/assets/work-apex.jpg.asset.json";
import chronovault from "@/assets/work-chronovault.jpg.asset.json";
import luxe from "@/assets/work-luxe.jpg.asset.json";
import saffron from "@/assets/work-saffron.jpg.asset.json";
import tradepulse from "@/assets/work-tradepulse.jpg.asset.json";
import vanguard from "@/assets/work-vanguard.jpg.asset.json";

export const BRAND = {
  name: "Frevonza Labs",
  domain: "frevonzalabs.com",
  email: "hello@frevonzalabs.com",
  // International format without "+", as wa.me expects.
  whatsapp: "917587956206",
  phoneDisplay: "+91 75879 56206",
};

export const whatsappLink = (text: string) =>
  `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(text)}`;
export const telLink = `tel:+${BRAND.whatsapp}`;
export const mailLink = (subject: string, body = "") =>
  `mailto:${BRAND.email}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ""}`;

export const NAV = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "Live Work", to: "/work" },
  { label: "Results", to: "/results" },
  { label: "Pricing", to: "/pricing" },
  { label: "Contact", to: "/contact" },
] as const;

export const TRUST_BADGES = [
  "Apple-Grade UI/UX",
  "Full-Stack & Database Ready",
  "Lightning Fast Speed",
  "100% Mobile First",
];

export const SERVICES = [
  {
    icon: "building",
    title: "Custom Business Websites",
    description:
      "A flagship site designed around your brand story, built to earn trust in the first scroll and turn visitors into enquiries.",
    benefits: ["Bespoke design, no templates", "Lead forms & WhatsApp built in", "SEO-ready page structure"],
  },
  {
    icon: "cart",
    title: "Full-Stack E-Commerce Stores",
    description:
      "Complete online stores with an admin panel and payments, so you can list products, take orders and get paid from day one.",
    benefits: ["Admin panel for products & orders", "Razorpay / Stripe checkout", "Fast, mobile-first product pages"],
  },
  {
    icon: "layers",
    title: "SaaS & Custom Web Applications",
    description:
      "Login, database and dashboards engineered for your workflow. From MVP to a platform your customers pay for every month.",
    benefits: ["Secure user login & roles", "Scalable database design", "Custom dashboards & APIs"],
  },
  {
    icon: "target",
    title: "High-Converting Landing Pages",
    description:
      "Single-purpose pages for ads and launches, written and designed around one action: getting the visitor to say yes.",
    benefits: ["Conversion-led copy & layout", "Built for ad campaigns", "A/B-test friendly sections"],
  },
  {
    icon: "user",
    title: "Executive & Creator Portfolios",
    description:
      "A personal site with presence. Showcase your work, press and offers in a way that makes you the obvious choice.",
    benefits: ["Editorial, premium layouts", "Case studies & media kits", "Booking and enquiry flows"],
  },
  {
    icon: "sparkles",
    title: "Futuristic Website Redesigns",
    description:
      "Keep your content, lose the dated look. We rebuild slow, tired websites into fast, modern experiences.",
    benefits: ["Full visual overhaul", "Speed and mobile rebuild", "Content and SEO carried over"],
  },
] as const;

export const WORK_FILTERS = ["All", "E-Commerce", "Finance & SaaS", "Local Business"] as const;
export type WorkFilter = (typeof WORK_FILTERS)[number];

export type WorkItem = {
  id: string;
  name: string;
  category: Exclude<WorkFilter, "All">;
  status: "Live project" | "Concept demo";
  description: string;
  highlights: string[];
  image: string;
  liveUrl?: string;
};

export const WORK: WorkItem[] = [
  {
    id: "chronovault",
    name: "ChronoVault Luxury Watch Store",
    category: "E-Commerce",
    status: "Live project",
    description:
      "A cinematic online boutique for luxury timepieces with rich product pages, a cart and a checkout flow built to feel as premium as the watches.",
    highlights: ["Immersive product showcase", "Cart & checkout flow", "Fully responsive storefront"],
    image: chronovault.url,
    liveUrl: "https://vercel.app",
  },
  {
    id: "tradepulse",
    name: "TradePulse AI Finance Platform",
    category: "Finance & SaaS",
    status: "Concept demo",
    description:
      "A trading dashboard concept with live-style charts, portfolio tracking and AI market signals in a calm, data-dense interface.",
    highlights: ["Real-time style charting", "Portfolio & watchlists", "Login-ready dashboard layout"],
    image: tradepulse.url,
  },
  {
    id: "apex",
    name: "Apex Elite Fitness & Gym",
    category: "Local Business",
    status: "Concept demo",
    description:
      "A high-energy gym website with membership plans, class schedules and a trial-pass flow designed to fill the floor.",
    highlights: ["Membership plan cards", "Class timetable", "Free-trial lead capture"],
    image: apex.url,
  },
  {
    id: "luxe",
    name: "Luxe Aura Salon & Spa",
    category: "Local Business",
    status: "Concept demo",
    description:
      "A serene, gold-accented salon experience with a service menu, stylist profiles and appointment requests in two taps.",
    highlights: ["Service & price menu", "Appointment requests", "Gallery and reviews"],
    image: luxe.url,
  },
  {
    id: "vanguard",
    name: "Vanguard Real Estate Portal",
    category: "Finance & SaaS",
    status: "Concept demo",
    description:
      "A property portal concept with advanced search, listing pages and agent enquiry flows for premium real estate.",
    highlights: ["Search with smart filters", "Rich listing pages", "Agent enquiry pipeline"],
    image: vanguard.url,
  },
  {
    id: "saffron",
    name: "Saffron & Gold Fine Dining",
    category: "Local Business",
    status: "Concept demo",
    description:
      "An atmospheric restaurant site with a tasting-menu showcase, table reservations and a story-led chef's page.",
    highlights: ["Digital menu showcase", "Table reservation requests", "Location & hours"],
    image: saffron.url,
  },
];

export const STATS = [
  { value: 120, prefix: "", suffix: "+", label: "Websites Engineered" },
  { value: 98, prefix: "", suffix: "%", label: "Client Satisfaction" },
  { value: 240, prefix: "+", suffix: "%", label: "Avg Conversion Growth" },
  { value: 99, prefix: "", suffix: "/100", label: "Google PageSpeed Score" },
];

export const BEFORE_AFTER = [
  { metric: "Conversion rate", before: "1.8%", after: "6.1%", beforePct: 30, afterPct: 100 },
  { metric: "Page load time", before: "4.8s", after: "0.9s", beforePct: 100, afterPct: 19 },
  { metric: "Bounce rate", before: "68%", after: "31%", beforePct: 100, afterPct: 46 },
];

export const GROWTH_SERIES = [18, 22, 21, 30, 38, 36, 49, 58, 66, 74, 88, 100];
export const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export const WHY = [
  {
    icon: "palette",
    title: "Electric Blue & Gold UI Polish",
    description: "Every pixel is tuned: spacing, type, motion and glow, so your brand feels expensive at first glance.",
  },
  {
    icon: "zap",
    title: "Sub-Second Load Speed",
    description: "Lean code, optimised images and edge delivery keep pages loading before attention drifts.",
  },
  {
    icon: "search",
    title: "Built-in SEO Architecture",
    description: "Clean structure, metadata and fast pages give search engines every reason to rank you.",
  },
  {
    icon: "brain",
    title: "Conversion Psychology",
    description: "Layouts follow how people decide: clear offer, proof, then one obvious next step.",
  },
  {
    icon: "phone",
    title: "Mobile-First Engineering",
    description: "Designed for thumbs first, then scaled up, because most of your visitors are on a phone.",
  },
  {
    icon: "headset",
    title: "24/7 Priority Support",
    description: "Reach us any time on WhatsApp or email. Updates and fixes are handled without the runaround.",
  },
] as const;

export const JOURNEY = [
  {
    title: "Strategy & Discovery",
    description: "We learn your business, audience and goals, then map the pages and features that will move revenue.",
  },
  {
    title: "Futuristic UI/UX Blueprint",
    description: "You see the full design direction, layouts and interactions before a single line is built.",
  },
  {
    title: "Full-Stack AI Development",
    description: "Front end, database and integrations are engineered together, accelerated by AI-assisted workflows.",
  },
  {
    title: "Speed & Security Testing",
    description: "Every page is tested across devices for speed, accessibility and security before launch.",
  },
  {
    title: "Live Launch & Growth Support",
    description: "We go live on your domain and stay on hand with updates, tracking and growth improvements.",
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "Our old site looked like every other clinic in the city. The new one feels like a premium brand, and appointment requests through WhatsApp have more than doubled.",
    name: "Dr. Ananya Mehta",
    role: "Founder, DermaGlow Skin Clinic",
    business: "Healthcare · Mumbai, India",
    initials: "AM",
  },
  {
    quote:
      "They shipped our store with an admin panel and payments in under four weeks. It loads instantly and the checkout is the smoothest we've ever had.",
    name: "James Whitaker",
    role: "Co-founder, Northline Outfitters",
    business: "E-commerce · London, UK",
    initials: "JW",
  },
  {
    quote:
      "Frevonza turned a rough product idea into a polished SaaS dashboard with login and billing. Investors assumed we had a much bigger team.",
    name: "Sara Al Mansoori",
    role: "CEO, Ledgerly",
    business: "SaaS · Dubai, UAE",
    initials: "SA",
  },
];

export const ARTICLES = [
  {
    tag: "Design",
    title: "Web Design Trends Dominating 2026",
    excerpt:
      "Glass surfaces, purposeful motion and bold typography are everywhere. Here is what actually helps a business site, and what is just noise.",
    read: "6 min read",
    date: "Dec 2026",
  },
  {
    tag: "Growth",
    title: "How High-Converting Websites 3x Business Leads",
    excerpt:
      "The pattern behind pages that convert: one clear promise, proof placed where doubt appears, and a frictionless way to get in touch.",
    read: "8 min read",
    date: "Nov 2026",
  },
  {
    tag: "Performance",
    title: "Why Slow Websites Lose 70% Customers",
    excerpt:
      "Every extra second of load time costs visitors. We break down where the delay comes from and the fixes that make the biggest difference.",
    read: "5 min read",
    date: "Oct 2026",
  },
];

export const FAQS = [
  {
    q: "How long does it take to build my website?",
    a: "Timelines depend on scope. A Starter site is the quickest, a Growth Pro store takes longer, and custom web apps are planned in milestones. You get a clear schedule after the discovery call, before any work begins.",
  },
  {
    q: "Do you work with clients outside India?",
    a: "Yes. We work with businesses in India and internationally, with pricing available in both ₹ INR and $ USD. Communication runs over WhatsApp, email and video calls in your time zone.",
  },
  {
    q: "What do I need to provide to get started?",
    a: "Your logo and brand details if you have them, a short description of your business and services, and any photos or content you want featured. If you are starting from zero, we help shape the content with you.",
  },
  {
    q: "Can you add payments, login and a database?",
    a: "Yes. Growth Pro includes an admin dashboard and a payment gateway (Razorpay or Stripe). Enterprise / SaaS covers custom full-stack apps with user login, a database and API integrations.",
  },
  {
    q: "What happens after my website goes live?",
    a: "We launch on your domain and stay available for support. Enterprise / SaaS projects include 60 days of support, and every client can reach us for updates and improvements afterwards.",
  },
];

export const SOCIAL_PROOF = [
  "Someone from Mumbai just requested a Growth Pro quote",
  "New project inquiry from London",
  "Someone from Bengaluru just booked a discovery call",
  "New Enterprise / SaaS inquiry from Dubai",
  "Someone from Delhi just requested a Starter quote",
];
