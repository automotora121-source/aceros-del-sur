import Link from "next/link";
import { Photo } from "./Photo";
import { Reveal } from "./Reveal";
import type { Project } from "@/data/projects";

export function ProjectsList({ projects, title, intro }: { projects: Project[]; title: string; intro: string }) {
  return (
    <section className="bg-footer text-on-footer">
      <div className="container-site py-16 md:py-24">
        <div className="max-w-3xl">
          <h1 className="font-display text-5xl font-bold leading-[0.9] sm:text-7xl">{title}</h1>
          <p className="mt-6 text-lg leading-relaxed text-on-footer-muted">{intro}</p>
        </div>
        <ul className="mt-12 grid gap-6 md:grid-cols-2">
          {projects.map((project, i) => {
            const location = project.details.find((detail) => detail.label === "Ubicación")?.value;
            return (
              <Reveal as="li" delay={(i % 2) * 80} key={project.slug}>
                <Link href={`/proyectos/${project.slug}`} className="group block overflow-hidden rounded-2xl bg-white text-ink">
                  <div className="relative aspect-[4/3] overflow-hidden bg-surface-alt">
                    <Photo
                      sizes="(min-width:768px) 50vw, 100vw"
                      src={project.coverImage.src}
                      alt={project.coverImage.alt}
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      style={{ objectPosition: project.coverPosition }}
                    />
                    <div className="absolute inset-0 bg-[#071a32]/35" />
                  </div>
                  <div className="p-5">
                    <p className="text-xs font-bold uppercase tracking-wider text-accent">{project.category}</p>
                    <h2 className="mt-2 font-display text-2xl font-bold">{project.title}</h2>
                    {location && <p className="mt-1 text-muted">{location}</p>}
                    <span className="mt-4 inline-flex font-semibold text-accent">Ver proyecto →</span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
