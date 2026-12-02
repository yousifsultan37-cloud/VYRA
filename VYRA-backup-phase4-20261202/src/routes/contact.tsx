import { createFileRoute } from "@tanstack/react-router";
import { FormPage } from "@/components/store/form-page";
import { pageHead } from "@/data/catalog";
export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead("Contact us", "Talk games with VYRA. Get in touch with our demo contact form."),
  component: Page,
});
function Page() {
  return <FormPage kind="contact" />;
}
