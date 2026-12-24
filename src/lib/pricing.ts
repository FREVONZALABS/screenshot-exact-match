export type Currency = "INR" | "USD";

export type Plan = {
  id: "starter" | "growth" | "enterprise";
  name: string;
  tagline: string;
  price: Record<Currency, number>;
  popular: boolean;
  features: string[];
  cta: string;
};

export const PLANS: Plan[] = [
  {
    id: "starter",
    name: "Starter",
    tagline: "A premium launchpad for new and local businesses.",
    price: { INR: 19999, USD: 299 },
    popular: false,
    features: [
      "Up to 5 Pages",
      "Futuristic UI",
      "Mobile Responsive",
      "WhatsApp & Contact Form",
      "Basic SEO",
    ],
    cta: "Start with Starter",
  },
  {
    id: "growth",
    name: "Growth Pro",
    tagline: "For brands ready to sell online and scale leads.",
    price: { INR: 44999, USD: 699 },
    popular: true,
    features: [
      "Up to 10 Pages / E-Commerce",
      "Custom Animations",
      "Admin Dashboard",
      "Payment Gateway (Razorpay/Stripe)",
      "Full SEO Setup",
    ],
    cta: "Choose Growth Pro",
  },
  {
    id: "enterprise",
    name: "Enterprise / SaaS",
    tagline: "Custom platforms engineered around your product.",
    price: { INR: 89999, USD: 1499 },
    popular: false,
    features: [
      "Custom Full-Stack Web App",
      "User Login & Database",
      "Custom API Integrations",
      "Priority Delivery & 60-Day Support",
    ],
    cta: "Plan my platform",
  },
];

const SYMBOL: Record<Currency, string> = { INR: "₹", USD: "$" };
const LOCALE: Record<Currency, string> = { INR: "en-IN", USD: "en-US" };

export function formatPrice(amount: number, currency: Currency): string {
  return `${SYMBOL[currency]}${new Intl.NumberFormat(LOCALE[currency]).format(amount)}`;
}

export function planPrice(plan: Plan, currency: Currency): string {
  return formatPrice(plan.price[currency], currency);
}

export const CURRENCY_LABEL: Record<Currency, string> = { INR: "₹ INR", USD: "$ USD" };

export const BUDGETS: Record<Currency, string[]> = {
  INR: ["Under ₹20,000", "₹20,000 – ₹45,000", "₹45,000 – ₹90,000", "₹90,000+"],
  USD: ["Under $300", "$300 – $700", "$700 – $1,500", "$1,500+"],
};

type Cell = boolean | string;
export const COMPARISON: { feature: string; values: [Cell, Cell, Cell] }[] = [
  { feature: "Pages included", values: ["Up to 5", "Up to 10", "Unlimited / custom"] },
  { feature: "Futuristic UI & mobile responsive", values: [true, true, true] },
  { feature: "WhatsApp & contact form", values: [true, true, true] },
  { feature: "SEO", values: ["Basic SEO", "Full SEO setup", "Full SEO setup"] },
  { feature: "Custom animations", values: [false, true, true] },
  { feature: "E-commerce store", values: [false, true, true] },
  { feature: "Admin dashboard", values: [false, true, true] },
  { feature: "Payment gateway (Razorpay/Stripe)", values: [false, true, true] },
  { feature: "User login & database", values: [false, false, true] },
  { feature: "Custom API integrations", values: [false, false, true] },
  { feature: "Priority delivery & 60-day support", values: [false, false, true] },
];
