import { createFileRoute } from "@tanstack/react-router";
import { StatusPage } from "@/components/public-pages";
export const Route = createFileRoute("/status")({
  head: () => ({
    meta: [
      { title: "Live availability — dmrx" },
      {
        name: "description",
        content: "Understand stock states and open the live dmrx availability page.",
      },
      { property: "og:title", content: "Live availability — dmrx" },
      {
        property: "og:description",
        content: "Understand stock states and open the live dmrx availability page.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <StatusPage />,
});
