import type { IconName, Img } from "@/config/types";

export type Service = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  intro: { paragraphs: string[]; image: Img };
  included: { title: string; description: string; icon: IconName }[];
  sectors: string[];
  editorial: { title: string; paragraphs: string[]; image: Img };
  images: Img[];
  metadata: { title: string; description: string };
};

const image = (src: string, alt: string): Img => ({ src, alt });

export const services: Service[] = [
  {
    slug: "estructuras-construcciones-metalicas",
    title: "Estructuras y construcciones metálicas",
    summary: "Fabricación de estructuras metálicas para proyectos de pequeño, mediano y gran porte.",
    description: "Fabricación de estructuras metálicas para proyectos de pequeño, mediano y gran porte.",
    intro: {
      paragraphs: [
        "Cada estructura parte de las dimensiones, el uso y las condiciones particulares de la obra.",
        "Aceros del Sur desarrolla soluciones para galpones, tinglados, techos, ampliaciones y refuerzos, acompañando las necesidades concretas de cada proyecto.",
      ],
      image: image("/aceros-del-sur/aceros-instagram-15.webp", "Cubierta metálica de galpón industrial"),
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
      image: image("/aceros-del-sur/aceros-instagram-01.webp", "Techo y estructura metálica industrial"),
    },
    images: [
      image("/aceros-del-sur/aceros-instagram-16.webp", "Estructura metálica de cubierta"),
      image("/aceros-del-sur/aceros-instagram-03.webp", "Trabajo de construcción metálica"),
      image("/aceros-del-sur/aceros-instagram-04.webp", "Componentes metálicos en taller"),
      image("/aceros-del-sur/aceros-instagram-05.webp", "Piezas metálicas para construcción"),
      image("/aceros-del-sur/aceros-instagram-07.webp", "Estructura metálica en proceso"),
      image("/aceros-del-sur/aceros-instagram-09.webp", "Instalación metálica industrial"),
    ],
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
      image: image("/aceros-del-sur/aceros-instagram-30.webp", "Estructuras metálicas en proceso de fabricación"),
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
      image: image("/aceros-del-sur/aceros-instagram-22.webp", "Componentes metálicos para montaje"),
    },
    images: [
      image("/aceros-del-sur/aceros-instagram-04.webp", "Componentes metálicos en taller"),
      image("/aceros-del-sur/aceros-instagram-07.webp", "Estructura metálica en proceso"),
      image("/aceros-del-sur/aceros-instagram-09.webp", "Instalación metálica industrial"),
      image("/aceros-del-sur/aceros-instagram-10.webp", "Trabajo de montaje metálico"),
      image("/aceros-del-sur/aceros-instagram-12.webp", "Componentes metálicos en taller"),
      image("/aceros-del-sur/aceros-instagram-13.webp", "Solución metálica en proceso"),
    ],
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
      image: image("/aceros-del-sur/aceros-instagram-04.webp", "Componentes metálicos en taller"),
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
      image: image("/aceros-del-sur/aceros-instagram-30.webp", "Estructuras metálicas en fabricación"),
    },
    images: [
      image("/aceros-del-sur/aceros-instagram-17.webp", "Trabajo metálico en instalación existente"),
      image("/aceros-del-sur/aceros-instagram-12.webp", "Componentes metálicos en taller"),
      image("/aceros-del-sur/aceros-instagram-13.webp", "Solución metálica en proceso"),
      image("/aceros-del-sur/aceros-instagram-14.webp", "Trabajo de fabricación metálica"),
      image("/aceros-del-sur/aceros-instagram-18.webp", "Trabajo metálico en taller"),
      image("/aceros-del-sur/aceros-instagram-20.webp", "Intervención sobre instalación metálica"),
    ],
    metadata: {
      title: "Fabricación a medida | Aceros del Sur",
      description: "Fabricación de piezas, componentes y soluciones metálicas especiales según cada proyecto.",
    },
  },
  {
    slug: "mantenimiento-industrial",
    title: "Mantenimiento industrial",
    summary: "Reparación, modificación y mantenimiento de estructuras e instalaciones metálicas existentes.",
    description: "Reparación, modificación y mantenimiento de estructuras e instalaciones metálicas existentes.",
    intro: {
      paragraphs: [
        "El mantenimiento industrial comienza con una evaluación del estado de las estructuras o instalaciones existentes.",
        "A partir de esa revisión se define una intervención adecuada para resolver reparaciones, refuerzos, modificaciones o necesidades de mantenimiento.",
      ],
      image: image("/aceros-del-sur/aceros-instagram-17.webp", "Trabajo metálico en instalación existente"),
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
      image: image("/aceros-del-sur/aceros-instagram-01.webp", "Estructura metálica industrial"),
    },
    images: [
      image("/aceros-del-sur/aceros-instagram-05.webp", "Piezas metálicas para construcción"),
      image("/aceros-del-sur/aceros-instagram-19.webp", "Trabajo de reparación metálica"),
      image("/aceros-del-sur/aceros-instagram-20.webp", "Intervención sobre instalación metálica"),
      image("/aceros-del-sur/aceros-instagram-21.webp", "Trabajo de soldadura industrial"),
      image("/aceros-del-sur/aceros-instagram-23.webp", "Mantenimiento de estructura metálica"),
      image("/aceros-del-sur/aceros-instagram-25.webp", "Trabajo de mantenimiento metálico"),
      image("/aceros-del-sur/aceros-instagram-26.webp", "Estructura metálica en intervención"),
    ],
    metadata: {
      title: "Mantenimiento industrial | Aceros del Sur",
      description: "Reparaciones, refuerzos, modificaciones, herrería y soldadura para instalaciones existentes.",
    },
  },
];

export const getService = (slug: string) => services.find((service) => service.slug === slug);
