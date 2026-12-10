# Aceros del Sur

Sitio web de Aceros del Sur, empresa de fabricación y montaje de estructuras metálicas en Uruguay. Hecho con Next.js 16 (App Router), React 19 y Tailwind CSS 4.

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de producción
npm run lint
```

## Estructura

- `src/config/aceros-del-sur.ts`: textos, contacto, colores, WhatsApp y secciones activas del sitio.
- `src/config/types.ts`: tipos de la configuración.
- `src/data/services.ts` y `src/data/projects.ts`: servicios y proyectos (una página por cada uno).
- `src/app/`: páginas (`/`, `/empresa`, `/servicios/[slug]`, `/proyectos/[slug]`), `sitemap.ts` y `robots.ts`.
- `src/components/`: componentes de las secciones.
- `public/aceros-del-sur/`: logo y fotos.

## SEO

`seo.indexar` en `src/config/aceros-del-sur.ts` controla la indexación. Mientras sea `false`, el sitio envía `noindex` y `robots.txt` bloquea todo. Al publicar, cambiarlo a `true` y definir `NEXT_PUBLIC_SITE_URL` con el dominio real (lo usan el sitemap y `robots.txt`).
