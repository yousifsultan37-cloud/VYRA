import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/store/home";
import { games, pageHead } from "@/data/catalog";
export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Your next world awaits",
      "Discover extraordinary PlayStation and Xbox games, fresh releases, and special offers at VYRA.",
      games.find((g) => g.id === "2322010")?.backgroundImage,
    ),
  component: HomePage,
});
