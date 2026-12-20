import { createFileRoute } from "@tanstack/react-router";
import { CommunityPage } from "@/components/public-pages";
export const Route = createFileRoute("/community")({
  head: () => ({
    meta: [
      { title: "Join the community — dmrx" },
      { name: "description", content: "Find dmrx community updates and support on Discord." },
      { property: "og:title", content: "Join the community — dmrx" },
      {
        property: "og:description",
        content: "Find dmrx community updates and support on Discord.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <CommunityPage />,
});
