import { memo, useEffect, useRef, useState, type MouseEvent } from "react";
import { Link } from "@tanstack/react-router";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faBagShopping,
  faBolt,
  faChevronDown,
  faChevronUp,
  faCrown,
  faEye,
  faFire,
  faGamepad,
  faHeart as faHeartSolid,
  faStar,
  faTag,
} from "@fortawesome/free-solid-svg-icons";
import { faHeart as faHeartRegular } from "@fortawesome/free-regular-svg-icons";
import { Button } from "@/components/ui/button";
import { artFor } from "@/data/art";
import { money, type Game } from "@/data/catalog";
import { useStore } from "./store-context";
const CARD_SIZES = "(max-width: 760px) 46vw, (max-width: 1150px) 23vw, 300px";
export function GameImage({
  game,
  className = "",
  hero = false,
  eager = false,
  sizes = "100vw",
  src: srcOverride,
}: {
  game: Game;
  className?: string;
  hero?: boolean;
  eager?: boolean;
  sizes?: string;
  src?: string;
}) {
  const [failed, setFailed] = useState(false);
  const src = srcOverride ?? (hero ? game.backgroundImage : game.image);
  const art = artFor(src);
  if (failed || (!art && !src.startsWith("https://"))) {
    return (
      <div className={`image-fallback ${className}`} role="img" aria-label={game.title}>
        <FontAwesomeIcon icon={faGamepad} />
        <span>{game.title}</span>
      </div>
    );
  }
  if (!art) {
    return (
      <img
        className={className}
        src={src}
        alt={`${game.title} artwork`}
        decoding="async"
        loading={eager ? "eager" : "lazy"}
        {...(eager ? { fetchPriority: "high" as const } : {})}
        onError={() => setFailed(true)}
      />
    );
  }
  return (
    <picture>
      <source type="image/avif" srcSet={art.avifSrcSet} sizes={sizes} />
      <source type="image/webp" srcSet={art.webpSrcSet} sizes={sizes} />
      <img
        className={className}
        src={art.src}
        alt={`${game.title} artwork`}
        width={art.width}
        height={art.height}
        decoding="async"
        loading={eager ? "eager" : "lazy"}
        {...(eager ? { fetchPriority: "high" as const } : {})}
        onError={() => setFailed(true)}
      />
    </picture>
  );
}
function GameCardComponent({
  game,
  className = "",
  onWishlistClick,
}: {
  game: Game;
  className?: string;
  onWishlistClick?: () => void;
}) {
  const store = useStore();
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const saved = store.wishlist.includes(game.id);
  const art = artFor(game.image);
  const imageRef = useRef<HTMLImageElement>(null);
  const cardRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const image = imageRef.current;
    if (image?.complete) {
      setLoaded(true);
      if (!image.naturalWidth) setFailed(true);
    }
  }, [game.image]);
  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const card = cardRef.current;
    if (
      !card ||
      typeof window === "undefined" ||
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const tiltY = ((x - 0.5) * 8).toFixed(2);
    const tiltX = ((0.5 - y) * 8).toFixed(2);
    card.style.setProperty("--tilt-x", `${tiltX}deg`);
    card.style.setProperty("--tilt-y", `${tiltY}deg`);
    card.style.setProperty("--glow-x", `${(x * 100).toFixed(1)}%`);
    card.style.setProperty("--glow-y", `${(y * 100).toFixed(1)}%`);
  };
  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.setProperty("--tilt-x", "0deg");
    card.style.setProperty("--tilt-y", "0deg");
  };
  const badge = game.isNew
    ? { label: "NEW RELEASE", cls: "badge-new", icon: faBolt }
    : game.isBestSeller
      ? { label: "BEST SELLER", cls: "badge-best", icon: faCrown }
      : game.isOnSale
        ? { label: `−${game.discountPercentage}%`, cls: "badge-sale", icon: faTag }
        : { label: "TRENDING", cls: "badge-trending", icon: faFire };
  return (
    <article
      ref={cardRef}
      className={`game-card ${className}`.trim()}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className={`card-art-wrap ${loaded ? "" : "loading"}`}>
        <Link
          to="/game/$slug"
          params={{ slug: game.slug }}
          className="card-main-link"
          aria-label={`View ${game.title}`}
        >
          {failed || (!art && !game.image.startsWith("https://")) ? (
            <div className="image-fallback">
              <FontAwesomeIcon icon={faGamepad} />
              <span>{game.title}</span>
            </div>
          ) : !art ? (
            <img
              ref={imageRef}
              src={game.image}
              alt={`${game.title} game cover`}
              className="card-art"
              decoding="async"
              loading="lazy"
              onLoad={() => setLoaded(true)}
              onError={() => {
                setLoaded(true);
                setFailed(true);
              }}
            />
          ) : (
            <picture>
              <source type="image/avif" srcSet={art.avifSrcSet} sizes={CARD_SIZES} />
              <source type="image/webp" srcSet={art.webpSrcSet} sizes={CARD_SIZES} />
              <img
                ref={imageRef}
                src={art.src}
                alt={`${game.title} game cover`}
                className="card-art"
                width={art.width}
                height={art.height}
                decoding="async"
                loading="lazy"
                onLoad={() => setLoaded(true)}
                onError={() => {
                  setFailed(true);
                  setLoaded(true);
                }}
              />
            </picture>
          )}
        </Link>
        <span className={`card-badge ${badge.cls}`}>
          <FontAwesomeIcon icon={badge.icon} />
          {badge.label}
        </span>
        <Button
          variant="ghost"
          size="icon"
          className={`card-wish ${saved ? "saved" : ""}`}
          aria-label={`${saved ? "Remove" : "Add"} ${game.title} ${saved ? "from" : "to"} wishlist`}
          aria-pressed={saved}
          title="Wishlist"
          onClick={() => (onWishlistClick ? onWishlistClick() : store.wish(game))}
        >
          <FontAwesomeIcon icon={saved ? faHeartSolid : faHeartRegular} />
        </Button>
        <Button
          variant="secondary"
          size="sm"
          className="quick-action"
          onClick={() => store.setQuick(game)}
        >
          <FontAwesomeIcon icon={faEye} /> Quick view
        </Button>
      </div>
      <div className="card-body">
        <div className="card-platform">
          <FontAwesomeIcon icon={faGamepad} />
          {[
            game.supportedPlatforms.some((p) => p.startsWith("PS")) && "PlayStation",
            game.supportedPlatforms.some((p) => p.startsWith("Xbox")) && "Xbox",
            game.supportedPlatforms.includes("PC") && "PC",
          ]
            .filter(Boolean)
            .join(" · ")}
        </div>
        <Link to="/game/$slug" params={{ slug: game.slug }}>
          <h3 title={game.title}>{game.title}</h3>
        </Link>
        <div className="card-rating">
          <FontAwesomeIcon icon={faStar} />
          <strong>{game.rating.toFixed(1)}</strong>
          <span>({game.reviewCount.toLocaleString()})</span>
          <span>· {game.category}</span>
        </div>
        <div className="card-bottom">
          <div className="card-price">
            <strong>{money(game.price)}</strong>
            {game.isOnSale && <span className="old-price">{money(game.originalPrice)}</span>}
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="add-icon"
            title="Add to cart"
            aria-label={`Add ${game.title} to cart`}
            onClick={() => store.add(game)}
          >
            <FontAwesomeIcon icon={faBagShopping} />
          </Button>
        </div>
      </div>
    </article>
  );
}
// Memoized: catalogue pages render ~30 cards and re-render whenever a filter changes.
// Props (game object identity, className) stay referentially stable for cards that persist.
export const GameCard = memo(GameCardComponent);
export function GameSection({
  title,
  subtitle,
  items,
  to = "/playstation",
}: {
  title: string;
  subtitle: string;
  items: Game[];
  to?: "/playstation" | "/xbox" | "/offers";
}) {
  return (
    <section className="section container-store reveal">
      <div className="section-heading">
        <div>
          <h2>{title}</h2>
          <p>{subtitle}</p>
        </div>
        <Link to={to} className="section-link">
          View all games <FontAwesomeIcon icon={faArrowRight} />
        </Link>
      </div>
      <div className="games-grid">
        {items.map((game) => (
          <GameCard game={game} key={game.id} />
        ))}
      </div>
    </section>
  );
}
export function ProductActions({ game }: { game: Game }) {
  const store = useStore();
  const isSaved = store.wishlist.includes(game.id);
  return (
    <>
      <div className="platform-tags">
        {game.supportedPlatforms.map((p) => (
          <span className="tag" key={p}>
            <FontAwesomeIcon icon={faGamepad} className="text-[12px]" />
            {p}
          </span>
        ))}
      </div>
      <div className="detail-price">
        <strong>{money(game.price)}</strong>
        {game.isOnSale && (
          <>
            <span className="old-price">{money(game.originalPrice)}</span>
            <span className="discount">−{game.discountPercentage}%</span>
          </>
        )}
      </div>
      <div className="product-actions flex flex-wrap gap-3">
        <Button variant="cinematic" className="details-buy" onClick={() => store.add(game)}>
          <FontAwesomeIcon icon={faBagShopping} /> Add to cart
        </Button>
        <Button
          variant="outline"
          size="icon"
          className="details-wish"
          aria-label={`${isSaved ? "Remove from" : "Add to"} wishlist`}
          aria-pressed={isSaved}
          onClick={() => store.wish(game)}
        >
          <FontAwesomeIcon icon={isSaved ? faHeartSolid : faHeartRegular} className="wish-heart" />
        </Button>
      </div>
    </>
  );
}
/* Formats a release date for the About metadata rows, keeping the same wording
   rules the hero uses (TBA / plain date). */
function aboutReleaseDate(game: Game) {
  if (game.releaseStatus === "Release date TBA" || !/^\d{4}-\d{2}-\d{2}$/.test(game.releaseDate)) {
    return "Release date TBA";
  }
  return new Date(`${game.releaseDate}T12:00:00`).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}
/* Game-specific About block for the Game Details page. Renders the description
   in a spacious left column with a lightweight Read more / Read less control
   (only shown when the copy actually overflows), the game's metadata in aligned
   label/value rows, and its category tags as chips. Everything is scoped to
   `.game-about` so no shared styles change. */
export function GameAbout({ game }: { game: Game }) {
  const [expanded, setExpanded] = useState(false);
  const [canExpand, setCanExpand] = useState(false);
  const textRef = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const el = textRef.current;
    if (!el) return;
    const measure = () => {
      // Only the clamped state can overflow; keep the control once known.
      if (expanded) return;
      setCanExpand(el.scrollHeight > el.clientHeight + 1);
    };
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [expanded, game.id, game.about]);
  if (!game.about) return null;
  const paragraphId = `about-${game.id}`;
  const genres = [game.category, ...(game.secondaryCategories ?? [])].join(", ");
  const rows = [
    { label: "Developer", value: game.developer },
    { label: "Publisher", value: game.publisher },
    { label: "Release Date", value: aboutReleaseDate(game) },
    { label: "Genre", value: genres },
  ].filter((row) => Boolean(row.value));
  // Only surface a rating / review count that actually exists, so unreleased
  // titles (reviewCount 0) never show a misleading "0" or fabricated figure.
  const hasRating = Number.isFinite(game.rating) && game.rating > 0;
  const hasReviewCount = Number.isFinite(game.reviewCount) && game.reviewCount > 0;
  return (
    <section className="section container-store game-about">
      <div className="about-grid">
        <div className="about-main">
          <h2>About</h2>
          <p
            id={paragraphId}
            ref={textRef}
            className={`about-text${expanded ? "" : " is-clamped"}`}
          >
            {game.about}
          </p>
          {canExpand && (
            <button
              type="button"
              className="about-toggle"
              aria-expanded={expanded}
              aria-controls={paragraphId}
              onClick={() => setExpanded((value) => !value)}
            >
              {expanded ? "Read less" : "Read more"}
              <FontAwesomeIcon icon={expanded ? faChevronUp : faChevronDown} />
            </button>
          )}
        </div>
        {(hasRating || rows.length > 0) && (
          <div className="about-side">
            {hasRating && (
              <div className="about-rating">
                <div className="about-rating-value">
                  <strong>{game.rating.toFixed(1)}</strong>
                  <span>/ 5</span>
                </div>
                <div className="about-rating-detail">
                  <div
                    className="about-rating-stars"
                    role="img"
                    aria-label={`Rated ${game.rating.toFixed(1)} out of 5`}
                  >
                    {[1, 2, 3, 4, 5].map((star) => (
                      <FontAwesomeIcon
                        key={star}
                        icon={faStar}
                        className={star <= Math.round(game.rating) ? undefined : "is-off"}
                      />
                    ))}
                  </div>
                  {hasReviewCount && (
                    <span className="about-rating-count">
                      {game.reviewCount.toLocaleString()} reviews
                    </span>
                  )}
                </div>
              </div>
            )}
            {rows.length > 0 && (
              <dl className="about-meta">
                {rows.map((row) => (
                  <div className="about-meta-row" key={row.label}>
                    <dt>{row.label}</dt>
                    <dd>{row.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        )}
      </div>
      {game.tags && game.tags.length > 0 && (
        <ul className="about-tags" aria-label="Game tags">
          {game.tags.map((tag) => (
            <li className="tag" key={tag}>
              {tag}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
