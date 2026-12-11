import { describe, it, expect } from "vitest";
import {
  addCartItem,
  formatReleaseDate,
  games,
  getGameById,
  searchGames,
  subtotal,
} from "@/data/catalog";
describe("Store rules", () => {
  it("has at least 30 recognizable released games", () => {
    expect(games.length).toBeGreaterThanOrEqual(30);
    expect(games.every((g) => g.releaseDate <= "2026-11-30")).toBe(true);
  });
  it("merges duplicate products by ID and increases quantity", () => {
    expect(addCartItem([{ id: "2322010", quantity: 1 }], "2322010")).toEqual([
      { id: "2322010", quantity: 2 },
    ]);
  });
  it("calculates the subtotal from quantities and demo prices", () => {
    expect(
      subtotal([
        { id: "2322010", quantity: 2 },
        { id: "2651280", quantity: 1 },
      ]),
    ).toBeCloseTo(129.97, 2);
  });
  it("searches titles, platforms, and categories", () => {
    expect(searchGames("Ragnarök").map((g) => g.id)).toContain("2322010");
    expect(searchGames("PS4").map((g) => g.id)).toContain("2322010");
    expect(searchGames("Racing").map((g) => g.id)).toContain("1551360");
  });
  it("lists Spider-Man 2 only on compatible PlayStation consoles", () => {
    expect(games.find((g) => g.id === "2651280")?.supportedPlatforms).toEqual(["PS5"]);
  });
  it("resolves games by ID and formats release dates consistently", () => {
    expect(getGameById("2322010")?.slug).toBe("god-of-war-ragnarök");
    expect(getGameById("non-existent-id")).toBeUndefined();
    expect(formatReleaseDate({ releaseDate: "2024-09-19", releaseStatus: "Released" })).toBe(
      "September 19, 2024",
    );
    expect(
      formatReleaseDate({ releaseDate: "2026-11-30", releaseStatus: "Release date TBA" }),
    ).toBe("Release date TBA");
    expect(formatReleaseDate({ releaseDate: "TBA" })).toBe("Release date TBA");
  });
});
