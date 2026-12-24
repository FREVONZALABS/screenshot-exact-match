import { createFileRoute } from "@tanstack/react-router";

import { Contact } from "@/components/site/Contact";
import { Hero } from "@/components/site/Hero";
import { Pricing } from "@/components/site/Pricing";
import { Faq, Insights, Testimonials } from "@/components/site/Proof";
import { Results } from "@/components/site/Results";
import { Services } from "@/components/site/Services";
import { Journey, WhyUs } from "@/components/site/WhyUs";
import { Work } from "@/components/site/Work";

const title = "Frevonza Labs | Next-Gen Websites That Build Global Brands";
const description =
  "Frevonza Labs engineers ultra-modern, high-converting websites and full-stack web apps for Indian and international businesses.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main>
      <Hero />
      <Services />
      <Work />
      <Results />
      <WhyUs />
      <Pricing />
      <Journey />
      <Testimonials />
      <Insights />
      <Faq />
      <Contact />
    </main>
  );
}
