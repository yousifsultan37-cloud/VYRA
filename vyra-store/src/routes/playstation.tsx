import { createFileRoute } from "@tanstack/react-router";
import { CatalogPage } from "@/components/store/catalog-page";
import { pageHead } from "@/data/catalog";
export const Route = createFileRoute("/playstation")({
  validateSearch: (search: Record<string, unknown>): { platform?: string } =>
    typeof search["platform"] === "string" ? { platform: search["platform"] } : {},
  head: () =>
    pageHead(
      "PlayStation games",
      "Explore our curated PlayStation 5 and PlayStation 4 game collection.",
    ),
  component: Page,
});
function Page() {
  const { platform } = Route.useSearch();
  return (
    <CatalogPage key={platform ?? "all"} kind="playstation" initialPlatform={platform ?? ""} />
  );
}
