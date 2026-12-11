// Genera src/data/spain-outline.json (contorno de la España peninsular) a partir de Natural Earth (dominio público) vía world-atlas.
// Uso: node tools/spain-outline.mjs <countries-50m.json>
import { readFileSync, writeFileSync } from "node:fs";
const topo = JSON.parse(readFileSync(process.argv[2], "utf8"));
const { scale, translate } = topo.transform;
const arcs = topo.arcs.map((a) => { let x = 0, y = 0; return a.map(([dx, dy]) => { x += dx; y += dy; return [x * scale[0] + translate[0], y * scale[1] + translate[1]]; }); });
const ring = (idx) => idx.flatMap((i, n) => { const a = i >= 0 ? arcs[i] : [...arcs[~i]].reverse(); return n ? a.slice(1) : a; });
const spain = topo.objects.countries.geometries.find((g) => g.properties.name === "Spain");
const polys = spain.type === "MultiPolygon" ? spain.arcs : [spain.arcs];
const rings = polys.map((p) => ring(p[0]));
const main = rings.sort((a, b) => b.length - a.length)[0]; // la península: el anillo más grande
const dp = (pts, eps) => { if (pts.length < 3) return pts; const [a, b] = [pts[0], pts.at(-1)]; let m = 0, k = 0; for (let i = 1; i < pts.length - 1; i++) { const [x, y] = pts[i]; const d = Math.abs((b[1] - a[1]) * x - (b[0] - a[0]) * y + b[0] * a[1] - b[1] * a[0]) / Math.hypot(b[1] - a[1], b[0] - a[0]); if (d > m) { m = d; k = i; } } return m > eps ? [...dp(pts.slice(0, k + 1), eps).slice(0, -1), ...dp(pts.slice(k), eps)] : [a, b]; };
const h = Math.floor(main.length / 2);
const simp = [...dp(main.slice(0, h + 1), 0.012).slice(0, -1), ...dp(main.slice(h), 0.012)].map(([lon, lat]) => [+lon.toFixed(3), +lat.toFixed(3)]);
console.log(main.length, "→", simp.length);
writeFileSync("src/data/spain-outline.json", JSON.stringify(simp));
