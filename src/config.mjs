// Configuración central del sitio. Todo lo que el cliente debe completar vive aquí.

export const SITE = {
  brand: "Grupo Anticuarios",
  short: "Grupo Anticuarios",
  // Dirección oficial del sitio (canonical, sitemap, Open Graph, Schema.org). No usar nunca la URL *.vercel.app.
  url: (process.env.SITE_URL || "https://www.grupo-anticuarios.es").replace(/\/$/, ""),
  lang: "es-ES",
  locality: "Madrid",
  region: "Comunidad de Madrid",
  country: "ES",
  // Correo de reserva que usa el módulo de contacto mientras no haya formulario Tally.
  email: "contacto@grupo-anticuarios.es",
  year: new Date().getFullYear(),
};

// ── Formulario Tally ───────────────────────────────────────────────────────
// Pegue aquí el ID de su formulario (la parte final de https://tally.so/r/XXXXXX)
// o compile con:  TALLY_FORM_ID=XXXXXX npm run build
export const TALLY_FORM_ID = process.env.TALLY_FORM_ID || "PRzLpb";

// ── Etiqueta de Google Ads (gtag.js) ───────────────────────────────────────
// Solo se carga si el visitante acepta la categoría «Publicidad» del aviso de cookies.
export const GOOGLE_ADS_ID = process.env.GOOGLE_ADS_ID || "AW-18503417665";

// ── Datos legales (Aviso legal, LSSI) ──────────────────────────────────────
// Estos datos aparecen ÚNICAMENTE en /aviso-legal/ (el correo, en ningún otro sitio de la web).
// Los campos vacíos no se muestran. Datos del titular tomados del registro de empresas francés.
export const LEGAL = {
  titular: "François Secula",
  forma: "empresario individual (entrepreneur individuel)",
  siren: "529 601 486",
  siret: "529 601 486 00010",
  iva: "FR51529601486",
  sede: "21 rue du Docteur Tassin, 21200 Beaune (Francia)",
  hosting: "Vercel Inc.",
  hostingUrl: "https://vercel.com",
  hostingAddress: "440 N Barranca Avenue #4133, Covina, CA 91723, Estados Unidos",
  email: "francoisseculapub@gmail.com",
};

export const NAV = [
  { label: "Tasación", href: "/tasacion-antiguedades-madrid/" },
  {
    label: "Qué compramos",
    href: "/compra-antiguedades-madrid/",
    children: [
      { label: "Muebles antiguos", href: "/compra-antiguedades-madrid/muebles-antiguos/" },
      { label: "Pintura antigua", href: "/compra-antiguedades-madrid/pintura-antigua/" },
      { label: "Plata antigua", href: "/compra-antiguedades-madrid/plata-antigua/" },
      { label: "Bronces y esculturas", href: "/compra-antiguedades-madrid/bronces-y-esculturas/" },
      { label: "Porcelana y cerámica", href: "/compra-antiguedades-madrid/porcelana-y-ceramica/" },
      { label: "Relojes y objetos de arte", href: "/compra-antiguedades-madrid/relojes-y-objetos-de-arte/" },
      { label: "Joyería española", href: "/compra-antiguedades-madrid/joyeria-espanola/" },
      { label: "Monedas españolas", href: "/compra-antiguedades-madrid/monedas-espanolas/" },
      { label: "Pieles y abrigos de piel", href: "/compra-antiguedades-madrid/pieles-y-abrigos-de-piel/" },
    ],
  },
  {
    label: "Dónde trabajamos",
    href: "/donde-trabajamos/",
    cols: true,
    children: [
      { label: "Madrid y Comunidad de Madrid", href: "/tasacion-antiguedades-comunidad-de-madrid/" },
      { label: "Barcelona y Cataluña", href: "/tasacion-antiguedades-barcelona-y-cataluna/" },
      { label: "Valencia y Alicante", href: "/tasacion-antiguedades-valencia-y-alicante/" },
      { label: "Sevilla y Andalucía occidental", href: "/tasacion-antiguedades-sevilla-y-andalucia-occidental/" },
      { label: "Málaga y Costa del Sol", href: "/tasacion-antiguedades-malaga-y-costa-del-sol/" },
      { label: "Bilbao y País Vasco", href: "/tasacion-antiguedades-bilbao-y-pais-vasco/" },
      { label: "Zaragoza y Aragón", href: "/tasacion-antiguedades-zaragoza-y-aragon/" },
      { label: "Galicia", href: "/tasacion-antiguedades-galicia/" },
      { label: "Asturias y Cantabria", href: "/tasacion-antiguedades-asturias-y-cantabria/" },
      { label: "Castilla y León", href: "/tasacion-antiguedades-castilla-y-leon/" },
      { label: "Murcia", href: "/tasacion-antiguedades-murcia/" },
      { label: "Toda España", href: "/tasacion-antiguedades-toda-espana/" },
    ],
  },
  { label: "Herencias", href: "/tasacion-herencias-madrid/" },
];

// Teléfonos de contacto (9 dígitos). Formato español +34 000 000 000; el enlace tel: lleva el prefijo +34.
// Hay dos líneas, repartidas por territorio (según el reparto indicado por el titular):
//   madrid    → Galicia, Asturias, Castilla y León, Madrid, Castilla-La Mancha, Extremadura, Andalucía y Murcia
//   barcelona → Cantabria, País Vasco, Navarra, La Rioja, Aragón, Cataluña y Comunitat Valenciana
// El número de Barcelona puede sobrescribirse con PHONE_BARCELONA al compilar (solo para pruebas).
export const PHONE_ZONES = {
  madrid: { label: "Madrid", number: "600524531", areas: ["Galicia", "Principado de Asturias", "Castilla y León", "Comunidad de Madrid", "Castilla-La Mancha", "Extremadura", "Andalucía", "Región de Murcia"] },
  barcelona: { label: "Barcelona", number: process.env.PHONE_BARCELONA || "600119893", areas: ["Cantabria", "País Vasco", "Navarra", "La Rioja", "Aragón", "Cataluña", "Comunitat Valenciana"] },
};
for (const [k, z] of Object.entries(PHONE_ZONES)) if (!/^[6-9]\d{8}$/.test(z.number)) throw new Error(`Teléfono «${k}» no válido: «${z.number}». Un número español tiene 9 dígitos.`);
export const PHONE_KEYS = Object.keys(PHONE_ZONES);
export const PHONES = PHONE_KEYS.map((k) => PHONE_ZONES[k].number);
export const phoneText = (n) => `+34 ${n.slice(0, 3)} ${n.slice(3, 6)} ${n.slice(6)}`;
export const phoneHref = (n) => `tel:+34${n}`;
// WhatsApp: mismo número que el teléfono de cada territorio (enlace wa.me con un mensaje inicial).
export const WA_TEXT = "Hola, quisiera solicitar la tasación de unas antigüedades.";
export const waHref = (n) => `https://wa.me/34${n}?text=${encodeURIComponent(WA_TEXT)}`;

export const CTA = "Solicitar tasación gratuita";
