import { createFileRoute } from "@tanstack/react-router";
import { DocumentPage } from "@/components/public-pages";
export const Route = createFileRoute("/refund")({
  head: () => ({
    meta: [
      { title: "Refund policy — dmrx" },
      {
        name: "description",
        content: "Read the dmrx refund policy for one-off purchases and delivery problems.",
      },
      { property: "og:title", content: "Refund policy — dmrx" },
      {
        property: "og:description",
        content: "Read the dmrx refund policy for one-off purchases and delivery problems.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <DocumentPage page="refund" />,
});
