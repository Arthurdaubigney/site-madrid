// Devuelve la zona telefónica del visitante a partir de la región que Vercel deduce de la IP (no se guarda nada).
// Respuesta: { zone: "madrid" | "barcelona" | null }. Sin datos o fuera de España: null (la página muestra los dos teléfonos).
const BARCELONA = new Set(["CB", "PV", "NC", "RI", "LO", "AR", "CT", "VC"]); // Cantabria, País Vasco, Navarra, La Rioja, Aragón, Cataluña, C. Valenciana
const MADRID = new Set(["GA", "AS", "CL", "MD", "CM", "EX", "AN", "MC"]); // Galicia, Asturias, Castilla y León, Madrid, Castilla-La Mancha, Extremadura, Andalucía, Murcia

export default function handler(req, res) {
  const country = String(req.headers["x-vercel-ip-country"] || "").toUpperCase();
  const region = String(req.headers["x-vercel-ip-country-region"] || "").toUpperCase();
  let zone = null;
  if (country === "ES") zone = BARCELONA.has(region) ? "barcelona" : MADRID.has(region) ? "madrid" : null;
  res.setHeader("Cache-Control", "private, no-store");
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.status(200).send(JSON.stringify({ zone }));
}
