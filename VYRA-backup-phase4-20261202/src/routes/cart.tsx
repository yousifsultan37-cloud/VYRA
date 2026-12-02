import { createFileRoute } from "@tanstack/react-router";
import { CartPage } from "@/components/store/cart-page";
import { pageHead } from "@/data/catalog";

export const Route = createFileRoute("/cart")({
  head: () =>
    pageHead("Your cart", "Review your selected PlayStation and Xbox games in your VYRA cart."),
  component: Page,
});

function Page() {
  return <CartPage />;
}
