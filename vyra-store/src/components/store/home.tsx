import { useEffect, useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faBagShopping,
  faChevronLeft,
  faChevronRight,
  faEnvelope,
  faGamepad,
  faWandMagicSparkles,
} from "@fortawesome/free-solid-svg-icons";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { games, money } from "@/data/catalog";
import { prefersReducedMotion } from "@/lib/utils";
import { GameImage, GameSection } from "./game-card";
import { useStore } from "./store-context";
const heroIds = ["3764200", "4115450", "vyra-gta-vi"];
// Bright hero artwork reads best with dark text; dark artwork keeps the default light text.
const darkTextHeroIds = new Set(["3764200"]);
const HERO_SLIDE_COPY: Record<
  string,
  { eyebrow: string; titleMain: string; titleSub: string; description: string }
> = {
  "3764200": {
    eyebrow: "Requiem for the dead.",
    titleMain: "RESIDENT EVIL",
    titleSub: "REQUIEM",
    description:
      "Nightmare for the living. Prepare to escape death in a heart-stopping survival horror experience that will chill you to your core.",
  },
  "4115450": {
    eyebrow: "66 days to live.",
    titleMain: "PHANTOM BLADE",
    titleSub: "ZERO",
    description:
      "An elite assassin framed for murder with 66 days to live. Master lightning-fast martial arts across a grim kung-fu punk world.",
  },
  "vyra-gta-vi": {
    eyebrow: "Welcome to Leonida.",
    titleMain: "GRAND THEFT AUTO",
    titleSub: "VI",
    description:
      "Head to the state of Leonida — home to the neon-soaked streets of Vice City and beyond in the biggest evolution of the Grand Theft Auto series yet.",
  },
};
function Hero() {
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const [start, setStart] = useState<number | null>(null);
  const store = useStore();
  const slides = heroIds.map((id) => games.find((g) => g.id === id)).filter((g) => g !== undefined);
  const game = slides[slide];
  useEffect(() => {
    if (paused || prefersReducedMotion()) return;
    const timer = setInterval(() => setSlide((i) => (i + 1) % slides.length), 7500);
    return () => clearInterval(timer);
  }, [paused, slides.length]);
  if (!game) return null;
  const copy = HERO_SLIDE_COPY[game.id];
  const next = (delta: number) => setSlide((i) => (i + delta + slides.length) % slides.length);
  return (
    <section
      className="hero"
      data-contrast={darkTextHeroIds.has(game.id) ? "dark" : undefined}
      aria-roledescription="carousel"
      aria-label="Featured games"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onTouchStart={(e) => setStart(e.touches[0]?.clientX ?? null)}
      onTouchEnd={(e) => {
        const end = e.changedTouches[0]?.clientX;
        if (start !== null && end !== undefined && Math.abs(start - end) > 45)
          next(start > end ? 1 : -1);
        setStart(null);
      }}
    >
      <GameImage key={game.id} game={game} hero eager className="hero-art" />
      <div className="container-store hero-content" key={`text-${game.id}`}>
        <div className="eyebrow">{copy?.eyebrow}</div>
        <div className="hero-labels">
          <span className="tag">
            <FontAwesomeIcon icon={faGamepad} className="text-[12px]" />
            {game.supportedPlatforms.filter((p) => p.startsWith("PS")).join(" · ")}
          </span>
          <span className="tag">{game.category} adventure</span>
        </div>
        <h1 className="hero-title">
          {copy ? (
            <>
              {copy.titleMain}
              <span className="sub-title">{copy.titleSub}</span>
            </>
          ) : (
            game.title
          )}
        </h1>
        <p className="hero-description">{copy?.description ?? game.description}</p>
        <div className="hero-price">
          <strong>{money(game.price)}</strong>
          {game.isOnSale && <span className="old-price">{money(game.originalPrice)}</span>}
          {game.isOnSale && <span className="discount">SAVE {game.discountPercentage}%</span>}
        </div>
        <div className="hero-cta">
          <Button variant="cinematic" className="hero-buy" onClick={() => store.add(game)}>
            <FontAwesomeIcon icon={faBagShopping} /> Buy now <FontAwesomeIcon icon={faArrowRight} />
          </Button>
          <Button variant="glass" className="hero-view" asChild>
            <Link to="/game/$slug" params={{ slug: game.slug }}>
              View game
            </Link>
          </Button>
        </div>
      </div>
      <div className="container-store hero-bottom">
        <div className="slide-dots">
          {slides.map((g, i) => (
            <Button
              key={g.id}
              className={`slide-dot ${slide === i ? "selected" : ""}`}
              aria-label={`Show ${g.title}`}
              aria-pressed={slide === i}
              onClick={() => setSlide(i)}
            />
          ))}
        </div>
        <div className="hero-slide-info">
          <strong>0{slide + 1}</strong>
          <span className="line" />
          <span>0{slides.length}</span>
          <span className="slide-name ml-6">
            NEXT UP · {slides[(slide + 1) % slides.length]?.title}
          </span>
          <div className="hero-controls">
            <Button
              variant="glass"
              size="icon"
              className="px-0"
              aria-label="Previous featured game"
              onClick={() => next(-1)}
            >
              <FontAwesomeIcon icon={faChevronLeft} />
            </Button>
            <Button
              variant="glass"
              size="icon"
              className="px-0"
              aria-label="Next featured game"
              onClick={() => next(1)}
            >
              <FontAwesomeIcon icon={faChevronRight} />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
function Newsletter() {
  const [subscribed, setSubscribed] = useState(false);
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubscribed(true);
    toast.success("Email validated. This demo does not send subscriptions.");
  }
  return (
    <section className="newsletter">
      <div className="container-store newsletter-inner">
        <div>
          <div className="eyebrow">
            <FontAwesomeIcon icon={faWandMagicSparkles} className="text-[12px]" /> Stay in the game
          </div>
          <h2>Your next obsession. In your inbox.</h2>
          <p>Fresh releases, exclusive deals, and a little gaming inspiration.</p>
        </div>
        {subscribed ? (
          <div className="form-status">
            <FontAwesomeIcon icon={faEnvelope} className="mb-2" />
            <strong>You’re on the demo list.</strong>
            <p>No subscription was sent. Thanks for exploring VYRA.</p>
            <Button variant="link" onClick={() => setSubscribed(false)}>
              Use another email <FontAwesomeIcon icon={faArrowRight} />
            </Button>
          </div>
        ) : (
          <form onSubmit={submit}>
            <input
              type="email"
              required
              aria-label="Your email address"
              placeholder="Enter your email address"
              className="field"
            />
            <Button variant="cinematic" type="submit">
              Count me in <FontAwesomeIcon icon={faArrowRight} />
            </Button>
          </form>
        )}
      </div>
    </section>
  );
}
export function HomePage() {
  return (
    <>
      <Hero />
      <GameSection
        title="Trending now"
        subtitle="The games everyone’s talking about. Your turn to play."
        items={games.filter((g) => g.isTrending).slice(0, 4)}
      />
      <GameSection
        title="Fresh off the press"
        subtitle="New worlds to explore. New stories to make your own."
        items={games.filter((g) => g.isNew).slice(0, 4)}
        to="/xbox"
      />
      <section className="section container-store reveal section-divider">
        <div className="section-heading">
          <div>
            <h2>Choose your playground</h2>
            <p>However you play, we’ve got your next adventure.</p>
          </div>
          <FontAwesomeIcon icon={faGamepad} className="text-rose" />
        </div>
        <div className="platform-grid">
          {[
            { name: "PlayStation 5", p: "PS5", to: "/playstation" as const },
            { name: "PlayStation 4", p: "PS4", to: "/playstation" as const },
            { name: "Xbox Series X|S", p: "Xbox Series X|S", to: "/xbox" as const },
            { name: "Xbox One", p: "Xbox One", to: "/xbox" as const },
            { name: "PC", p: "PC", to: "/pc" as const },
          ].map((p) => (
            <Link key={p.p} to={p.to} search={{ platform: p.p }} className="platform-tile">
              <FontAwesomeIcon icon={faGamepad} className="platform-symbol" />
              <span className="eyebrow mb-4">
                {p.p.startsWith("PS")
                  ? "Play has no limits"
                  : p.p === "PC"
                    ? "Uncapped performance"
                    : "Power your dreams"}
              </span>
              <h3>{p.name}</h3>
              <span>
                {games.filter((g) => g.supportedPlatforms.includes(p.p)).length} games to discover
              </span>
              <FontAwesomeIcon icon={faArrowRight} className="arrow" />
            </Link>
          ))}
        </div>
      </section>
      <GameSection
        title="Big games. Better deals."
        subtitle="Your wishlist favourites, for a little less."
        items={games.filter((g) => g.isOnSale).slice(4, 8)}
        to="/offers"
      />
      <Newsletter />
    </>
  );
}
