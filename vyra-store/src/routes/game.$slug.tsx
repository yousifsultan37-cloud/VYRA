import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faStar } from "@fortawesome/free-solid-svg-icons";
import { games, pageHead } from "@/data/catalog";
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
  if (!game) return <GameNotFound />;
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
              sizes="(max-width: 760px) 100vw, (max-width: 1150px) 520px, 620px"
              className="details-art"
              src={game.detailsArt ?? game.image}
            />
            <div className="details-info">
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
              <div className="details-meta">
                <p className="details-release">
                  {game.releaseStatus === "Release date TBA" || !/^\d{4}-\d{2}-\d{2}$/.test(game.releaseDate)
                    ? "Release date TBA"
                    : `${game.releaseStatus === "Upcoming" ? "Releases" : "Released"} ${new Date(
                        `${game.releaseDate}T12:00:00`,
                      ).toLocaleDateString("en-US", {
                        month: "long",
                        day: "numeric",
                        year: "numeric",
                      })}`}
                </p>
                {(game.developer || game.publisher || game.ageRating) && (
                  <p className="details-release">
                    {[
                      game.developer ? `Developer: ${game.developer}` : null,
                      game.publisher ? `Publisher: ${game.publisher}` : null,
                      game.ageRating ? `Rating: ${game.ageRating}` : null,
                    ]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                )}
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
