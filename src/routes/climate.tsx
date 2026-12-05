import { createFileRoute } from "@tanstack/react-router";
import { Dashboard } from "@/components/ev/dashboard";
export const Route = createFileRoute("/climate")({
  head: () => ({
    meta: [
      { title: "Climate Control — SARAWAK EV" },
      {
        name: "description",
        content:
          "Adjust dual-zone temperature, fan speed and cabin comfort in the SARAWAK EV demonstration.",
      },
      { property: "og:title", content: "Climate Control — SARAWAK EV" },
      {
        property: "og:description",
        content: "Dual-zone comfort and smart climate controls for your sample electric vehicle.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <Dashboard module="climate" />,
});
