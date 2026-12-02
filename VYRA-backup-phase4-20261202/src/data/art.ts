import manifest from "./art-manifest.json";

type ArtEntry = {
  /** Intrinsic size of the WebP fallback (used for layout stability). */
  w: number;
  h: number;
  /** Intrinsic widths of the AVIF variants, ordered [small, full]. */
  avif: number[];
  /** Intrinsic widths of the WebP variants, ordered [small, full]. */
  webp: number[];
};

const artManifest: Record<string, ArtEntry> = manifest;

export type ArtSource = {
  src: string;
  avifSrcSet: string;
  webpSrcSet: string;
  width: number;
  height: number;
};

// The manifest stores variant widths smallest-first; the first entry is the "-sm" file.
function buildSrcSet(base: string, ext: "avif" | "webp", widths: number[]): string {
  return widths.map((w, i) => `${i === 0 ? `${base}-sm` : base}.${ext} ${w}w`).join(", ");
}

/**
 * Resolves the pre-generated responsive variants for a catalog art path
 * (e.g. "/images/games/elden-ring-cover.webp"). Returns null when no optimized
 * variant exists so callers can fall back to a plain image.
 */
export function artFor(src: string): ArtSource | null {
  const entry = artManifest[src];
  if (!entry) return null;
  const base = src.replace(/\.webp$/, "");
  return {
    src,
    avifSrcSet: buildSrcSet(base, "avif", entry.avif),
    webpSrcSet: buildSrcSet(base, "webp", entry.webp),
    width: entry.w,
    height: entry.h,
  };
}
