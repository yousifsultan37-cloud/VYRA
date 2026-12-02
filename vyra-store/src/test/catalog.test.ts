import { describe, it, expect } from "vitest";
import { addCartItem, games, searchGames, subtotal } from "@/data/catalog";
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
});
