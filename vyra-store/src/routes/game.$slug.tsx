import { useLayoutEffect, useRef } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import { formatReleaseDate, games, pageHead } from "@/data/catalog";
import { GameAbout, GameImage, GameSection, ProductActions } from "@/components/store/game-card";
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
  const heroRef = useRef<HTMLElement>(null);
  const layoutRef = useRef<HTMLDivElement>(null);

  /* Overlap composition. The hero artwork starts at the hero top and ends at
     the awaited fraction (--details-overlap-ratio) of the content container, so
     the container overlaps it: 65% of it above the artwork's bottom edge, 35%
     below on desktop (responsive ratios for tablet / mobile). Measured from the
     live layout so it holds at every width and when .page-content's
     min-height:70vh (or a taller viewport) stretches the hero. Only the artwork
     height is written; the container stays in normal flow, so every section
     below keeps its spacing and nothing is transformed. */
  useLayoutEffect(() => {
    const hero = heroRef.current;
    const layout = layoutRef.current;
    if (!hero || !layout) return;

    const sync = () => {
      const heroTop = hero.getBoundingClientRect().top;
      const layoutRect = layout.getBoundingClientRect();
      const ratio =
        parseFloat(getComputedStyle(hero).getPropertyValue("--details-overlap-ratio")) || 0.65;
      const art = layoutRect.top - heroTop + layoutRect.height * ratio;
      const clamped = Math.max(0, Math.min(art, hero.getBoundingClientRect().height));
      hero.style.setProperty("--details-hero-art", `${clamped}px`);
    };

    sync();
    const observer = new ResizeObserver(sync);
    observer.observe(hero);
    observer.observe(layout);
    return () => observer.disconnect();
  }, [slug]);

  if (!game) return <GameNotFound />;
  return (
    <>
      <section className="details-hero" ref={heroRef}>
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
          <div className="details-layout" ref={layoutRef}>
            <GameImage
              key={`cover-${game.id}`}
              game={game}
              eager
              sizes="(max-width: 760px) 100vw, (max-width: 1150px) 520px, 620px"
              className="details-art"
              src={game.detailsArt ?? game.image}
            />
            <div className="details-info">
              <span className="eyebrow">
                {game.category} · {game.isNew ? "New release" : "A world worth exploring"}
              </span>
              <h1>{game.title}</h1>
              <ProductActions game={game} />
              <div className="details-meta">
                <p className="details-release">
                  {(() => {
                    const formatted = formatReleaseDate(game);
                    if (formatted === "Release date TBA") return formatted;
                    return `${game.releaseStatus === "Upcoming" ? "Releases" : "Released"} ${formatted}`;
                  })()}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <GameAbout game={game} />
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
