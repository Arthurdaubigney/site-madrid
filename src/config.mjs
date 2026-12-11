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
      { label: "Baleares", href: "/tasacion-antiguedades-baleares/" },
      { label: "Canarias", href: "/tasacion-antiguedades-canarias/" },
      { label: "Murcia", href: "/tasacion-antiguedades-murcia/" },
      { label: "Toda España", href: "/tasacion-antiguedades-toda-espana/" },
    ],
  },
  { label: "Herencias", href: "/tasacion-herencias-madrid/" },
  { label: "Quiénes somos", href: "/quienes-somos/" },
];

// Teléfonos de contacto (9 dígitos). Formato español +34 000 000 000; el enlace tel: lleva el prefijo +34.
export const PHONES = ["625201148", "625201448"];
export const phoneText = (n) => `+34 ${n.slice(0, 3)} ${n.slice(3, 6)} ${n.slice(6)}`;
export const phoneHref = (n) => `tel:+34${n}`;

export const CTA = "Solicitar tasación gratuita";
