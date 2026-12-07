import { createFileRoute } from "@tanstack/react-router";
import { CatalogPage } from "@/components/store/catalog-page";
import { pageHead } from "@/data/catalog";

export const Route = createFileRoute("/pc")({
  validateSearch: (search: Record<string, unknown>): { platform?: string } =>
    typeof search["platform"] === "string" ? { platform: search["platform"] } : {},
  head: () =>
    pageHead("PC games", "Explore high-framerate PC adventures and digital worlds at VYRA."),
  component: Page,
});

function Page() {
  const { platform } = Route.useSearch();
  return <CatalogPage key={platform ?? "all"} kind="pc" initialPlatform={platform ?? ""} />;
}
