import { createFileRoute } from "@tanstack/react-router";
import { Dashboard } from "@/components/ev/dashboard";
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SARAWAK EV — Smart Dashboard" },
      {
        name: "description",
        content:
          "Your SARAWAK EV sample vehicle dashboard, battery insights, climate and navigation.",
      },
      { property: "og:title", content: "SARAWAK EV — Smart Dashboard" },
      {
        property: "og:description",
        content: "A smarter electric journey with vehicle, climate and route insights.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <Dashboard />,
});
