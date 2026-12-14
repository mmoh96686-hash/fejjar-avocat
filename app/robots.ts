import type { MetadataRoute } from "next";
import { CABINET } from "@/lib/constants";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/keystatic", "/admin", "/api/"],
    },
    sitemap: `${CABINET.siteUrl}/sitemap.xml`,
  };
}
