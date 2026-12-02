import { createFileRoute } from "@tanstack/react-router";
import { CatalogPage } from "@/components/store/catalog-page";
import { pageHead } from "@/data/catalog";
export const Route = createFileRoute("/xbox")({
  validateSearch: (search: Record<string, unknown>): { platform?: string } =>
    typeof search["platform"] === "string" ? { platform: search["platform"] } : {},
  head: () =>
    pageHead("Xbox games", "Find your next Xbox Series X|S and Xbox One adventure at VYRA."),
  component: Page,
});
function Page() {
  const { platform } = Route.useSearch();
  return <CatalogPage key={platform ?? "all"} kind="xbox" initialPlatform={platform ?? ""} />;
}
