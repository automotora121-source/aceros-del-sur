import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { services } from "@/data/services";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  return [
    { url: `${base}/` },
    { url: `${base}/empresa` },
    ...services.map((service) => ({ url: `${base}/servicios/${service.slug}` })),
    ...projects.map((project) => ({ url: `${base}/proyectos/${project.slug}` })),
  ];
}
