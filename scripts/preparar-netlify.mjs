// Prepara dist/ para subirlo a Netlify.
// Copia las imágenes de Strapi a dist/uploads y cambia las rutas.
import { cpSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const strapi = (process.env.STRAPI_URL ?? "http://localhost:1337") + "/uploads/";
cpSync("../a-bordo-cms/public/uploads", "dist/uploads", { recursive: true });

let cambiados = 0;
for (const f of readdirSync("dist", { recursive: true })) {
  if (!/\.(html|css|js|json|xml)$/.test(f)) continue;
  const ruta = join("dist", f);
  const texto = readFileSync(ruta, "utf8");
  if (texto.includes(strapi)) {
    writeFileSync(ruta, texto.replaceAll(strapi, "/uploads/"));
    cambiados++;
  }
}
console.log(`✓ Imágenes copiadas a dist/uploads · ${cambiados} archivo(s) corregido(s)`);
