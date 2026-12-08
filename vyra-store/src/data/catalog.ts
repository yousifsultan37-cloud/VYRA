import catalog from "./games.json";
export interface Game {
  id: string;
  title: string;
  slug: string;
  description: string;
  shortDescription?: string;
  // Game-specific About copy for the Game Details page. Kept separate from
  // `description` (page metadata) and `shortDescription` (Quick View) so those
  // existing consumers are untouched.
  about: string;
  image: string;
  // Wide landscape promo artwork used only on the Game Details page. Kept separate from
  // `image` so catalogue cards and cart thumbnails keep their portrait/cover treatment.
  detailsArt?: string;
  backgroundImage: string;
  platform: string;
  supportedPlatforms: string[];
  price: number;
  originalPrice: number;
  discountPercentage: number;
  rating: number;
  reviewCount: number;
  releaseDate: string;
  releaseStatus?: string;
  category: string;
  secondaryCategories?: string[];
  developer?: string;
  publisher?: string;
  modes?: string[];
  ageRating?: string | null;
  tags?: string[];
  isNew: boolean;
  isTrending: boolean;
  isBestSeller: boolean;
  isOnSale: boolean;
  screenshots: string[];
}
export const games: Game[] = catalog;
const gamesById = new Map(games.map((g) => [g.id, g]));
export const getGameById = (id: string): Game | undefined => gamesById.get(id);

// One reusable formatter: constructing Intl.NumberFormat is expensive and money() is called
// for every price on every render.
const usdFormatter = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
export const money = (value: number) => usdFormatter.format(value);
export type CartItem = { id: string; quantity: number };
export function addCartItem(cart: CartItem[], id: string): CartItem[] {
  return cart.some((item) => item.id === id)
    ? cart.map((item) => (item.id === id ? { ...item, quantity: item.quantity + 1 } : item))
    : [...cart, { id, quantity: 1 }];
}
export function subtotal(cart: CartItem[], products?: Game[]) {
  return cart.reduce(
    (sum, item) =>
      sum +
      ((products ? products.find((game) => game.id === item.id) : gamesById.get(item.id))?.price ??
        0) *
        item.quantity,
    0,
  );
}
export function searchGames(query: string) {
  const term = query.trim().toLowerCase();
  if (!term) return games;
  return games.filter((game) =>
    [
      game.title,
      game.category,
      ...(game.secondaryCategories ?? []),
      ...(game.tags ?? []),
      ...(game.developer ? [game.developer] : []),
      ...(game.publisher ? [game.publisher] : []),
      ...game.supportedPlatforms,
    ].some((value) => value.toLowerCase().includes(term)),
  );
}

export function formatReleaseDate(game: Pick<Game, "releaseDate" | "releaseStatus">): string {
  if (game.releaseStatus === "Release date TBA" || !/^\d{4}-\d{2}-\d{2}$/.test(game.releaseDate)) {
    return "Release date TBA";
  }
  return new Date(`${game.releaseDate}T12:00:00`).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}
export function pageHead(title: string, description: string, image?: string) {
  return {
    meta: [
      { title: `${title} | VYRA` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | VYRA` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...(image?.startsWith("https://")
        ? [
            { property: "og:image", content: image },
            { name: "twitter:image", content: image },
          ]
        : []),
    ],
  };
}
