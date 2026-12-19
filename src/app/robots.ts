import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const sitemap = "https://acerosdelsur.uy/sitemap.xml";

  return { rules: { userAgent: "*", allow: "/" }, sitemap };
}
