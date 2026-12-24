import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const configuredOrigin = process.env.NEXT_PUBLIC_SITE_URL;
  if (!configuredOrigin) return [];

  const origin = new URL(configuredOrigin).toString().replace(/\/$/, "");
  return [
    {
      url: origin,
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
