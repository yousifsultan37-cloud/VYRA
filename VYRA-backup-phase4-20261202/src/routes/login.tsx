import { createFileRoute } from "@tanstack/react-router";
import { FormPage } from "@/components/store/form-page";
import { pageHead } from "@/data/catalog";
export const Route = createFileRoute("/login")({
  head: () => pageHead("Welcome back", "Explore the VYRA demo sign-in experience."),
  component: Page,
});
function Page() {
  return <FormPage kind="login" />;
}
