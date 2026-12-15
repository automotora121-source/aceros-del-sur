import { Photo } from "./Photo";
import { site } from "@/config";
import { Reveal } from "./Reveal";

export function ServicesPreview() {
  const content = site.servicesPreview;
  return (
    <section id="servicios" className="bg-surface">
      <div className="container-site py-16 md:py-24">
        <h2 className="sr-only">{content.title}</h2>
        <ul className="grid gap-4 sm:grid-cols-2">
          {content.items.map((item, i) => (
            <Reveal as="li" delay={i * 80} key={item.name}>
              <a
                href={item.href}
                className="group block h-full overflow-hidden rounded-2xl border border-line bg-card shadow-sm transition-colors hover:border-accent"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-surface-alt">
                  <Photo
                    sizes="(min-width:640px) 50vw, 100vw"
                    src={item.image.src}
                    alt={item.image.alt}
                   
                   
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    style={{ objectPosition: item.image.position }}
                  />
                </div>
                <div className="p-6 md:p-8">
                  <h3 className="font-display text-2xl font-bold text-ink sm:text-3xl">
                    {item.name}
                  </h3>
                  <p className="mt-3 max-w-md leading-relaxed text-muted">{item.description}</p>
                  <span className="mt-6 inline-flex font-semibold uppercase tracking-wider text-accent transition-transform group-hover:translate-x-1">
                    Ver servicio →
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
