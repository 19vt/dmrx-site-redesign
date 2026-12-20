import { createFileRoute } from "@tanstack/react-router";
import { FaqPage } from "@/components/public-pages";
export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "Frequently asked questions — dmrx" },
      { name: "description", content: "Answers about dmrx accounts, services, tiers and support." },
      { property: "og:title", content: "Frequently asked questions — dmrx" },
      {
        property: "og:description",
        content: "Answers about dmrx accounts, services, tiers and support.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <FaqPage />,
});
