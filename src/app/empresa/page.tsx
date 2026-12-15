import type { Metadata } from "next";
import { CompanyPage } from "@/components/CompanyPage";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Header } from "@/components/Header";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Más de 15 años en montajes metálicos | Aceros del Sur",
  description: "Conocé Aceros del Sur, empresa metalúrgica con más de 15 años de experiencia en fabricación, estructuras y montajes industriales en Uruguay.",
  path: "/empresa",
  image: { src: "/og/empresa.jpg", alt: "Escalera amarilla con jaula de protección en el taller" },
});

export default function EmpresaPage() {
  return <><Header /><CompanyPage /><Contact /><Footer /><FloatingWhatsApp /></>;
}
