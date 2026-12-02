import { createFileRoute } from "@tanstack/react-router";
import { FormPage } from "@/components/store/form-page";
import { pageHead } from "@/data/catalog";
export const Route = createFileRoute("/register")({
  head: () =>
    pageHead("Join the adventure", "Join the VYRA community with our demo account experience."),
  component: Page,
});
function Page() {
  return <FormPage kind="register" />;
}
