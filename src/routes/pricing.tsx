import { createFileRoute } from "@tanstack/react-router";

import { Pricing } from "@/components/site/Pricing";
import { Faq } from "@/components/site/Proof";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Website Pricing in INR & USD | Frevonza Labs" },
      { name: "description", content: "Starter ₹19,999 / $299, Growth Pro ₹44,999 / $699 and Enterprise / SaaS ₹89,999 / $1,499." },
      { property: "og:title", content: "Website Pricing in INR & USD | Frevonza Labs" },
      { property: "og:description", content: "Starter ₹19,999 / $299, Growth Pro ₹44,999 / $699 and Enterprise / SaaS ₹89,999 / $1,499." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <main className="pt-16">
      <Pricing level={1} />
      <Faq />
    </main>
  );
}
