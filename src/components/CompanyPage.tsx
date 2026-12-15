import { Photo } from "./Photo";
import { Reveal } from "./Reveal";

const images = {
  cover: { src: "/aceros-del-sur/aceros-instagram-30.webp", alt: "Escalera amarilla con jaula de protección en el taller" },
  about: { src: "/aceros-del-sur/aceros-instagram-15.webp", alt: "Techo curvo de galpón con franjas traslúcidas" },
  trajectory: { src: "/aceros-del-sur/aceros-instagram-08.webp", alt: "Gran aro de chapa en armado dentro del taller" },
  work: { src: "/aceros-del-sur/proyectos/gerdau/gerdau-04-interior.webp", alt: "Interior de un galpón con columnas azules y dos operarios trabajando" },
  stripFabrication: { src: "/aceros-del-sur/aceros-instagram-11.webp", alt: "Puerta metálica con manijón de acero" },
  stripAssembly: { src: "/aceros-del-sur/aceros-instagram-13.webp", alt: "Dos operarios en plataforma elevadora junto a una fachada de chapa al atardecer" },
  stripFinished: { src: "/aceros-del-sur/aceros-instagram-16.webp", alt: "Edificio con revestimiento azul y una plataforma elevadora delante" },
};

export function CompanyPage() {
  return (
    <main>
      <section className="relative isolate min-h-[22rem] overflow-hidden bg-footer text-on-footer">
        <Photo hero src={images.cover.src} alt={images.cover.alt} className="-z-20 object-cover" />
        <div className="absolute inset-0 -z-10 bg-[#071a32]/85" />
        <div className="container-site flex min-h-[22rem] items-end py-14 md:py-20">
          <div className="max-w-3xl">
            <h1 className="font-display text-5xl font-bold leading-[0.9] text-on-footer sm:text-7xl">Aceros del Sur</h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-on-footer-muted">Fabricación y montajes metálicos respaldados por más de 15 años de experiencia.</p>
          </div>
        </div>
      </section>

      <section className="container-site grid gap-10 py-16 md:grid-cols-[1fr_1.05fr] md:items-center md:gap-16 md:py-24">
        <Reveal>
          <h2 className="font-display text-4xl font-bold text-ink sm:text-5xl">Soluciones industriales adaptadas a cada proyecto</h2>
          <div className="mt-7 space-y-5 text-lg leading-relaxed text-muted">
            <p>Aceros del Sur es una empresa metalúrgica especializada en fabricación y montajes metálicos para proyectos de pequeño, mediano y gran porte.</p>
            <p>Trabajamos junto a empresas, constructoras y profesionales, desarrollando soluciones adaptadas a las dimensiones, el uso y las condiciones particulares de cada obra.</p>
            <p>Desde Barros Blancos, Canelones, evaluamos proyectos para distintos puntos de Uruguay.</p>
          </div>
        </Reveal>
        <Reveal delay={100} className="relative aspect-[4/3] overflow-hidden rounded-2xl">
          <Photo src={images.about.src} alt={images.about.alt} sizes="(min-width:768px) 50vw, 100vw" className="object-cover" />
        </Reveal>
      </section>

      <section className="bg-surface">
        <div className="container-site grid gap-10 py-16 md:grid-cols-[1.05fr_1fr] md:items-center md:gap-16 md:py-24">
          <Reveal className="relative order-2 aspect-[4/3] overflow-hidden rounded-2xl md:order-1">
            <Photo src={images.trajectory.src} alt={images.trajectory.alt} sizes="(min-width:768px) 50vw, 100vw" className="object-cover" />
          </Reveal>
          <Reveal delay={100} className="order-1 md:order-2">
            <h2 className="font-display text-4xl font-bold text-ink sm:text-5xl">Más de 15 años acompañando proyectos</h2>
            <div className="mt-7 space-y-5 text-lg leading-relaxed text-muted">
              <p>Contamos con más de 15 años de trayectoria participando en proyectos vinculados con la agroindustria, la logística, la construcción y los espacios comerciales.</p>
              <p>Esta experiencia nos permite comprender las necesidades de cada sector y abordar trabajos de diferente escala, desde fabricaciones específicas hasta estructuras y montajes industriales.</p>
              <p>También trabajamos junto a estudios de arquitectura e ingeniería, ejecutando soluciones definidas a partir de planos y documentación técnica.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-footer text-on-footer">
        <div className="container-site grid gap-10 py-16 md:grid-cols-[1fr_1.05fr] md:items-center md:gap-16 md:py-24">
          <Reveal>
            <h2 className="font-display text-4xl font-bold sm:text-5xl">Una solución para cada necesidad</h2>
            <div className="mt-7 space-y-5 text-lg leading-relaxed text-on-footer-muted">
              <p>Cada proyecto se analiza de acuerdo con su alcance, dimensiones y condiciones de ejecución. Podemos trabajar desde una necesidad inicial o a partir de planos y documentación proporcionada por profesionales.</p>
              <p>La propuesta se define considerando la fabricación, las condiciones de la obra y el montaje requerido, buscando una solución coherente con las necesidades reales del proyecto.</p>
            </div>
          </Reveal>
          <Reveal delay={100} className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <Photo src={images.work.src} alt={images.work.alt} sizes="(min-width:768px) 50vw, 100vw" className="object-cover" />
          </Reveal>
        </div>
      </section>

      <section className="container-site grid gap-4 py-16 sm:grid-cols-3 md:py-24" aria-label="Fabricación, montaje y proyectos">
        {[images.stripFabrication, images.stripAssembly, images.stripFinished].map((image) => (
          <div key={image.src} className="relative aspect-[4/3] overflow-hidden rounded-xl">
            <Photo src={image.src} alt={image.alt} sizes="(min-width:640px) 33vw, 100vw" className="object-cover" />
          </div>
        ))}
      </section>
    </main>
  );
}
