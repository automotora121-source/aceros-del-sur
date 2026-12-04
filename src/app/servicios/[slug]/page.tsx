import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Header } from "@/components/Header";
import { Contact } from "@/components/Contact";
import { ServiceDetail } from "@/components/ServiceDetail";
import { getService, services } from "@/data/services";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const service = getService((await params).slug);
  if (!service) return {};
  return {
    title: service.metadata.title,
    description: service.metadata.description,
    alternates: { canonical: `/servicios/${service.slug}` },
    openGraph: { title: service.metadata.title, description: service.metadata.description, type: "article", images: service.images[0] ? [{ url: service.images[0].src, alt: service.images[0].alt }] : undefined },
    twitter: { card: "summary_large_image", title: service.metadata.title, description: service.metadata.description, images: service.images[0] ? [service.images[0].src] : undefined },
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const service = getService((await params).slug);
  if (!service) notFound();
  return <><Header /><ServiceDetail service={service} /><Contact /><Footer /><FloatingWhatsApp /></>;
}
