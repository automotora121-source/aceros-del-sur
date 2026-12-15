import type { IconName, Img } from "@/config/types";

export type Service = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  intro: { paragraphs: string[]; image: Img };
  /** Foto de la tarjeta de la home; si falta, se usa la principal */
  cardImage?: Img;
  included: { title: string; description: string; icon: IconName }[];
  sectors: string[];
  editorial: { title: string; paragraphs: string[]; image?: Img };
  metadata: { title: string; description: string };
};

const image = (src: string, alt: string, position?: string): Img => ({ src, alt, position });

export const services: Service[] = [
  {
    slug: "estructuras-construcciones-metalicas",
    cardImage: image("/aceros-del-sur/aceros-instagram-16.webp", "Edificio con revestimiento azul y una plataforma elevadora delante"),
    title: "Estructuras y construcciones metálicas",
    summary: "Fabricación de estructuras metálicas para proyectos de pequeño, mediano y gran porte.",
    description: "Fabricación de estructuras metálicas para proyectos de pequeño, mediano y gran porte.",
    intro: {
      paragraphs: [
        "Cada estructura parte de las dimensiones, el uso y las condiciones particulares de la obra.",
        "Aceros del Sur desarrolla soluciones para galpones, tinglados, techos, ampliaciones y refuerzos, acompañando las necesidades concretas de cada proyecto.",
      ],
      image: image("/aceros-del-sur/servicios/4-Galpon-claro.jpg", "Estructura lateral de un galpón con cerramiento de chapa en colocación", "center 30%"),
    },
    included: [
      { title: "Galpones", description: "Estructuras para espacios productivos y de almacenamiento.", icon: "shield" },
      { title: "Tinglados", description: "Soluciones metálicas para cubrir y ampliar espacios.", icon: "ruler" },
      { title: "Techos y cubiertas", description: "Cubiertas adaptadas a las condiciones de cada obra.", icon: "home" },
      { title: "Ampliaciones", description: "Extensiones y nuevas estructuras para obras existentes.", icon: "plus" },
      { title: "Refuerzos estructurales", description: "Intervenciones sobre estructuras según la necesidad del proyecto.", icon: "hammer" },
      { title: "Obra civil", description: "Soluciones metálicas integradas a proyectos de construcción.", icon: "building" },
    ],
    sectors: ["Agroindustria", "Logística y comercio", "Construcción", "Arquitectura e ingeniería"],
    editorial: {
      title: "Una estructura pensada para cada obra",
      paragraphs: [
        "El alcance del trabajo se define a partir de las dimensiones, el uso previsto y las condiciones particulares del proyecto.",
        "La fabricación y el montaje se coordinan de acuerdo con la información disponible y con las necesidades de la obra, para que cada etapa mantenga un alcance claro.",
      ],
      image: image("/aceros-del-sur/aceros-instagram-01.webp", "Cubierta de chapa a medio colocar sobre paredes de ladrillo"),
    },
    metadata: {
      title: "Estructuras y construcciones metálicas | Aceros del Sur",
      description: "Estructuras metálicas, galpones, tinglados, techos y soluciones para obra civil.",
    },
  },
  {
    slug: "montajes-industriales",
    title: "Montajes industriales",
    summary: "Montajes metálicos e instalaciones adaptadas a plantas, depósitos y espacios productivos.",
    description: "Montajes metálicos e instalaciones adaptadas a plantas, depósitos y espacios productivos.",
    intro: {
      paragraphs: [
        "Los montajes industriales requieren considerar las condiciones del lugar, la coordinación de las tareas y el alcance particular de cada obra.",
        "Aceros del Sur trabaja en montajes de estructuras, cañería industrial e instalaciones metálicas para plantas, depósitos y espacios productivos.",
      ],
      image: image("/aceros-del-sur/servicios/5-Estructura-verde.jpg", "Vigas reticuladas verdes con correas montadas junto a un galpón"),
    },
    included: [
      { title: "Montaje de estructuras", description: "Ejecución y coordinación de estructuras en obra.", icon: "hammer" },
      { title: "Cañería industrial", description: "Trabajos de cañería adaptados a cada instalación.", icon: "settings" },
      { title: "Instalaciones metálicas", description: "Componentes metálicos para plantas y espacios productivos.", icon: "factory" },
      { title: "Montajes en obra", description: "Organización del trabajo según las condiciones del lugar.", icon: "truck" },
      { title: "Adaptaciones", description: "Modificaciones y ampliaciones sobre instalaciones existentes.", icon: "arrows" },
      { title: "Coordinación", description: "Evaluación del alcance y las condiciones de ejecución.", icon: "check" },
    ],
    sectors: ["Agroindustria", "Logística y comercio", "Construcción"],
    editorial: {
      title: "Coordinación y ejecución en obra",
      paragraphs: [
        "El montaje se organiza según las condiciones del lugar, la información disponible y la secuencia de trabajo definida para cada proyecto.",
        "Las adaptaciones y ampliaciones se evalúan en función de la instalación existente y del alcance que se busca resolver, contemplando la continuidad del trabajo en obra.",
      ],
      image: image("/aceros-del-sur/aceros-instagram-14.webp", "Dos operarios en plataforma elevadora junto a una fachada de chapa al atardecer", "center 15%"),
    },
    metadata: {
      title: "Montajes industriales | Aceros del Sur",
      description: "Montajes metálicos, cañería industrial e instalaciones a medida en Uruguay.",
    },
  },
  {
    slug: "fabricacion-a-medida",
    title: "Fabricación a medida",
    summary: "Fabricación de piezas, componentes y soluciones especiales según planos o necesidades particulares.",
    description: "Desarrollo de piezas, componentes y soluciones especiales según planos o necesidades particulares.",
    intro: {
      paragraphs: [
        "La fabricación a medida permite resolver piezas, componentes y soluciones especiales que no parten de un modelo estándar.",
        "Aceros del Sur puede trabajar a partir de planos definidos o de una necesidad inicial que requiera evaluación.",
      ],
      image: image("/aceros-del-sur/aceros-instagram-08.webp", "Gran aro de chapa en armado dentro del taller"),
    },
    included: [
      { title: "Fabricación según planos", description: "Desarrollo a partir de documentación definida.", icon: "ruler" },
      { title: "Piezas especiales", description: "Piezas metálicas para necesidades particulares.", icon: "settings" },
      { title: "Componentes metálicos", description: "Fabricación de componentes para distintos proyectos.", icon: "building" },
      { title: "Soluciones personalizadas", description: "Alternativas desarrolladas según cada encargo.", icon: "star" },
      { title: "Arquitectura e ingeniería", description: "Trabajos coordinados con la documentación disponible.", icon: "compass" },
      { title: "Adaptaciones", description: "Modificaciones según medidas y condiciones particulares.", icon: "arrows" },
    ],
    sectors: ["Construcción", "Arquitectura e ingeniería", "Agroindustria", "Logística y comercio"],
    editorial: {
      title: "Fabricación según cada necesidad",
      paragraphs: [
        "Los planos, las medidas y la información disponible permiten definir el alcance de cada pieza o componente.",
        "Cuando el proyecto parte de una necesidad particular, el primer paso es comprender qué debe resolver la fabricación y qué información hace falta para avanzar.",
      ],
      image: image("/aceros-del-sur/aceros-instagram-03.webp", "Calentamiento con soplete de una pieza curva sujeta con prensas"),
    },
    metadata: {
      title: "Fabricación a medida | Aceros del Sur",
      description: "Fabricación de piezas, componentes y soluciones metálicas especiales según cada proyecto.",
    },
  },
  {
    slug: "mantenimiento-industrial",
    cardImage: image("/aceros-del-sur/aceros-instagram-14.webp", "Dos operarios en plataforma elevadora junto a una fachada de chapa al atardecer", "center 14%"),
    title: "Mantenimiento industrial",
    summary: "Reparación, modificación y mantenimiento de estructuras e instalaciones metálicas existentes.",
    description: "Reparación, modificación y mantenimiento de estructuras e instalaciones metálicas existentes.",
    intro: {
      paragraphs: [
        "El mantenimiento industrial comienza con una evaluación del estado de las estructuras o instalaciones existentes.",
        "A partir de esa revisión se define una intervención adecuada para resolver reparaciones, refuerzos, modificaciones o necesidades de mantenimiento.",
      ],
      image: image("/aceros-del-sur/servicios/soldadura-brida.webp", "Cordón de soldadura entre un caño y una brida", "center 20%"),
    },
    included: [
      { title: "Reparaciones", description: "Intervenciones sobre estructuras e instalaciones existentes.", icon: "wrench" },
      { title: "Refuerzos", description: "Trabajos definidos según el estado de cada instalación.", icon: "shield" },
      { title: "Modificaciones", description: "Cambios y adaptaciones para nuevas necesidades.", icon: "arrows" },
      { title: "Herrería industrial", description: "Trabajos metálicos para espacios productivos.", icon: "hammer" },
      { title: "Soldadura", description: "Uniones y reparaciones metálicas específicas.", icon: "flame" },
      { title: "Mantenimiento", description: "Intervenciones preventivas y correctivas.", icon: "clock" },
    ],
    sectors: ["Agroindustria", "Logística y comercio", "Construcción"],
    editorial: {
      title: "Intervenir sobre lo existente",
      paragraphs: [
        "Cada instalación tiene un estado, un uso y unas condiciones particulares que deben ser consideradas antes de intervenir.",
        "Las reparaciones, modificaciones y refuerzos se plantean según la necesidad concreta y el alcance posible del trabajo, priorizando una intervención acorde a la instalación.",
      ],
    },
    metadata: {
      title: "Mantenimiento industrial | Aceros del Sur",
      description: "Reparaciones, refuerzos, modificaciones, herrería y soldadura para instalaciones existentes.",
    },
  },
];

export const getService = (slug: string) => services.find((service) => service.slug === slug);
