import { createFileRoute } from "@tanstack/react-router";
import { DocumentPage } from "@/components/public-pages";
export const Route = createFileRoute("/docs")({
  head: () => ({
    meta: [
      { title: "Documentation — dmrx" },
      {
        name: "description",
        content: "Read the dmrx guides for getting started, module runs, cooldowns and tools.",
      },
      { property: "og:title", content: "Documentation — dmrx" },
      {
        property: "og:description",
        content: "Read the dmrx guides for getting started, module runs, cooldowns and tools.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <DocumentPage page="docs" />,
});
