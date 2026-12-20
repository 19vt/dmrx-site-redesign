import { createFileRoute } from "@tanstack/react-router";
import { PricingPage } from "@/components/public-pages";
export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Find your tier — dmrx" },
      {
        name: "description",
        content: "Compare Standard, Pro and Elite. One-off access with no automatic renewal.",
      },
      { property: "og:title", content: "Find your tier — dmrx" },
      {
        property: "og:description",
        content: "Compare Standard, Pro and Elite. One-off access with no automatic renewal.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <PricingPage />,
});
