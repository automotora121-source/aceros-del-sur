import type { IconName, Img } from "@/config/types";

export type Project = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  description: string;
  coverImage: Img;
  /** object-position CSS de la portada (ej. "center 70%") */
  coverPosition?: string;
  introTitle: string;
  introParagraphs: string[];
  introImage: Img;
  workTitle: string;
  workParagraphs: string[];
  workImage: Img;
  details: { label: string; value: string; icon: IconName }[];
  scopeItems?: { title: string; description?: string; icon: IconName }[];
  gallery: Img[];
  metadata: { title: string; description: string };
};

const image = (src: string, alt: string, position?: string): Img => ({ src, alt, position });

export const projects: Project[] = [
  {
    slug: "marquesina-asuan",
    title: "Marquesina para Asuan",
    category: "Montaje",
    summary: "Montaje de una marquesina de estructura galvanizada y aluminio perforado azul en el edificio de Asuan.",
    description: "Montaje de una marquesina de estructura galvanizada y aluminio perforado azul en el edificio de Asuan.",
    coverImage: image("/aceros-del-sur/proyectos/asuan/asuan-01-portada.webp", "Marquesina de aluminio perforado azul sobre fachada vidriada"),
    introTitle: "Sobre el proyecto",
    introParagraphs: [
      "Montamos la marquesina que define la fachada del edificio de Asuan, empresa dedicada a maquinaria para la industria alimenticia.",
      "Trabajamos en altura, con plataforma elevadora, para darle al edificio un frente azul que envuelve el vidriado y resalta contra el cielo.",
    ],
    introImage: image("/aceros-del-sur/proyectos/asuan/asuan-02-fachada.webp", "Vista general de la marquesina en el edificio de Asuan"),
    workTitle: "El trabajo realizado",
    workParagraphs: [
      "La estructura es de acero galvanizado, elegido por su durabilidad a la intemperie. La montamos en ángulo sobre el frente vidriado y la continuamos en el lateral del edificio.",
      "La revestimos con placas de aluminio perforado en color azul, que le dan identidad a la fachada y dejan pasar la luz.",
    ],
    workImage: image("/aceros-del-sur/proyectos/asuan/asuan-03-estructura.webp", "Estructura galvanizada de la marquesina durante el montaje"),
    details: [
      { label: "Cliente", value: "Asuan", icon: "factory" },
      { label: "Ubicación", value: "Montevideo", icon: "compass" },
      { label: "Tipo de trabajo", value: "Montaje", icon: "hammer" },
      { label: "Estructura", value: "Acero galvanizado con placas de aluminio perforado", icon: "building" },
    ],
    scopeItems: [
      { title: "Montaje de la estructura galvanizada", icon: "hammer" },
      { title: "Colocación de placas de aluminio perforado", icon: "ruler" },
      { title: "Trabajo en altura con plataforma elevadora", icon: "shield" },
    ],
    gallery: [],
    metadata: {
      title: "Marquesina para Asuan | Aceros del Sur",
      description: "Montaje de una marquesina de estructura galvanizada y aluminio perforado azul en el edificio de Asuan.",
    },
  },
  {
    slug: "galpon-industrial-gerdau",
    title: "Galpón industrial para Gerdau",
    category: "Fabricación y montaje",
    summary: "Fabricación y montaje de un galpón de alma llena en la planta de Gerdau en Montevideo.",
    description: "Fabricación y montaje de un galpón de alma llena en la planta de Gerdau en Montevideo.",
    coverImage: image("/aceros-del-sur/proyectos/gerdau/gerdau-01-portada.webp", "Estructura metálica azul en montaje en la planta de Gerdau"),
    coverPosition: "center 92%",
    introTitle: "Sobre el proyecto",
    introParagraphs: [
      "Fabricamos y montamos este galpón dentro de una planta siderúrgica en Montevideo, rodeado de equipos industriales de gran porte.",
      "Levantamos las columnas azules junto al muro de bloque y, con plataforma elevadora, fuimos sumando las vigas al lado de las instalaciones de la planta.",
    ],
    introImage: image("/aceros-del-sur/proyectos/gerdau/gerdau-02-montaje.webp", "Columnas y vigas montadas sobre muro de bloque"),
    workTitle: "El trabajo realizado",
    workParagraphs: [
      "Resolvimos la estructura con pórticos de alma llena, que dejan el interior libre de columnas intermedias. Abulonamos las uniones y arriostramos techo y laterales para darle rigidez al conjunto.",
      "El cerramiento combina una base de muro de bloque con chapa, y suma franjas traslúcidas para aprovechar la luz natural.",
    ],
    workImage: image("/aceros-del-sur/proyectos/gerdau/gerdau-03-techo.webp", "Detalle de vigas y arriostramientos del techo"),
    details: [
      { label: "Cliente", value: "Gerdau", icon: "factory" },
      { label: "Ubicación", value: "Montevideo", icon: "compass" },
      { label: "Tipo de trabajo", value: "Fabricación y montaje", icon: "hammer" },
      { label: "Estructura", value: "Galpón de alma llena", icon: "building" },
    ],
    scopeItems: [
      { title: "Fabricación de columnas y vigas de alma llena", icon: "ruler" },
      { title: "Montaje de la estructura en planta", icon: "hammer" },
      { title: "Arriostramientos de techo y laterales", icon: "shield" },
      { title: "Cerramiento de chapa con franjas traslúcidas", icon: "home" },
    ],
    gallery: [],
    metadata: {
      title: "Galpón industrial para Gerdau | Aceros del Sur",
      description: "Fabricación y montaje de un galpón de alma llena en la planta de Gerdau en Montevideo.",
    },
  },
  {
    slug: "galpon-industrial-mercedes",
    title: "Galpón industrial en Mercedes",
    category: "Montaje de estructura y cubierta",
    summary: "Montaje de la estructura y la cubierta de un galpón industrial de gran porte en Mercedes, Soriano.",
    description: "Montamos este galpón industrial de gran porte en Mercedes, Soriano, desde la estructura hasta la cubierta.",
    coverImage: image("/aceros-del-sur/proyectos/mercedes/mercedes-01-portada.webp", "Dos grúas izando un pórtico del galpón"),
    introTitle: "Sobre el proyecto",
    introParagraphs: [
      "Montamos este galpón industrial de gran porte en Mercedes, Soriano, desde la estructura hasta la cubierta, en un predio abierto rodeado de campo.",
      "Izamos los pórticos de alma llena con dos grúas trabajando en conjunto y, sobre ellos, colocamos las correas y los arriostramientos del techo.",
    ],
    introImage: image("/aceros-del-sur/proyectos/mercedes/mercedes-02-estructura.webp", "Pórticos y correas del galpón durante el montaje"),
    workTitle: "Una cubierta pensada para durar",
    workParagraphs: [
      "Cerramos el galpón con cubierta de chapa, colocada sobre las correas y alineada a lo largo de toda la nave.",
      "El resultado es un techo continuo y prolijo, que protege el espacio de trabajo y queda listo para el uso diario de la operación.",
    ],
    workImage: image("/aceros-del-sur/proyectos/mercedes/mercedes-03-cubierta.jpg", "Cubierta de chapa terminada con vista al campo", "center 72%"),
    details: [
      { label: "Ubicación", value: "Mercedes, Soriano", icon: "compass" },
      { label: "Tipo de trabajo", value: "Montaje de estructura y cubierta", icon: "hammer" },
      { label: "Estructura", value: "Pórticos de alma llena", icon: "building" },
      { label: "Cubierta", value: "Chapa", icon: "home" },
    ],
    scopeItems: [
      { title: "Izaje de pórticos con dos grúas", icon: "truck" },
      { title: "Montaje de pórticos de alma llena", icon: "hammer" },
      { title: "Colocación de correas y arriostramientos", icon: "shield" },
      { title: "Cubierta de chapa", icon: "home" },
    ],
    gallery: [],
    metadata: {
      title: "Galpón industrial en Mercedes | Aceros del Sur",
      description: "Montaje de la estructura y la cubierta de un galpón industrial de gran porte en Mercedes, Soriano.",
    },
  },
  {
    slug: "paneles-alta-presion",
    title: "Paneles de cañería de alta presión",
    category: "Fabricación en taller",
    summary: "Fabricación en taller de paneles de cañería de alta presión, con soldadura de codos y bridas.",
    description: "Fabricación en taller de paneles de cañería de alta presión, con soldadura de codos y bridas.",
    coverImage: image("/aceros-del-sur/proyectos/caneria/caneria-01-portada.webp", "Panel de cañería de acero al carbono en armado en el taller"),
    introTitle: "Sobre el proyecto",
    introParagraphs: [
      "Fabricamos en nuestro taller paneles de cañería de alta presión, armados tramo a tramo con codos soldados y montados sobre su bastidor.",
    ],
    introImage: image("/aceros-del-sur/proyectos/caneria/caneria-02-serpentin.webp", "Panel con codos soldados sobre su bastidor"),
    workTitle: "El trabajo realizado",
    workParagraphs: [
      "Cortamos, presentamos y soldamos cada tramo y cada codo para lograr un recorrido continuo y parejo. En las bridas hicimos soldaduras de terminación prolija, con un cordón uniforme en todo el perímetro, como exige una instalación que trabaja a presión.",
      "Trabajamos tanto en acero al carbono como en inoxidable, según lo que pida cada instalación.",
    ],
    workImage: image("/aceros-del-sur/proyectos/caneria/caneria-03-brida.webp", "Soldadura de cañería sobre brida", "center 42%"),
    details: [
      { label: "Tipo de trabajo", value: "Fabricación en taller", icon: "hammer" },
      { label: "Material", value: "Acero al carbono e inoxidable", icon: "settings" },
    ],
    scopeItems: [
      { title: "Corte y preparación de cañería", icon: "ruler" },
      { title: "Soldadura de codos y tramos", icon: "flame" },
      { title: "Soldadura de bridas", icon: "flame" },
      { title: "Armado de paneles sobre bastidor", icon: "hammer" },
    ],
    gallery: [
      image("/aceros-del-sur/proyectos/caneria/caneria-01-portada.webp", "Panel de cañería de acero al carbono en armado en el taller"),
      image("/aceros-del-sur/proyectos/caneria/caneria-02-serpentin.webp", "Panel con codos soldados sobre su bastidor"),
      image("/aceros-del-sur/proyectos/caneria/caneria-04-soldadura.webp", "Detalle del cordón de soldadura en una brida", "center 40%"),
      image("/aceros-del-sur/proyectos/caneria/caneria-05-taller.webp", "Caño de acero en la morsa y brida preparada para soldar en el banco del taller", "center 45%"),
    ],
    metadata: {
      title: "Paneles de cañería de alta presión | Aceros del Sur",
      description: "Fabricación en taller de paneles de cañería de alta presión, con soldadura de codos y bridas.",
    },
  },
];

export const PROJECTS_PER_PAGE = 6;
export const projectPageCount = () => Math.max(1, Math.ceil(projects.length / PROJECTS_PER_PAGE));
export const projectsPath = (page: number) => (page <= 1 ? "/proyectos" : `/proyectos/pagina/${page}`);

export const getProject = (slug: string) => projects.find((project) => project.slug === slug);
