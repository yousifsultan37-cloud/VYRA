import { createFileRoute } from "@tanstack/react-router";
import { CatalogPage } from "@/components/store/catalog-page";
import { pageHead } from "@/data/catalog";
export const Route = createFileRoute("/wishlist")({
  head: () =>
    pageHead(
      "Your wishlist",
      "Your saved adventures, all in one place. Discover your VYRA wishlist.",
    ),
  component: Page,
});
function Page() {
  return <CatalogPage kind="wishlist" />;
}
