import type { SiteConfig } from "./types";
import { projects } from "@/data/projects";
import { services } from "@/data/services";

export const acerosDelSur: SiteConfig = {
  brand: {
    name: "Aceros del Sur",
    logoText: "ACEROS DEL SUR",
    tagline: "Montajes Metálicos",
    logo: {
      src: "/aceros-del-sur/logo.webp",
      alt: "Logo de Aceros del Sur",
    },
    favicon: "/aceros-del-sur/logo.webp",
    instagram: {
      handle: "@acerosdelsur",
      url: "https://www.instagram.com/acerosdelsur/",
    },
    linkedin: {
      handle: "Aceros del Sur en LinkedIn",
      url: "https://www.linkedin.com/in/aceros-del-sur-9526b0449/",
    },
    facebook: {
      handle: "Aceros del Sur en Facebook",
      url: "https://www.facebook.com/p/Aceros-Delsur-61595125173896/",
    },
    location: "Trabajamos en todo Uruguay",
    address: {
      street: "Blvr. Artigas 13",
      locality: "Barros Blancos",
      region: "Canelones",
      postalCode: "15500",
      country: "UY",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Aceros+del+Sur+Metalúrgica+Blvr+Artigas+13+Barros+Blancos",
    },
    phone: { display: "093 930 909", href: "tel:+59893930909" },
    email: {
      display: "acerosdelsur04@gmail.com",
      href: "mailto:acerosdelsur04@gmail.com",
    },
  },

  meta: {
    title: "Aceros del Sur | Montajes y estructuras metálicas en Uruguay",
    description:
      "Fabricación y montaje de estructuras metálicas, galpones, techos, tinglados y soluciones para industria y obra civil en todo Uruguay.",
    lang: "es-UY",
  },

  seo: { indexar: false, url: "https://acerosdelsur.uy" },

  theme: {
    background: "#ffffff",
    surface: "#eef2f5",
    surfaceAlt: "#d9e1e8",
    card: "#ffffff",
    border: "#c8d2dc",
    text: "#101820",
    muted: "#536272",
    accent: "#237bb8",
    accentHover: "#195e8d",
    accentLight: "#65b8ec",
    overlay: "#07111f",
    onImage: "#ffffff",
    onAccent: "#ffffff",
    footer: "#07111f",
    onFooter: "#ffffff",
    onFooterMuted: "#b8c6d4",
  },

  whatsapp: {
    number: "59893930909",
    display: "093 930 909",
    buttonLabel: "Solicitá tu cotización",
    floatingAriaLabel: "Solicitá tu cotización por WhatsApp",
    floating: {
      pillLabel: "Hablemos de tu proyecto",
      bubbleText: "",
      bubbleCloseLabel: "Cerrar mensaje",
      bubbleDelaySeconds: 8,
      showAfterScroll: 300,
    },
    messages: {
      general:
        "Hola, vi la página de Aceros del Sur y quiero solicitar una cotización para un proyecto.",
      floating:
        "Hola, vi la página de Aceros del Sur y quiero solicitar una cotización para un proyecto.",
      product:
        "Hola, quiero consultar por un proyecto de {producto}.",
    },
  },

  nav: {
    ariaLabel: "Principal",
    servicios: "Servicios",
    trabajos: "Proyectos",
    nosotros: "Empresa",
    contacto: "Contacto",
    menuOpenLabel: "Abrir menú",
    menuCloseLabel: "Cerrar menú",
  },

  sections: {
    header: true,
    hero: true,
    marquee: true,
    clients: true,
    categories: true,
    gallery: true,
    whyUs: true,
    kpis: false,
    reviews: false,
    contact: true,
    footer: true,
    floatingWhatsapp: true,
  },

  marquee: {
    items: [
      "Montajes metálicos",
      "Proyectos en todo Uruguay",
    ],
    durationSeconds: 60,
  },

  clients: {
    title: "Empresas que confiaron en nosotros",
    durationSeconds: 90,
    items: [
      // Gerdau: el PNG oficial mide 153×55; se muestra a 77×28 (2×) para que se vea nítido en retina.
      { name: "Gerdau", visible: true, logo: { src: "/aceros-del-sur/clientes/gerdau.png", width: 77, height: 28 } },
      // Nestlé: origen de baja resolución (112×109); se muestra chico para no pixelar.
      { name: "Nestlé", visible: true, logo: { src: "/aceros-del-sur/clientes/nestle.png", width: 68, height: 70 } },
      { name: "Bimbo", visible: true, logo: { src: "/aceros-del-sur/clientes/bimbo.png", width: 113, height: 61 } },
      { name: "Disa", visible: true, logo: { src: "/aceros-del-sur/clientes/disa.png", width: 131, height: 53 } },
      { name: "Indorama", visible: true, logo: { src: "/aceros-del-sur/clientes/indorama.png", width: 165, height: 42 } },
      { name: "Asuan", visible: true, logo: { src: "/aceros-del-sur/clientes/asuan.png", width: 199, height: 34 } },
      { name: "Molino Colonia", visible: false },
    ],
  },

  hero: {
    title: "Estructuras que impulsan",
    highlight: "grandes proyectos",
    subtitle:
      "Diseñamos, fabricamos e instalamos estructuras metálicas para industria, agro, logística y obra civil en todo Uruguay.",
    fotos: [
      {
        src: "/aceros-del-sur/aceros-instagram-01.webp",
        alt: "Estructura metálica y cubierta industrial en obra",
      },
      {
        src: "/aceros-del-sur/aceros-instagram-15.webp",
        alt: "Techo curvo de galpón con franjas traslúcidas",
      },
      {
        src: "/aceros-del-sur/aceros-instagram-30.webp",
        alt: "Escalera amarilla con jaula de protección en el taller",
      },
    ],
    intervalSeconds: 5,
    dotLabel: "Ver presentación {n}",
    cta: "Solicitá tu cotización",
    secondaryCta: { label: "Conocé nuestros servicios", href: "#servicios" },
  },

  categories: {
    title: "Soluciones para cada proyecto",
    intro:
      "Desarrollamos soluciones metálicas adaptadas a las necesidades de cada obra, desde la fabricación hasta el montaje final.",
    cardCta: "Consultar proyecto",
    items: [
      { name: "Montajes industriales", description: "Planificación, fabricación y montaje de soluciones metálicas para industria." },
      { name: "Estructuras metálicas", description: "Estructuras funcionales y resistentes para distintos tipos de obra." },
      { name: "Galpones", description: "Soluciones para espacios productivos, logísticos y de almacenamiento." },
      { name: "Techos y tinglados", description: "Cubiertas y estructuras adaptadas a las necesidades de cada proyecto." },
      { name: "Pérgolas y herrería", description: "Trabajos metálicos a medida para espacios residenciales y comerciales." },
      { name: "Agro y logística", description: "Soluciones pensadas para operaciones, circulación y actividad productiva." },
      { name: "Obra civil", description: "Fabricación e instalación para acompañar proyectos de construcción." },
      { name: "Proyectos a medida", description: "Diseñamos junto a cada cliente la solución que necesita su obra." },
    ],
  },

  companyIntro: {
    title: "Soluciones industriales a medida",
    text:
      "En Aceros del Sur brindamos soluciones industriales a medida para proyectos de diferente escala. Contamos con más de 15 años de trayectoria trabajando junto a empresas, constructoras y estudios de arquitectura e ingeniería.",
    highlight: "Más de 15 años de trayectoria",
  },

  servicesPreview: {
    title: "Servicios",
    intro:
      "Soluciones metálicas para proyectos industriales, comerciales y de obra civil.",
    items: services.map((service) => ({
      name: service.title,
      description: service.summary,
      href: `/servicios/${service.slug}`,
      image: service.cardImage ?? service.intro.image,
    })),
  },

  sectors: {
    title: "Experiencia aplicada a distintos entornos",
    intro: "",
    items: [
      { name: "Agroindustria", description: "Estructuras y soluciones para la actividad productiva y sus instalaciones.", icon: "uruguay" },
      { name: "Logística y comercio", description: "Espacios y soportes metálicos para circulación, operación y almacenamiento.", icon: "truck" },
      { name: "Construcción", description: "Fabricación y montaje para acompañar obras de distintas escalas.", icon: "hammer" },
      { name: "Arquitectura e ingeniería", description: "Desarrollo de soluciones a medida en coordinación con cada proyecto.", icon: "ruler" },
    ],
  },

  featuredProjects: {
    title: "Proyectos destacados",
    intro: "Una muestra visual de las soluciones que podemos desarrollar para distintos tipos de obra.",
    background: {
      src: "/aceros-del-sur/aceros-instagram-01.webp",
      alt: "Estructura metálica y cubierta industrial en obra",
    },
    // Proyectos que se muestran en la home, en este orden (el resto está en /proyectos)
    items: ["galpon-industrial-gerdau", "marquesina-asuan", "paneles-alta-presion"]
      .map((slug) => projects.find((project) => project.slug === slug))
      .filter((project) => project !== undefined)
      .map((project) => ({
      name: project.title,
      type: project.category,
      href: `/proyectos/${project.slug}`,
      image: project.coverImage,
      position: project.coverPosition,
    })),
  },

  faq: {
    title: "Preguntas frecuentes",
    items: [
      {
        question: "Cómo se prepara el presupuesto de un proyecto?",
        answer:
          "Se evalúan las medidas, los materiales, la complejidad, la ubicación, la fabricación y las condiciones del montaje.",
      },
      {
        question: "Es necesario realizar una visita técnica?",
        answer:
          "Depende del proyecto. En algunos casos alcanza con planos y medidas; en otros es necesario visitar la obra antes de cotizar.",
      },
      {
        question: "Cuánto demora la fabricación y el montaje?",
        answer:
          "Los plazos se determinan luego de evaluar el alcance, los materiales y las condiciones de ejecución.",
      },
      {
        question: "Qué incluye la cotización?",
        answer:
          "La propuesta detalla el alcance del trabajo, los materiales, la fabricación, el montaje y cualquier condición particular del proyecto.",
      },
      {
        question: "Cómo se inicia un proyecto con Aceros del Sur?",
        answer:
          "El primer paso es enviar planos, medidas, fotografías, ubicación y una descripción de la necesidad para realizar una evaluación inicial.",
      },
    ],
  },

  gallery: {
    title: "Proyectos y montajes",
    intro:
      "Conocé algunos de los trabajos desarrollados por Aceros del Sur para industria, agro, logística y obra civil.",
    items: [],
  },

  whyUs: {
    title: "Del taller a la obra",
    intro:
      "Acompañamos cada proyecto desde la fabricación de las piezas hasta su instalación, buscando soluciones sólidas, funcionales y adaptadas a cada necesidad.",
    items: [
      { icon: "hammer", title: "Fabricación e instalación", text: "Coordinamos el proceso completo para llevar cada solución desde el taller hasta la obra." },
      { icon: "ruler", title: "Soluciones a medida", text: "Desarrollamos cada propuesta según las condiciones y necesidades de cada proyecto." },
      { icon: "uruguay", title: "Cobertura en todo Uruguay", text: "Trabajamos con clientes y proyectos en distintos puntos del país." },
    ],
  },

  kpisIntro: "",
  kpis: [],
  reviews: [],
  reviewsUrl: null,
  reviewsSection: {
    title: "",
    exampleLabel: "",
    prevLabel: "Reseñas anteriores",
    nextLabel: "Reseñas siguientes",
    moreLabel: "",
    starsLabel: "{n} de 5 estrellas",
  },

  contact: {
    title: "Contanos sobre tu proyecto",
    text: "Escribinos y contanos qué necesitás. Te asesoramos para encontrar una solución adaptada a tu obra.",
    foto: {
      src: "/aceros-del-sur/aceros-instagram-15.webp",
      alt: "Techo curvo de galpón con franjas traslúcidas",
      position: "center",
    },
    form: {
      nameLabel: "Nombre",
      messageLabel: "¿Qué proyecto tenés en mente?",
      messagePlaceholder: "Ej: estructura metálica para un galpón logístico",
      submit: "Enviar consulta por WhatsApp",
      requiredError: "Completá este campo",
      messageTemplate:
        "Hola, soy {nombre}. Quiero consultar por el siguiente proyecto: {mensaje}",
    },
  },

  footer: {
    text: "Montajes metálicos industriales, fabricación e instalación a medida.",
    contactTitle: "Contacto",
    copyright: "© {year} {name}",
    shipping: "Trabajamos en todo Uruguay",
  },
};
