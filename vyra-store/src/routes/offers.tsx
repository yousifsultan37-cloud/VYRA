import { createFileRoute } from "@tanstack/react-router";
import { CatalogPage } from "@/components/store/catalog-page";
import { pageHead } from "@/data/catalog";
export const Route = createFileRoute("/offers")({
  head: () =>
    pageHead(
      "Special offers",
      "Big games. Better deals. Explore discounted PlayStation and Xbox games.",
    ),
  component: Page,
});
function Page() {
  return <CatalogPage kind="offers" />;
}
