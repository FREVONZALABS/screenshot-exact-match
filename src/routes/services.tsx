import { createFileRoute } from "@tanstack/react-router";

import { Services } from "@/components/site/Services";
import { Journey, WhyUs } from "@/components/site/WhyUs";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Web Design & Development Services | Frevonza Labs" },
      { name: "description", content: "Business websites, e-commerce stores, SaaS web apps, landing pages, portfolios and redesigns engineered by Frevonza Labs." },
      { property: "og:title", content: "Web Design & Development Services | Frevonza Labs" },
      { property: "og:description", content: "Business websites, e-commerce stores, SaaS web apps, landing pages, portfolios and redesigns engineered by Frevonza Labs." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <main className="pt-16">
      <Services level={1} />
      <WhyUs />
      <Journey />
    </main>
  );
}
