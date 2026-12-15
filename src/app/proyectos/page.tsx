import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Contact } from "@/components/Contact";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { ProjectsList } from "@/components/ProjectsList";
import { breadcrumbs, pageMetadata } from "@/lib/seo";
import { projects } from "@/data/projects";

const intro = "Obras de estructuras, montajes y cañería que realizamos en distintos puntos del país.";

export const metadata: Metadata = pageMetadata({
  title: "Proyectos | Aceros del Sur",
  description: "Proyectos de estructuras metálicas, montajes y cañería industrial realizados por Aceros del Sur en distintos puntos del país.",
  path: "/proyectos",
  image: { src: "/og/proyectos.jpg", alt: "Proyectos de Aceros del Sur" },
});

export default function ProyectosPage() {
  return (
    <>
      <JsonLd data={breadcrumbs({ name: "Proyectos", path: "/proyectos" })} />
      <Header />
      <main>
        <div className="bg-bg"><Breadcrumbs current="Proyectos" /></div>
        <ProjectsList projects={projects} title="Proyectos" intro={intro} />
      </main>
      <Contact />
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
