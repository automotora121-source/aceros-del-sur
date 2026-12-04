import { site } from "@/config";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { CompanyIntro } from "@/components/CompanyIntro";
import { ServicesPreview } from "@/components/ServicesPreview";
import { Sectors } from "@/components/Sectors";
import { FeaturedProjects } from "@/components/FeaturedProjects";
import { FAQ } from "@/components/FAQ";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

export default function Home() {
  const s = site.sections;
  return (
    <>
      {s.header && <Header />}
      <main className="flex-1">
        {s.hero && <Hero />}
        {s.marquee && <Marquee />}
        <CompanyIntro />
        <ServicesPreview />
        <Sectors />
        <FeaturedProjects />
        <FAQ />
        {s.contact && <Contact />}
      </main>
      {s.footer && <Footer />}
      {s.floatingWhatsapp && <FloatingWhatsApp />}
    </>
  );
}
