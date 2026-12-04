import { site } from "@/config";
import { Icon } from "./Icons";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./Section";

export function Sectors() {
  const content = site.sectors;
  return (
    <section className="container-site py-16 md:py-24">
      <SectionHeading title={content.title} intro={content.intro} />
      <ul className="grid gap-4 md:grid-cols-4">
        {content.items.map((item, i) => (
          <Reveal
            as="li"
            delay={i * 80}
            key={item.name}
            className="pt-1"
          >
            <Icon name={item.icon} className="mb-5 h-32 w-32 text-accent" />
            <div className="border-t-2 border-ink pt-5">
              <h3 className="font-display text-2xl font-bold text-ink">{item.name}</h3>
              <p className="mt-3 leading-relaxed text-muted">{item.description}</p>
            </div>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
