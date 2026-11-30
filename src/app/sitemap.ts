import type { MetadataRoute } from "next";
import { sideProjects } from "@/lib/site";

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? "localhost:3000";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `https://${host}/`, changeFrequency: "monthly", priority: 1 },
    ...sideProjects.map((p) => ({ url: `https://${host}/projets/${p.slug}`, changeFrequency: "monthly" as const, priority: 0.6 })),
  ];
}
