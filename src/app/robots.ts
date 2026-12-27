import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/seo/site-url";

export default function robots(): MetadataRoute.Robots {
  const siteUrl = getSiteUrl();
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/signup", "/login", "/dashboard", "/welcome", "/thank-you", "/decision", "/start", "/invite", "/coach"],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
