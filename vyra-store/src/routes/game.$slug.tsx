import { useRef, type MouseEvent } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faStar } from "@fortawesome/free-solid-svg-icons";
import { games, pageHead } from "@/data/catalog";
import { GameImage, GameSection, ProductActions } from "@/components/store/game-card";
import { Button } from "@/components/ui/button";
export const Route = createFileRoute("/game/$slug")({
  head: ({ params }) => {
    const game = games.find((g) => g.slug === params.slug);
    return pageHead(
      game?.title ?? "Game not found",
      game?.description ?? "Find your next favourite game at VYRA.",
      game?.backgroundImage,
    );
  },
  loader: ({ params }) => {
    if (!games.some((g) => g.slug === params.slug)) throw notFound();
  },
  component: Page,
  notFoundComponent: GameNotFound,
});
function GameNotFound() {
  return (
    <section className="container-store page-content empty-state">
      <h1>That adventure isn’t here.</h1>
      <Button asChild>
        <Link to="/">Explore games</Link>
      </Button>
    </section>
  );
}
function Page() {
  const { slug } = Route.useParams();
  const game = games.find((g) => g.slug === slug);
  const infoRef = useRef<HTMLDivElement>(null);
  if (!game) return <GameNotFound />;
  const handleInfoMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const panel = infoRef.current;
    if (
      !panel ||
      typeof window === "undefined" ||
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const rect = panel.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const tiltY = ((x - 0.5) * 6).toFixed(2);
    const tiltX = ((0.5 - y) * 6).toFixed(2);
    panel.style.setProperty("--panel-tilt-x", `${tiltX}deg`);
    panel.style.setProperty("--panel-tilt-y", `${tiltY}deg`);
  };
  const handleInfoMouseLeave = () => {
    const panel = infoRef.current;
    if (!panel) return;
    panel.style.setProperty("--panel-tilt-x", "0deg");
    panel.style.setProperty("--panel-tilt-y", "0deg");
  };
  return (
    <>
      <section className="details-hero">
        <GameImage
          key={`bg-${game.id}`}
          game={game}
          hero
          eager
          sizes="100vw"
          className="details-hero-bg"
        />
        <div className="container-store page-content details-hero-content">
          <Link to="/playstation" className="section-link mb-8">
            <FontAwesomeIcon icon={faArrowLeft} />
            Back to games
          </Link>
          <div className="details-layout">
            <GameImage
              key={`cover-${game.id}`}
              game={game}
              eager
              sizes="(max-width: 760px) 255px, (max-width: 1150px) 330px, 395px"
              className="details-art"
            />
            <div
              ref={infoRef}
              className="details-info"
              onMouseMove={handleInfoMouseMove}
              onMouseLeave={handleInfoMouseLeave}
            >
              <span className="eyebrow">
                {game.category} · {game.isNew ? "New release" : "A world worth exploring"}
              </span>
              <h1>{game.title}</h1>
              <div className="card-rating">
                <FontAwesomeIcon icon={faStar} />
                <strong>{game.rating.toFixed(1)}</strong>
                <span>({game.reviewCount.toLocaleString()} sample reviews)</span>
              </div>
              <ProductActions game={game} />
              <div className="mt-8 border-t border-border pt-5">
                <p className="demo-note">
                  Released{" "}
                  {new Date(`${game.releaseDate}T12:00:00`).toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                  <br />
                  Sample pricing and ratings. This is a demo store, not a real game retailer.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <GameSection
        title="Keep exploring"
        subtitle="Your next favourite might be right here."
        items={games
          .filter(
            (g) =>
              g.id !== game.id &&
              g.supportedPlatforms.some((p) => game.supportedPlatforms.includes(p)),
          )
          .slice(0, 4)}
      />
    </>
  );
}
