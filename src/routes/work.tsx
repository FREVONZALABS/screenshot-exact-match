import { createFileRoute } from "@tanstack/react-router";

import { Testimonials } from "@/components/site/Proof";
import { Work } from "@/components/site/Work";

export const Route = createFileRoute("/work")({
  head: () => ({
    meta: [
      { title: "Live Work & Website Demos | Frevonza Labs" },
      { name: "description", content: "See the ChronoVault luxury watch store and website concepts for finance, fitness, salons, real estate and dining." },
      { property: "og:title", content: "Live Work & Website Demos | Frevonza Labs" },
      { property: "og:description", content: "See the ChronoVault luxury watch store and website concepts for finance, fitness, salons, real estate and dining." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <main className="pt-16">
      <Work level={1} />
      <Testimonials />
    </main>
  );
}
