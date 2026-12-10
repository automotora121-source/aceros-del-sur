import type { MetadataRoute } from "next";
import { site } from "@/config";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  // Mientras seo.indexar sea false, se bloquea todo el sitio.
  if (!site.seo.indexar) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }

  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${base}/sitemap.xml`,
  };
}
