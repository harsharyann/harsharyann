import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/seo";

/**
 * Only canonical, non-fragment URLs belong in sitemap.xml.
 * Hash fragments (`/#about`, `/#projects`, etc.) are stripped by crawlers
 * and reported as invalid duplicate entries in SEO audits.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();
  const currentDate = new Date().toISOString();

  return [
    {
      url: `${baseUrl}/`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/resume`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];
}
