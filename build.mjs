// Generador del sitio estático: ensambla páginas, estilos, scripts, sitemap y robots en dist/.
import { mkdirSync, rmSync, writeFileSync, readFileSync, cpSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { createHash } from "node:crypto";
import { execSync } from "node:child_process";
import { SITE, TALLY_FORM_ID } from "./src/config.mjs";
import { renderPage } from "./src/layout.mjs";
import home from "./src/pages/home.mjs";
import services from "./src/pages/services.mjs";
import categories from "./src/pages/categories.mjs";
import categoriesExtra from "./src/pages/categories-extra.mjs";
import zonas from "./src/pages/zonas.mjs";
import zones from "./src/pages/zones.mjs";
import info from "./src/pages/info.mjs";

const root = dirname(new URL(import.meta.url).pathname);
const dist = join(root, "dist");
const pages = [...home, ...services, ...categories, ...categoriesExtra, ...zonas, ...zones, ...info];

rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });
if (existsSync(join(root, "public"))) cpSync(join(root, "public"), dist, { recursive: true });

// CSS: se incrusta en cada página (sin petición que bloquee el render) tras una minificación sencilla.
const css = readFileSync(join(root, "src/styles/main.css"), "utf8")
  .replace(/\/\*[\s\S]*?\*\//g, "")
  .replace(/\s+/g, " ")
  .replace(/\s*([{};,>])\s*/g, "$1")
  .replace(/;}/g, "}")
  .trim();

mkdirSync(join(dist, "assets"), { recursive: true });
const js = readFileSync(join(root, "src/scripts/main.js"), "utf8");
// El nombre del script lleva su huella: cada versión tiene una URL nueva y ningún navegador conserva una antigua.
const jsHash = createHash("sha1").update(js).digest("hex").slice(0, 8);
const jsPath = `/assets/main.${jsHash}.js`;
writeFileSync(join(dist, jsPath), js);

const write = (rel, content) => {
  const f = join(dist, rel);
  mkdirSync(dirname(f), { recursive: true });
  writeFileSync(f, content);
};

const problems = [];
for (const p of pages) {
  const rel = p.path === "/" ? "index.html" : join(p.path, "index.html");
  write(rel, renderPage(p, css, jsPath));
  const t = p.title.length, d = p.description.length;
  if (t < 50 || t > 62) problems.push(`título ${t} car.: ${p.path}`);
  if (d < 140 || d > 158) problems.push(`descripción ${d} car.: ${p.path}`);
}

// Controles de calidad: duplicados, palabras prohibidas y parecido entre páginas de zona (doorway pages).
{
  const dup = (key, get) => { const seen = new Map(); for (const p of pages) { const v = get(p); if (!v) continue; if (seen.has(v)) problems.push(`${key} duplicado: ${p.path} y ${seen.get(v)}`); else seen.set(v, p.path); } };
  dup("título", (p) => p.title);
  dup("descripción", (p) => p.description);
  dup("H1", (p) => (p.hero?.h1 || "").replace(/<[^>]+>/g, ""));
  const banned = /despacho|\bsede\b|\btienda\b|\blocal\b|visítenos|a domicilio|su casa|vamos a su|perit|experto|especialista|tasador|riguroso|fiable|galería|gabinete|cita previa|francia|valoración orientativa|horquilla/i;
  for (const p of pages) {
    if (/^\/(aviso-legal|politica-de-)/.test(p.path)) continue;
    const text = renderPage(p, "", jsPath).replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, " ").replace(/<[^>]+>/g, " ");
    const m = text.match(banned);
    if (m) problems.push(`palabra no permitida «${m[0]}» en ${p.path}`);
    // «vaciado» solo en su página y en el cuerpo de herencias; nunca en títulos, H1 o descripciones de otras páginas, ni en las zonas.
    const head = `${p.title} ${p.description} ${p.hero?.h1 || ""}`;
    if (/vaciado/i.test(head) && p.path !== "/vaciado-de-pisos-con-compra/") problems.push(`«vaciado» en título/H1/descripción: ${p.path}`);
    if (/vaciado/i.test(JSON.stringify([p.blocks, p.faq])) && !["/tasacion-herencias-madrid/", "/vaciado-de-pisos-con-compra/"].includes(p.path)) problems.push(`«vaciado» en el cuerpo de ${p.path}`);
  }
  // Parecido entre zonas: porcentaje de frases de 5 palabras compartidas.
  const zonePages = pages.filter((p) => /^\/tasacion-antiguedades-/.test(p.path) && p.path !== "/tasacion-antiguedades-madrid/" && p.path !== "/tasacion-antiguedades-toda-espana/");
  const strs = (v) => (typeof v === "string" ? [v] : Array.isArray(v) ? v.flatMap(strs) : v && typeof v === "object" ? Object.entries(v).filter(([k]) => !["t", "href", "img", "ratio", "side", "alt", "id", "path", "label", "more"].includes(k)).flatMap(([, x]) => strs(x)) : []);
  const grams = (p) => { const t = strs([p.hero, p.blocks.filter((b) => b.t !== "links" && b.t !== "steps"), p.faq]).join(" ").replace(/<[^>]+>/g, " ").toLowerCase().replace(/[^\p{L}\s]/gu, " ").split(/\s+/).filter(Boolean); const g = new Set(); for (let i = 0; i + 5 <= t.length; i++) g.add(t.slice(i, i + 5).join(" ")); return g; };
  const G = zonePages.map(grams);
  for (let i = 0; i < G.length; i++) for (let j = i + 1; j < G.length; j++) { let c = 0; for (const x of G[i]) if (G[j].has(x)) c++; const sim = c / Math.min(G[i].size, G[j].size); if (sim > 0.1) problems.push(`zonas parecidas ${(sim * 100).toFixed(0)} %: ${zonePages[i].path} y ${zonePages[j].path}`); }
}

// 404
write("404.html", renderPage({
  path: "/404.html", title: "Página no encontrada | Grupo Anticuarios", description: "La página que busca no existe. Vuelva al inicio de Grupo Anticuarios, anticuarios en toda España.",
  noindex: true, form: false, bare: true, crumbs: [], hero: { img: "goya-maria-luisa" },
  blocks: [{ t: "doc", h1: "Página no encontrada", sections: [["Esta dirección no existe", '<p>Puede que el enlace haya cambiado. Vuelva al <a href="/">inicio</a> o <a href="/contacto/#formulario">solicite una tasación gratuita</a>.</p>']] }],
}, css, jsPath));

// sitemap + robots + favicon
const urls = pages.filter((p) => !p.noindex).map((p) => `<url><loc>${SITE.url}${p.path}</loc><changefreq>monthly</changefreq><priority>${p.path === "/" ? "1.0" : p.path.split("/").length > 4 ? "0.6" : "0.8"}</priority></url>`).join("");
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>\n`);
write("robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${SITE.url}/sitemap.xml\n`);
write("favicon.svg", `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 34 40"><rect width="34" height="40" fill="#f8f1e4"/><g fill="none" stroke="#7a1e2c"><path d="M3 39V16a14 14 0 0 1 28 0v23" stroke-width="2"/><circle cx="17" cy="25" r="6.4" stroke-width="2.2"/></g><path d="M7.5 39V17a9.5 9.5 0 0 1 19 0v22" fill="none" stroke="#a8782a" stroke-width="1.2"/><circle cx="17" cy="12" r="2" fill="#a8782a"/></svg>`);

// Marca de versión: /version.txt indica qué commit y qué hora corresponden al sitio publicado.
let sha = process.env.VERCEL_GIT_COMMIT_SHA || "";
if (!sha) { try { sha = execSync("git rev-parse HEAD", { cwd: root }).toString().trim(); } catch { sha = "desconocido"; } }
write("version.txt", `commit ${sha.slice(0, 7)}\ncompilado ${new Date().toISOString()}\npaginas ${pages.length}\n`);

if (!/^https:\/\/www\.grupo-anticuarios\.es$/.test(SITE.url)) console.warn(`⚠ SITE.url es ${SITE.url}: la dirección oficial es https://www.grupo-anticuarios.es`);
console.log(`✔ ${pages.length} páginas generadas en dist/ · Tally: ${TALLY_FORM_ID ? "configurado" : "pendiente (tarjeta de contacto)"}`);
if (problems.length) console.log("⚠ SEO:\n  " + problems.join("\n  "));
