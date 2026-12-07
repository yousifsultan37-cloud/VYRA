import { useEffect, useMemo, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGamepad, faSliders, faXmark } from "@fortawesome/free-solid-svg-icons";
import { Button } from "@/components/ui/button";
import { games, money, type Game } from "@/data/catalog";
import { GameCard } from "./game-card";
import { useStore } from "./store-context";
export function CatalogPage({
  kind,
  initialPlatform = "",
}: {
  kind: "playstation" | "xbox" | "pc" | "offers" | "wishlist";
  initialPlatform?: string;
}) {
  const store = useStore();
  const [exitingIds, setExitingIds] = useState<string[]>([]);
  const exitTimers = useRef<Map<string, number>>(new Map());
  useEffect(() => {
    const timers = exitTimers.current;
    return () => {
      timers.forEach((timerId) => window.clearTimeout(timerId));
      timers.clear();
    };
  }, []);
  const handleWishlistRemove = (game: Game) => {
    if (exitingIds.includes(game.id)) return;
    store.wish(game);
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    setExitingIds((prev) => [...prev, game.id]);
    const timerId = window.setTimeout(() => {
      setExitingIds((prev) => prev.filter((id) => id !== game.id));
      exitTimers.current.delete(game.id);
    }, 280);
    exitTimers.current.set(game.id, timerId);
  };
  const [platform, setPlatform] = useState(initialPlatform);
  const [genre, setGenre] = useState("");
  const [maxPrice, setMaxPrice] = useState(70);
  const [sale, setSale] = useState(false);
  const [newOnly, setNewOnly] = useState(false);
  const [best, setBest] = useState(false);
  const [sort, setSort] = useState("popular");
  const base = useMemo(
    () =>
      games.filter((g) =>
        kind === "wishlist"
          ? store.wishlist.includes(g.id) || exitingIds.includes(g.id)
          : kind === "offers"
            ? g.isOnSale
            : g.supportedPlatforms.some((p) =>
                kind === "playstation"
                  ? p.startsWith("PS")
                  : kind === "xbox"
                    ? p.startsWith("Xbox")
                    : p === "PC",
              ),
      ),
    [kind, store.wishlist, exitingIds],
  );
  const filtered = useMemo(
    () =>
      base
        .filter(
          (g) =>
            (!platform || g.supportedPlatforms.includes(platform)) &&
            (!genre || g.category === genre) &&
            g.price <= maxPrice &&
            (!sale || g.isOnSale) &&
            (!newOnly || g.isNew) &&
            (!best || g.isBestSeller),
        )
        .sort((a, b) =>
          sort === "low"
            ? a.price - b.price
            : sort === "high"
              ? b.price - a.price
              : sort === "rating"
                ? b.rating - a.rating
                : sort === "new"
                  ? b.releaseDate.localeCompare(a.releaseDate)
                  : b.reviewCount - a.reviewCount,
        ),
    [base, platform, genre, maxPrice, sale, newOnly, best, sort],
  );
  const title =
    kind === "playstation"
      ? "PlayStation games"
      : kind === "xbox"
        ? "Xbox games"
        : kind === "pc"
          ? "PC games"
          : kind === "offers"
            ? "Big games. Better deals."
            : "Your wishlist";
  const collectionHeading =
    kind === "playstation"
      ? "PlayStation games available"
      : kind === "xbox"
        ? "Xbox games available"
        : kind === "pc"
          ? "PC games available"
          : kind === "offers"
            ? "Games currently on offer"
            : "Games in your wishlist";
  const clear = () => {
    setPlatform("");
    setGenre("");
    setMaxPrice(70);
    setSale(false);
    setNewOnly(false);
    setBest(false);
    setSort("popular");
  };
  return (
    <div className="container-store page-content">
      <div className="page-heading">
        <span className="eyebrow">
          {kind === "wishlist" ? "Saved for your next adventure" : "Find your next world"}
        </span>
        <h1>{title}</h1>
        <p>
          {kind === "offers"
            ? "Exceptional adventures. Prices worth pressing play for."
            : kind === "wishlist"
              ? "All the games you’ve got your eye on, in one place."
              : "From unforgettable stories to your new multiplayer obsession."}
        </p>
      </div>
      <div className="filters">
        <FontAwesomeIcon icon={faSliders} className="text-rose text-base" />
        <select
          aria-label="Filter by platform"
          className="field"
          value={platform}
          onChange={(e) => setPlatform(e.target.value)}
        >
          <option value="">All platforms</option>
          {Array.from(new Set(base.flatMap((g) => g.supportedPlatforms)))
            .sort()
            .map((p) => (
              <option key={p}>{p}</option>
            ))}
        </select>
        <select
          aria-label="Filter by genre"
          className="field"
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
        >
          <option value="">All genres</option>
          {Array.from(new Set(base.map((g) => g.category)))
            .sort()
            .map((c) => (
              <option key={c}>{c}</option>
            ))}
        </select>
        <label>
          Up to {money(maxPrice)}
          <input
            aria-label="Maximum price"
            type="range"
            min="0"
            max="70"
            step="1"
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
          />
        </label>
        <label>
          <input type="checkbox" checked={sale} onChange={(e) => setSale(e.target.checked)} />
          On sale
        </label>
        <label>
          <input type="checkbox" checked={newOnly} onChange={(e) => setNewOnly(e.target.checked)} />
          New releases
        </label>
        <label>
          <input type="checkbox" checked={best} onChange={(e) => setBest(e.target.checked)} />
          Best sellers
        </label>
        <select
          className="field"
          aria-label="Sort games"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="popular">Most popular</option>
          <option value="low">Price: low to high</option>
          <option value="high">Price: high to low</option>
          <option value="rating">Highest rated</option>
          <option value="new">Newest releases</option>
        </select>
        <Button variant="ghost" size="sm" onClick={clear}>
          <FontAwesomeIcon icon={faXmark} />
          Clear filters
        </Button>
      </div>
      <p className="results-count" aria-live="polite">
        {(() => {
          const visibleCount =
            kind === "wishlist"
              ? filtered.filter((g) => !exitingIds.includes(g.id)).length
              : filtered.length;
          return `${visibleCount} ${visibleCount === 1 ? "game" : "games"} to discover`;
        })()}
      </p>
      {filtered.length ? (
        <>
          <h2 className="sr-only">{collectionHeading}</h2>
          <div className="games-grid">
            {filtered.map((g) => (
              <GameCard
                key={g.id}
                game={g}
                className={exitingIds.includes(g.id) ? "wishlist-exiting" : ""}
                {...(kind === "wishlist" ? { onWishlistClick: () => handleWishlistRemove(g) } : {})}
              />
            ))}
          </div>
        </>
      ) : (
        <div className="empty-state">
          <FontAwesomeIcon icon={faGamepad} />
          <h2>
            {kind === "wishlist" && !base.length
              ? "A world of possibilities."
              : "No games match just yet."}
          </h2>
          <p>
            {kind === "wishlist" && !base.length
              ? "Tap the heart on a game to save it for later."
              : "Try a different platform or loosen your filters."}
          </p>
          <Button variant="outline" onClick={clear}>
            Clear filters
          </Button>
        </div>
      )}
    </div>
  );
}
