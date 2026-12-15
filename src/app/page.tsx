import type { Metadata } from "next";
import { site } from "@/config";
import { pageMetadata, siteUrl } from "@/lib/seo";
import { services } from "@/data/services";
import { JsonLd } from "@/components/JsonLd";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { CompanyIntro } from "@/components/CompanyIntro";
import { ServicesPreview } from "@/components/ServicesPreview";
import { Sectors } from "@/components/Sectors";
import { ClientLogos } from "@/components/ClientLogos";
import { FeaturedProjects } from "@/components/FeaturedProjects";
import { FAQ } from "@/components/FAQ";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

export const metadata: Metadata = pageMetadata({
  title: site.meta.title,
  description: site.meta.description,
  path: "/",
  image: { src: "/og/home.jpg", alt: "Aceros del Sur · Montajes metálicos" },
});

// Sin horarios: todavía no están definidos
const address = site.brand.address;
const localBusiness = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: site.brand.name,
  description: site.meta.description,
  url: siteUrl,
  logo: `${siteUrl}/icons/icon-512.png`,
  image: `${siteUrl}/og/home.jpg`,
  telephone: site.brand.phone?.href.replace("tel:", ""),
  email: site.brand.email?.display,
  sameAs: [site.brand.instagram, site.brand.linkedin, site.brand.facebook].flatMap((red) => (red ? [red.url] : [])),
  areaServed: { "@type": "Country", name: "Uruguay" },
  makesOffer: services.map((service) => ({
    "@type": "Offer",
    itemOffered: { "@type": "Service", name: service.title, description: service.summary, url: `${siteUrl}/servicios/${service.slug}` },
  })),
  address: address && {
    "@type": "PostalAddress",
    streetAddress: address.street,
    addressLocality: address.locality,
    addressRegion: address.region,
    postalCode: address.postalCode,
    addressCountry: address.country,
  },
};

export default function Home() {
  const s = site.sections;
  return (
    <>
      <JsonLd data={localBusiness} />
      {s.header && <Header />}
      <main className="flex-1">
        {s.hero && <Hero />}
        {s.marquee && <Marquee />}
        <CompanyIntro />
        <ServicesPreview />
        <Sectors />
        <FeaturedProjects />
        <FAQ />
        {s.clients && <ClientLogos />}
        {s.contact && <Contact />}
      </main>
      {s.footer && <Footer />}
      {s.floatingWhatsapp && <FloatingWhatsApp />}
    </>
  );
}
