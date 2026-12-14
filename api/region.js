// Devuelve la zona telefónica del visitante a partir de la región que Vercel deduce de la IP (no se guarda nada).
// Respuesta: { zone: "madrid" | "barcelona" | null }. Sin datos o fuera de España: null (la página muestra los dos teléfonos).
// Reparto según el mapa del titular: Barcelona = zona roja; Madrid = zona azul.
// Se admiten códigos de comunidad autónoma (p. ej. «CT») y de provincia (p. ej. «B»), según lo que devuelva la geolocalización.
const BARCELONA = new Set([
  "CB", "PV", "NC", "RI", "AR", "CT", "VC", // comunidades: Cantabria, País Vasco, Navarra, La Rioja, Aragón, Cataluña, C. Valenciana
  "S", "BI", "SS", "VI", "NA", "LO", "Z", "HU", "TE", "B", "GI", "L", "T", "V", "A", "CS", // provincias
]);
const MADRID = new Set([
  "GA", "AS", "CL", "MD", "CM", "EX", "AN", "MC", // comunidades: Galicia, Asturias, Castilla y León, Madrid, Castilla-La Mancha, Extremadura, Andalucía, Murcia
  "C", "LU", "OR", "PO", "O", "LE", "ZA", "SA", "VA", "P", "BU", "SG", "AV", "SO", "M", "TO", "CR", "CU", "GU", "AB", "BA", "CC", "AL", "CA", "CO", "GR", "H", "J", "MA", "SE", "MU", // provincias
]);

export function zoneFor(country, region) {
  if (String(country).toUpperCase() !== "ES") return null;
  const r = String(region || "").toUpperCase();
  return BARCELONA.has(r) ? "barcelona" : MADRID.has(r) ? "madrid" : null;
}

export default function handler(req, res) {
  const zone = zoneFor(req.headers["x-vercel-ip-country"], req.headers["x-vercel-ip-country-region"]);
  res.setHeader("Cache-Control", "private, no-store");
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.status(200).send(JSON.stringify({ zone }));
}
