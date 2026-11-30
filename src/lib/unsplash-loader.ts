"use client";

// Les photos sont servies directement par le CDN d'Unsplash (redimensionnées à la volée),
// sans passer par l'optimisation d'images de Next.js.
export default function unsplashLoader({ src, width, quality }: { src: string; width: number; quality?: number }) {
  // Captures locales : une version réduite (-sm.webp, 640 px pour les écrans d'ordinateur, 280 px pour les téléphones)
  // est servie aux petites largeurs pour alléger la page sur mobile.
  if (src.startsWith("/work/") || src.startsWith("/projects/")) {
    const small = src.includes("desktop") ? 640 : 280;
    return width <= small && src.endsWith(".webp") ? src.replace(/\.webp$/, "-sm.webp") : src;
  }
  if (!src.startsWith("https://images.unsplash.com/")) return src;
  const url = new URL(src);
  url.searchParams.set("auto", "format");
  url.searchParams.set("fit", "crop");
  url.searchParams.set("w", String(width));
  url.searchParams.set("q", String(quality ?? 70));
  return url.toString();
}
