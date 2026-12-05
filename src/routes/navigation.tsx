import { createFileRoute } from "@tanstack/react-router";
import { Dashboard } from "@/components/ev/dashboard";
export const Route = createFileRoute("/navigation")({
  head: () => ({
    meta: [
      { title: "Navigation & Range — SARAWAK EV" },
      {
        name: "description",
        content:
          "Explore sample destinations, route estimates and remaining battery range with SARAWAK EV.",
      },
      { property: "og:title", content: "Navigation & Range — SARAWAK EV" },
      {
        property: "og:description",
        content: "Plan a sample electric journey with distance, travel time and battery estimates.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <Dashboard module="navigation" />,
});
