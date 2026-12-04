import type { IconName, Img } from "@/config/types";

export type Project = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  description: string;
  coverImage: Img;
  introTitle: string;
  introParagraphs: string[];
  introImage: Img;
  workTitle: string;
  workParagraphs: string[];
  workImage: Img;
  details: { label: string; value: string; icon: IconName }[];
  scopeItems?: { title: string; description: string; icon: IconName }[];
  gallery: Img[];
  metadata: { title: string; description: string };
};

const image = (src: string, alt: string): Img => ({ src, alt });

export const projects: Project[] = [
  {
    slug: "montaje-estructura-industrial",
    title: "Montaje de estructura industrial",
    category: "Montaje metálico",
    summary: "Referencia general de un montaje de estructura industrial.",
    description: "Esta referencia muestra trabajos y soluciones vinculadas a estructuras metálicas industriales.",
    coverImage: image("/aceros-del-sur/aceros-instagram-08.webp", "Fabricación de estructura metálica en taller"),
    introTitle: "Sobre el proyecto",
    introParagraphs: [
      "Esta referencia corresponde a un trabajo vinculado a la fabricación y el montaje de una estructura metálica industrial.",
      "Las imágenes permiten conocer parte del tipo de solución desarrollada, sin incorporar datos específicos que no están disponibles ni atribuir características que no fueron informadas.",
    ],
    introImage: image("/aceros-del-sur/aceros-instagram-30.webp", "Estructuras metálicas en proceso de fabricación"),
    workTitle: "El trabajo realizado",
    workParagraphs: [
      "El trabajo se relaciona con la preparación de componentes metálicos y su aplicación en un montaje industrial.",
      "El alcance concreto de cada obra se define según la información y las condiciones particulares del proyecto, coordinando las tareas necesarias para su ejecución.",
    ],
    workImage: image("/aceros-del-sur/aceros-instagram-22.webp", "Componentes metálicos para montaje"),
    details: [
      { label: "Categoría", value: "Montaje metálico", icon: "hammer" },
      { label: "Servicio", value: "Montajes industriales", icon: "factory" },
    ],
    gallery: [
      image("/aceros-del-sur/aceros-instagram-06.webp", "Trabajo metálico para montaje"),
      image("/aceros-del-sur/aceros-instagram-07.webp", "Estructura metálica en proceso"),
      image("/aceros-del-sur/aceros-instagram-09.webp", "Instalación metálica industrial"),
    ],
    metadata: {
      title: "Montaje de estructura industrial | Aceros del Sur",
      description: "Referencia de trabajos de montaje y fabricación de estructuras metálicas industriales.",
    },
  },
  {
    slug: "galpon-metalico",
    title: "Construcción de galpón metálico",
    category: "Galpón y tinglado",
    summary: "Referencia general de una solución de galpón metálico.",
    description: "Esta referencia reúne imágenes relacionadas con cubiertas y estructuras para espacios productivos.",
    coverImage: image("/aceros-del-sur/aceros-instagram-15.webp", "Cubierta metálica de galpón industrial"),
    introTitle: "Sobre el proyecto",
    introParagraphs: [
      "Esta referencia reúne imágenes relacionadas con la construcción de un galpón metálico y sus elementos de cubierta.",
      "El tipo de solución se vincula con espacios productivos que requieren estructuras y cubiertas metálicas, adaptadas al uso previsto de cada obra.",
    ],
    introImage: image("/aceros-del-sur/aceros-instagram-01.webp", "Techo y estructura metálica industrial"),
    workTitle: "El trabajo realizado",
    workParagraphs: [
      "Las imágenes muestran una cubierta y una estructura metálica asociadas a este tipo de obra.",
      "La definición del alcance, los materiales y las condiciones de ejecución corresponde a la evaluación de cada proyecto, de acuerdo con la información disponible.",
    ],
    workImage: image("/aceros-del-sur/aceros-instagram-16.webp", "Estructura metálica de cubierta"),
    details: [
      { label: "Categoría", value: "Galpón y tinglado", icon: "building" },
      { label: "Servicio", value: "Estructuras y construcciones metálicas", icon: "shield" },
    ],
    gallery: [
      image("/aceros-del-sur/aceros-instagram-02.webp", "Estructura metálica en obra"),
      image("/aceros-del-sur/aceros-instagram-03.webp", "Trabajo de construcción metálica"),
      image("/aceros-del-sur/aceros-instagram-04.webp", "Componentes metálicos en taller"),
    ],
    metadata: {
      title: "Construcción de galpón metálico | Aceros del Sur",
      description: "Referencia de soluciones metálicas para galpones, tinglados y cubiertas.",
    },
  },
  {
    slug: "techo-industrial",
    title: "Instalación de techo industrial",
    category: "Techo industrial",
    summary: "Referencia general de una instalación de techo industrial.",
    description: "Esta referencia muestra soluciones de cubiertas y estructuras metálicas para espacios industriales.",
    coverImage: image("/aceros-del-sur/aceros-instagram-01.webp", "Techo y estructura metálica industrial"),
    introTitle: "Sobre el proyecto",
    introParagraphs: [
      "Esta referencia muestra una solución de cubierta y estructura metálica para un espacio industrial.",
      "El trabajo responde a la necesidad general de resolver un techo y sus elementos de soporte, considerando la relación entre la cubierta y la estructura.",
    ],
    introImage: image("/aceros-del-sur/aceros-instagram-15.webp", "Cubierta metálica de galpón industrial"),
    workTitle: "El trabajo realizado",
    workParagraphs: [
      "Las fotografías muestran componentes de cubierta y estructuras metálicas vinculadas a este tipo de instalación.",
      "El alcance final de una obra se determina según sus medidas, condiciones y necesidades particulares, sin trasladar conclusiones que no surgen de las imágenes disponibles.",
    ],
    workImage: image("/aceros-del-sur/aceros-instagram-09.webp", "Estructura metálica de cubierta"),
    details: [
      { label: "Categoría", value: "Techo industrial", icon: "home" },
      { label: "Servicio", value: "Estructuras y construcciones metálicas", icon: "ruler" },
    ],
    gallery: [
      image("/aceros-del-sur/aceros-instagram-10.webp", "Trabajo de montaje metálico"),
      image("/aceros-del-sur/aceros-instagram-11.webp", "Piezas metálicas en fabricación"),
      image("/aceros-del-sur/aceros-instagram-12.webp", "Componentes metálicos en taller"),
    ],
    metadata: {
      title: "Instalación de techo industrial | Aceros del Sur",
      description: "Referencia de instalación y fabricación de soluciones para techos industriales.",
    },
  },
];

export const getProject = (slug: string) => projects.find((project) => project.slug === slug);
