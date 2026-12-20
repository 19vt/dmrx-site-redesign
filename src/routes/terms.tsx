import { createFileRoute } from "@tanstack/react-router";
import { DocumentPage } from "@/components/public-pages";
export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of service — dmrx" },
      {
        name: "description",
        content: "The existing dmrx terms of service, presented in the redesigned website.",
      },
      { property: "og:title", content: "Terms of service — dmrx" },
      {
        property: "og:description",
        content: "The existing dmrx terms of service, presented in the redesigned website.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <DocumentPage page="terms" />,
});
