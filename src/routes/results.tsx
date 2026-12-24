import { createFileRoute } from "@tanstack/react-router";

import { Testimonials } from "@/components/site/Proof";
import { Results } from "@/components/site/Results";

export const Route = createFileRoute("/results")({
  head: () => ({
    meta: [
      { title: "Results & Performance | Frevonza Labs" },
      { name: "description", content: "120+ websites engineered, 98% client satisfaction, +240% average conversion growth and a 99/100 PageSpeed score." },
      { property: "og:title", content: "Results & Performance | Frevonza Labs" },
      { property: "og:description", content: "120+ websites engineered, 98% client satisfaction, +240% average conversion growth and a 99/100 PageSpeed score." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <main className="pt-16">
      <Results level={1} />
      <Testimonials />
    </main>
  );
}
