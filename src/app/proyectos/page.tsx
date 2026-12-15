import type { Metadata } from "next";
import { ProjectsPage } from "@/components/ProjectsPage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Proyectos | Aceros del Sur",
  description: "Proyectos de estructuras metálicas, montajes y cañería industrial realizados por Aceros del Sur en distintos puntos del país.",
  path: "/proyectos",
  image: { src: "/og/proyectos.jpg", alt: "Proyectos de Aceros del Sur" },
});

export default function ProyectosPage() {
  return <ProjectsPage page={1} />;
}
