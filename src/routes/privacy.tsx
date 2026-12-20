import { createFileRoute } from "@tanstack/react-router";
import { DocumentPage } from "@/components/public-pages";
export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy policy — dmrx" },
      {
        name: "description",
        content: "Read the existing dmrx privacy policy and information about your rights.",
      },
      { property: "og:title", content: "Privacy policy — dmrx" },
      {
        property: "og:description",
        content: "Read the existing dmrx privacy policy and information about your rights.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <DocumentPage page="privacy" />,
});
