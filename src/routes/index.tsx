import { createFileRoute, redirect } from "@tanstack/react-router";

// The main dashboard page was removed: "/" now opens Climate Control.
export const Route = createFileRoute("/")({
  beforeLoad: () => {
    throw redirect({ to: "/climate", replace: true });
  },
});
