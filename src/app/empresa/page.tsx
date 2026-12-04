import type { Metadata } from "next";
import { CompanyPage } from "@/components/CompanyPage";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Header } from "@/components/Header";

export const metadata: Metadata = {
  title: "Aceros del Sur | Fabricación y Montajes Metálicos",
  description: "Conocé Aceros del Sur, empresa metalúrgica con más de 15 años de experiencia en fabricación, estructuras y montajes industriales en Uruguay.",
  alternates: { canonical: "/empresa" },
  openGraph: {
    title: "Aceros del Sur | Fabricación y Montajes Metálicos",
    description: "Conocé Aceros del Sur, empresa metalúrgica con más de 15 años de experiencia en fabricación, estructuras y montajes industriales en Uruguay.",
    type: "website",
    images: [{ url: "/aceros-del-sur/aceros-instagram-30.webp", alt: "Estructuras metálicas en proceso de fabricación" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aceros del Sur | Fabricación y Montajes Metálicos",
    description: "Conocé Aceros del Sur, empresa metalúrgica con más de 15 años de experiencia en fabricación, estructuras y montajes industriales en Uruguay.",
    images: ["/aceros-del-sur/aceros-instagram-30.webp"],
  },
};

export default function EmpresaPage() {
  return <><Header /><CompanyPage /><Contact /><Footer /><FloatingWhatsApp /></>;
}
