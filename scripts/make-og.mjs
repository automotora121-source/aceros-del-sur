// Genera las imágenes Open Graph (public/og) y los íconos (public/icons).
// Correr después de cambiar la foto principal de un servicio o proyecto:
//   node scripts/make-og.mjs
import { mkdir, stat } from "node:fs/promises";
import sharp from "sharp";
import { projects } from "../src/data/projects.ts";
import { services } from "../src/data/services.ts";

const W = 1200;
const H = 630;

// Altura del recorte: 0 = arriba, 0.5 = centro, 1 = abajo
const focus = { "galpon-industrial-gerdau": 0.92, "estructuras-construcciones-metalicas": 0.35, "mantenimiento-industrial": 0.3 };

async function crop(src, focusY = 0.5) {
  const input = sharp(`public${src}`).rotate();
  const { width, height } = await input.metadata();
  const scale = Math.max(W / width, H / height);
  const w = Math.ceil(width * scale);
  const h = Math.ceil(height * scale);
  const buffer = await input.resize(w, h).toBuffer();
  return sharp(buffer).extract({ left: Math.round((w - W) / 2), top: Math.round((h - H) * focusY), width: W, height: H });
}

async function save(image, out) {
  await image.jpeg({ quality: 80, mozjpeg: true }).toFile(out);
  const { size } = await stat(out);
  console.log(`${out}  ${Math.round(size / 1024)} KB`);
  if (size > 300 * 1024) throw new Error(`${out} pesa más de 300 KB`);
}

await mkdir("public/og/servicios", { recursive: true });
await mkdir("public/og/proyectos", { recursive: true });
await mkdir("public/icons", { recursive: true });

for (const s of services) await save(await crop(s.intro.image.src, focus[s.slug]), `public/og/servicios/${s.slug}.jpg`);
for (const p of projects) await save(await crop(p.coverImage.src, focus[p.slug]), `public/og/proyectos/${p.slug}.jpg`);
await save(await crop("/aceros-del-sur/aceros-instagram-30.webp"), "public/og/empresa.jpg");
// Listado de proyectos: portada del primer proyecto
await save(await crop(projects[0].coverImage.src, focus[projects[0].slug]), "public/og/proyectos.jpg");

// Home: foto de obra + capa oscura + logo + texto
const shield = await sharp("assets/logo-original.png").trim().png().toBuffer();
const logo = await sharp(shield).resize({ height: 300 }).png().toBuffer({ resolveWithObject: true });
const overlay = Buffer.from(`<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <rect width="${W}" height="${H}" fill="#07111f" fill-opacity="0.62"/>
  <text x="600" y="500" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="52" font-weight="700" fill="#ffffff">Aceros del Sur · Montajes metálicos</text>
</svg>`);
const base = await (await crop("/aceros-del-sur/proyectos/mercedes/mercedes-01-portada.webp", 0.3)).toBuffer();
await save(sharp(base).composite([
  { input: overlay },
  { input: logo.data, top: 100, left: Math.round((W - logo.info.width) / 2) },
]), "public/og/home.jpg");

// Íconos. El de Apple lleva fondo blanco porque iOS pinta de negro la transparencia.
for (const [name, size, background] of [
  ["icon-32", 32, { r: 0, g: 0, b: 0, alpha: 0 }],
  ["apple-touch-icon", 180, "#ffffff"],
  ["icon-512", 512, { r: 0, g: 0, b: 0, alpha: 0 }],
]) {
  await sharp(shield)
    .resize(size, size, { fit: "contain", background })
    .flatten(name === "apple-touch-icon" ? { background } : false)
    .png()
    .toFile(`public/icons/${name}.png`);
}
