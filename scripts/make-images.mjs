// Genera las versiones optimizadas de las fotos (public/_img, fuera de git)
// y sus tamaños (src/data/image-sizes.json). Corre solo antes de `dev` y `build`.
import { mkdir, readdir, stat, writeFile } from "node:fs/promises";
import { dirname, parse } from "node:path";
import sharp from "sharp";
import widths from "../src/data/image-widths.json" with { type: "json" };

const sizes = {};
for (const file of (await readdir("public/aceros-del-sur", { recursive: true })).sort()) {
  if (!/\.(webp|jpe?g|png)$/.test(file) || file.startsWith("clientes")) continue;
  const input = `public/aceros-del-sur/${file}`;
  const { width, height } = await sharp(input).metadata();
  sizes[`/aceros-del-sur/${file}`] = [width, height];
  const { dir, name } = parse(file);
  for (const w of widths) {
    const out = `public/_img/${dir ? `${dir}/` : ""}${name}-${w}.webp`;
    const done = await stat(out).catch(() => null);
    if (done && done.mtimeMs > (await stat(input)).mtimeMs) continue;
    await mkdir(dirname(out), { recursive: true });
    await sharp(input).resize({ width: w, withoutEnlargement: true }).webp({ quality: 68 }).toFile(out);
  }
}
await writeFile("src/data/image-sizes.json", JSON.stringify(sizes, null, 1) + "\n");
