import { createFileRoute } from "@tanstack/react-router";

import { Contact } from "@/components/site/Contact";
import { Faq } from "@/components/site/Proof";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Start Your Project | Contact Frevonza Labs" },
      { name: "description", content: "Send a project inquiry, chat on WhatsApp, call, or email hello@frevonzalabs.com to start your premium website." },
      { property: "og:title", content: "Start Your Project | Contact Frevonza Labs" },
      { property: "og:description", content: "Send a project inquiry, chat on WhatsApp, call, or email hello@frevonzalabs.com to start your premium website." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <main className="pt-16">
      <Contact level={1} />
      <Faq />
    </main>
  );
}
