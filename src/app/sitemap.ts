import type { MetadataRoute } from "next";
import { sql } from "@/server-lib/neon";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://tax-free-shopping.vercel.app";

  // Static pages
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${baseUrl}/explore`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/favorites`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/profile`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.5,
    },
  ];

  // Dynamic pages - countries and stores
  try {
    const [countries, stores] = await Promise.all([
      sql("SELECT code, name FROM countries"),
      sql("SELECT id, name FROM stores"),
    ]);

    const countryPages: MetadataRoute.Sitemap = countries.map((c) => ({
      url: `${baseUrl}/explore/${c.code}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    }));

    const storePages: MetadataRoute.Sitemap = stores.map((s) => ({
      url: `${baseUrl}/store/${s.id}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    }));

    return [...staticPages, ...countryPages, ...storePages];
  } catch {
    // If DB is unavailable, return static pages only
    return staticPages;
  }
}
