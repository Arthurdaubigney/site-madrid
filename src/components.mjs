import { SITE, NAV, CTA, TALLY_FORM_ID, GOOGLE_ADS_ID, LEGAL, PHONE_ZONES, PHONE_KEYS, phoneText, phoneHref, waHref } from "./config.mjs";

// Teléfonos de la página que se está generando (cada página de zona usa el de su territorio).
let CUR = { keys: PHONE_KEYS, labels: {} };
export const setPagePhones = (keys, labels = {}) => { CUR = { keys: keys || PHONE_KEYS, labels }; };
const first = () => PHONE_ZONES[CUR.keys[0]].number;
import { readFileSync } from "node:fs";
import { pic, ratioStyle, imageInfo, fitFor, frameRatio } from "./images.mjs";

export const esc = (s = "") => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export const arrow = `<svg class="arrow" width="18" height="12" viewBox="0 0 18 12" fill="none" aria-hidden="true"><path d="M1 6h15M11 1l5 5-5 5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

const mark = `<svg class="mark" width="34" height="40" viewBox="0 0 34 40" fill="none" aria-hidden="true"><path class="mark__out" d="M2 39V16a15 15 0 0 1 30 0v23" stroke="currentColor" stroke-width="2.1"/><path class="mark__in" d="M7 39V17a10 10 0 0 1 20 0v22" stroke-width="1.3"/><circle class="mark__dot" cx="17" cy="12" r="1.9"/><path class="mark__ring" d="M17 14v3" stroke-width="1.5"/><circle class="mark__ring" cx="17" cy="25" r="6.4" stroke-width="1.8"/><path class="mark__dot" d="M17 34.6l2.3 2.3-2.3 2.3-2.3-2.3z"/></svg>`;
/** Botón o enlace de acción. `kind`: primary | secondary */
export function button(label, href, kind = "primary", { arrowIcon = true, extra = "" } = {}) {
  return `<a class="btn btn--${kind}" href="${href}"${extra}>${esc(label)}${arrowIcon ? arrow : ""}</a>`;
}

export function textLink(label, href) {
  return `<a class="link" href="${href}">${esc(label)}${arrow}</a>`;
}

/** Barra fija inferior en móvil: llamar o pedir tasación con un toque. */
export function actionBar(formHref) {
  return `<nav class="actionbar" aria-label="Acciones rápidas">
  <a class="btn btn--secondary" href="${phoneHref(first())}" data-phone-swap>Llamar</a>
  ${waButton("btn btn--secondary actionbar__wa")}
  <a class="btn btn--primary" href="${formHref}">Solicitar tasación</a>
</nav>`;
}

const waIcon = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3a9 9 0 0 0-7.7 13.6L3 21l4.5-1.2A9 9 0 1 0 12 3z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M9 8.5c-.3 1.6.9 3.6 2.3 4.7 1.2 1 2.6 1.6 3.7 1.3l.8-1.2-1.9-1-.8.7c-.9-.3-1.9-1.3-2.2-2.2l.7-.8-1-1.9z" fill="currentColor"/></svg>`;
/** Enlaces a WhatsApp (el mismo número que el teléfono de la zona de la página). */
export const waLinks = () => {
  const many = CUR.keys.length > 1;
  return `<span class="phones wa">${CUR.keys.map((k) => { const n = PHONE_ZONES[k].number; const lab = CUR.labels[k] || PHONE_ZONES[k].label; return `<a data-zone="${k}" href="${waHref(n)}" rel="noopener" aria-label="Contáctenos por WhatsApp${many ? ` (${lab})` : ""} al ${phoneText(n)}">${many ? `<span class="ph-label">${lab}: </span>` : ""}${phoneText(n)}</a>`; }).join('<span data-sep aria-hidden="true"> · </span>')}</span>`;
};
/** Botones «Contáctenos por WhatsApp»: abren el chat con un mensaje ya escrito. Con dos números, uno por territorio (el script deja el de la zona del visitante). */
export const waButtons = () => {
  const many = CUR.keys.length > 1;
  return `<span class="wa-btns">${CUR.keys.map((k) => { const n = PHONE_ZONES[k].number; const lab = CUR.labels[k] || PHONE_ZONES[k].label; return `<a class="btn btn--secondary btn--wa" data-zone="${k}" href="${waHref(n)}" rel="noopener" aria-label="Contáctenos por WhatsApp${many ? ` (${lab})` : ""} al ${phoneText(n)}">${waIcon}<span>Contáctenos por WhatsApp${many ? `<span class="ph-label"> · ${lab}</span>` : ""}</span></a>`; }).join("")}</span>`;
};
export const waButton = (cls) => `<a class="${cls}" href="${waHref(first())}" rel="noopener" aria-label="Contáctenos por WhatsApp" data-wa-swap>${waIcon}</a>`;
export const phoneLinks = (cls = "phones") => {
  const many = CUR.keys.length > 1;
  return `<span class="${cls}">${CUR.keys.map((k) => { const n = PHONE_ZONES[k].number; const lab = CUR.labels[k] || PHONE_ZONES[k].label; return `<a data-zone="${k}" href="${phoneHref(n)}" aria-label="Llamar${many ? ` (${lab})` : ""} al ${phoneText(n)}">${many ? `<span class="ph-label">${lab}: </span>` : ""}${phoneText(n)}</a>`; }).join('<span data-sep aria-hidden="true"> · </span>')}</span>`;
};

// ── Cabecera ───────────────────────────────────────────────────────────────
export function header(current, formHref) {
  const items = NAV.map((n) => {
    const active = current === n.href || (n.children && current.startsWith(n.href));
    const aria = active ? ' aria-current="page"' : "";
    if (!n.children) return `<li><a class="nav__link" href="${n.href}"${aria}>${esc(n.label)}</a></li>`;
    const sub = n.children.map((c) => `<li><a href="${c.href}"${current === c.href ? ' aria-current="page"' : ""}>${esc(c.label)}</a></li>`).join("");
    return `<li class="nav__item has-sub"><a class="nav__link" href="${n.href}"${aria}>${esc(n.label)}<svg width="10" height="6" viewBox="0 0 10 6" fill="none" aria-hidden="true"><path d="m1 1 4 4 4-4" stroke="currentColor" stroke-width="1.3"/></svg></a><ul class="nav__sub${n.cols ? " nav__sub--cols" : ""}">${sub}</ul></li>`;
  }).join("");
  const sheet = NAV.map((n) => `<li><a href="${n.href}">${esc(n.label)}</a></li>`).join("");
  return `<header class="nav" id="top-nav">
  <div class="wrap nav__bar">
    <a class="skip-link" href="#contenido">Saltar al contenido</a>
    <a class="brand" href="/" aria-label="${esc(SITE.brand)}, inicio">${mark}<span class="brand__text"><span class="brand__name">${esc(SITE.short)}</span><span class="brand__sub">Tasación y compra en toda España</span></span></a>
    <nav class="nav__main" aria-label="Principal"><ul>${items}</ul></nav>
    <a class="nav__tel" href="${phoneHref(first())}" aria-label="Llamar al ${phoneText(first())}" data-phone-swap><svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg><span data-t>${phoneText(first())}</span></a>
    <a class="btn btn--primary nav__cta" href="${formHref}">${esc(CTA)}</a>
    <button class="nav__toggle" type="button" aria-expanded="false" aria-controls="menu-movil" aria-label="Abrir el menú"><span></span><span></span></button>
  </div>
  <div class="sheet" id="menu-movil" hidden>
    <nav aria-label="Menú móvil"><ul>${sheet}<li><a href="/quienes-somos/">Quiénes somos</a></li><li><a href="/preguntas-frecuentes/">Preguntas frecuentes</a></li><li><a href="/contacto/">Contacto</a></li></ul></nav>
    <a class="btn btn--primary" href="${formHref}">${esc(CTA)}</a>
    <p class="sheet__tel">Llámenos: ${phoneLinks()}</p>
    <p class="sheet__tel">WhatsApp: ${waLinks()}</p>
  </div>
</header>`;
}

/** Aviso de cookies: Aceptar y Rechazar con el mismo peso visual. Se muestra solo si no hay una elección guardada. */
export function cookieBanner() {
  return `<div class="cookies" id="cookies" role="dialog" aria-modal="false" aria-label="Aviso de cookies" data-ads-id="${esc(GOOGLE_ADS_ID)}" hidden>
  <div class="cookies__box">
    <p class="cookies__text"><strong>Cookies.</strong> Usamos cookies técnicas necesarias. Con su permiso, también cookies de terceros: Tally, que presta el formulario de contacto, y Google Ads, que mide la eficacia de nuestros anuncios. Puede aceptarlas, rechazarlas o elegir cuáles. <a href="/politica-de-cookies/">Más información</a></p>
    <div class="cookies__panel" data-cookie-panel hidden>
      <label class="cookies__opt"><input type="checkbox" checked disabled><span><strong>Necesarias.</strong> Recuerdan su elección sobre las cookies. Siempre activas.</span></label>
      <label class="cookies__opt"><input type="checkbox" data-opt="tally"><span><strong>Formulario de contacto (Tally).</strong> Carga el formulario, un servicio externo que puede instalar sus propias cookies.</span></label>
      <label class="cookies__opt"><input type="checkbox" data-opt="ads"><span><strong>Publicidad (Google Ads).</strong> Mide qué anuncios llevan a nuestra web. Google puede instalar cookies y tratar datos fuera del Espacio Económico Europeo.</span></label>
    </div>
    <div class="cookies__actions">
      <button type="button" class="btn btn--secondary" data-cookie="none">Rechazar todo</button>
      <button type="button" class="btn btn--secondary" data-cookie-config aria-expanded="false">Configurar</button>
      <button type="button" class="btn btn--secondary" data-cookie="all">Aceptar todo</button>
    </div>
  </div>
</div>`;
}

// ── Pie ────────────────────────────────────────────────────────────────────
export function footer() {
  const cats = NAV[1].children.map((c) => `<li><a href="${c.href}">${esc(c.label)}</a></li>`).join("");
  const zones = NAV[2].children.map((c) => `<li><a href="${c.href}">${esc(c.label)}</a></li>`).join("");
  return `<div class="azulejo" aria-hidden="true"></div>
<footer class="foot">
  <div class="wrap">
    <div class="foot__top">
      <div class="foot__brand">
        <a class="brand brand--foot" href="/" aria-label="${esc(SITE.brand)}, inicio">${mark}<span class="brand__text"><span class="brand__name">${esc(SITE.short)}</span><span class="brand__sub">Tasación y compra en toda España</span></span></a>
        <p>Anticuarios en toda España. Tasación y compra de antigüedades y valoración de herencias, con discreción.</p>
        <p class="foot__place">Tasación y compra de antigüedades en toda España.</p>
        <p class="foot__tel">Teléfono: ${phoneLinks()}</p>
        <p class="foot__tel">WhatsApp: ${waLinks()}</p>
      </div>
      <div class="foot__col"><h3>Servicios</h3><ul>
        <li><a href="/tasacion-antiguedades-madrid/">Tasación de antigüedades</a></li>
        <li><a href="/compra-antiguedades-madrid/">Compra de antigüedades</a></li>
        <li><a href="/tasacion-herencias-madrid/">Tasación de herencias</a></li>
        <li><a href="/vaciado-de-pisos-con-compra/">Vaciado de pisos con compra</a></li>
        <li><a href="/donde-vender-antiguedades/">Dónde vender antigüedades</a></li>
        <li><a href="/preguntas-frecuentes/">Preguntas frecuentes</a></li>
        <li><a href="/quienes-somos/">Quiénes somos</a></li>
        <li><a href="/contacto/">Contacto</a></li>
      </ul></div>
      <div class="foot__col"><h3>Qué compramos</h3><ul>${cats}</ul></div>
      <div class="foot__col"><h3><a href="/donde-trabajamos/">Dónde trabajamos</a></h3><ul>${zones}</ul></div>
    </div>
    <div class="foot__legal">
      <span>© ${SITE.year} ${esc(SITE.brand)}</span>
      <a href="/aviso-legal/">Aviso legal</a>
      <a href="/politica-de-privacidad/">Privacidad</a>
      <a href="/politica-de-cookies/">Cookies</a>
      <button type="button" class="foot__cookies" data-cookie-settings>Configurar cookies</button>
      <a class="foot__credit" href="/creditos-fotograficos/">Créditos de las fotografías: Metropolitan Museum of Art (CC0) y Wikimedia Commons</a>
    </div>
  </div>
</footer>`;
}

// ── Formulario Tally (componente reutilizable) ─────────────────────────────
/**
 * Contenedor responsive del formulario Tally.
 * Con TALLY_FORM_ID (src/config.mjs) incrusta el iframe de Tally con carga diferida;
 * sin él muestra una tarjeta de contacto por correo lista para sustituir.
 */
export function tallyForm({ title = "Solicite su <em>tasación gratuita</em>", lead } = {}) {
  const intro =
    lead ||
    "Rellene el formulario y adjunte unas fotografías nítidas de su pieza. Estudiamos su solicitud y, si nos interesa, le contactamos para acordar los siguientes pasos, sin coste ni compromiso.";
  const frame = TALLY_FORM_ID
    ? `<div class="tally" data-tally>
        <div class="tally__gate" data-tally-gate hidden>
          <h3>Formulario de contacto</h3>
          <p>Este formulario lo ofrece Tally, un servicio externo que puede instalar sus propias cookies. Para usarlo, cárguelo con un clic. Si lo prefiere, llámenos: ${phoneLinks()}.</p>
          <p class="actions"><button class="btn btn--primary" type="button" data-tally-load>Cargar el formulario</button><a class="btn btn--secondary" href="/politica-de-cookies/">Política de cookies</a></p>
        </div>
        <iframe hidden data-tally-src="https://tally.so/embed/${esc(TALLY_FORM_ID)}?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1" loading="lazy" width="100%" height="560" scrolling="no" title="Formulario de solicitud de tasación gratuita" frameborder="0" marginheight="0" marginwidth="0"></iframe>
        <noscript><p>Active JavaScript para ver el formulario o escríbanos a <a href="mailto:${SITE.email}">${SITE.email}</a>.</p></noscript>
      </div>`
    : `<div class="tally tally--fallback" data-tally>
        <!-- TALLY: pegue su ID en src/config.mjs (TALLY_FORM_ID) y vuelva a ejecutar "npm run build". -->
        <h3>Escríbanos o llámenos</h3>
        <p>Escríbanos y adjunte unas fotografías nítidas de la pieza: las estudiaremos.</p>
        <a class="btn btn--primary" href="mailto:${SITE.email}?subject=Solicitud%20de%20tasaci%C3%B3n">Enviar solicitud por correo${arrow}</a>
      </div>`;
  return `<section class="sec sec--alt form" id="formulario" aria-labelledby="form-h">
  <div class="wrap grid form__grid">
    <div class="form__intro">
      <h2 id="form-h">${title}</h2>
      <p class="lead">${esc(intro)}</p>
      <ul class="ticks">
        <li>Estudio de su solicitud gratuito y sin compromiso</li>
        <li>Trabajamos en toda España</li>
        <li>Confidencialidad absoluta sobre la pieza y su propietario</li>
      </ul>
      <p class="form__tel">También puede llamarnos: ${phoneLinks()}</p>
      <p class="form__tel form__wa">${waButtons()}</p>
    </div>
    <div class="form__frame">
      <div class="form__notice" role="note">
        <span class="form__notice-icon" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9.2" stroke="currentColor" stroke-width="1.6"/><path d="M12 11v5.2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="12" cy="7.8" r="1.1" fill="currentColor"/></svg></span>
        <p><strong>Un solo formulario por persona.</strong> Puede adjuntar varias fotografías en el mismo formulario: no es necesario enviar uno por cada pieza.</p>
      </div>
      ${frame}
    </div>
  </div>
</section>`;
}

// ── Bloques de contenido ───────────────────────────────────────────────────
const paras = (a = []) => a.map((p) => `<p>${p}</p>`).join("");
const secOpen = (b, extra = "") => `<section class="sec${b.dark ? " sec--dark" : b.alt ? " sec--alt" : ""}${extra}"${b.id ? ` id="${b.id}"` : ""}>`;

const blocks = {
  split(b) {
    const list = b.list ? `<ul class="ticks">${b.list.map((i) => `<li>${i}</li>`).join("")}</ul>` : "";
    const cta = b.cta ? `<p class="actions">${button(b.cta[0], b.cta[1], "secondary")}</p>` : "";
    const ratio = b.ratio || "portrait";
    return `${secOpen(b)}<div class="wrap grid split split--${b.side || "right"}">
      <div class="split__text"><h2>${b.h2}</h2>${paras(b.paras)}${list}${cta}</div>
      <figure class="frame split__media${frameRatio(b.img, 0.78, 1.3) < 1.05 ? " arch" : ""}${b.moment ? " moment" : ""}" style="${ratioStyle(b.img, 0.78, 1.3)}"${b.moment ? " data-moment" : ""}>${pic(b.img, { sizes: "(min-width:1024px) 44vw, 100vw", fit: fitFor(b.img, 0.78, 1.3) })}</figure>
    </div></section>`;
  },

  cards(b) {
    const cols = b.cols || 3;
    const items = b.items.map((i) => {
      const inner = `<div class="card__media frame--${b.cardRatio || "land"}">${pic(i.img, { sizes: `(min-width:1024px) ${Math.round(100 / cols)}vw, 100vw`, fit: "cover" })}</div>
        <div class="card__body"><h3>${i.h3}</h3><p>${i.p}</p>${i.href ? `<span class="link">${esc(i.cta || "Ver más")}${arrow}</span>` : ""}</div>`;
      return i.href ? `<a class="card" href="${i.href}">${inner}</a>` : `<div class="card">${inner}</div>`;
    }).join("");
    return `${secOpen(b)}<div class="wrap"><div class="sec__head"><h2>${b.h2}</h2>${b.intro ? `<p class="lead">${b.intro}</p>` : ""}</div><div class="cards cards--${cols}">${items}</div></div></section>`;
  },

  steps(b) {
    const items = b.items.map((i, n) => `<li class="step"><span class="step__n" aria-hidden="true">${String(n + 1).padStart(2, "0")}</span><h3>${i.h3}</h3><p>${i.p}</p></li>`).join("");
    return `${secOpen({ ...b, dark: b.dark !== false })}<div class="wrap"><div class="sec__head"><h2>${b.h2}</h2>${b.intro ? `<p class="lead">${b.intro}</p>` : ""}</div><ol class="steps steps--${b.items.length}">${items}</ol></div></section>`;
  },

  facts(b) {
    const items = b.items.map((i) => `<div class="fact"><h3>${i.h3}</h3><p>${i.p}</p></div>`).join("");
    return `${secOpen(b)}<div class="wrap"><div class="sec__head"><h2>${b.h2}</h2>${b.intro ? `<p class="lead">${b.intro}</p>` : ""}</div><div class="facts facts--${b.items.length}">${items}</div></div></section>`;
  },

  wall(b) {
    // Filas de altura común: cada foto ocupa un ancho proporcional a su forma, así nada se recorta.
    const n = b.imgs.length;
    const sizes = n === 3 ? [3] : n === 4 ? [2, 2] : n === 5 ? [3, 2] : n === 6 ? [3, 3] : [n];
    let at = 0;
    const rows = sizes.map((k) => {
      const cells = b.imgs.slice(at, at + k).map((s) => {
        const m = imageInfo(s);
        return `<figure class="wall__item" style="--ar:${(m.w / m.h).toFixed(4)}">${pic(s, { sizes: "(min-width:1024px) 45vw, 100vw" })}</figure>`;
      }).join("");
      at += k;
      return `<div class="wall__row">${cells}</div>`;
    }).join("");
    return `${secOpen(b)}<div class="wrap"><div class="sec__head"><h2>${b.h2}</h2>${b.intro ? `<p class="lead">${b.intro}</p>` : ""}</div><div class="wall">${rows}</div></div></section>`;
  },

  prose(b) {
    return `${secOpen(b)}<div class="wrap grid"><div class="prose"><h2>${b.h2}</h2>${paras(b.paras)}${b.list ? `<ul class="ticks">${b.list.map((i) => `<li>${i}</li>`).join("")}</ul>` : ""}</div></div></section>`;
  },

  links(b) {
    const items = b.items.map((i) => `<li><a class="rowlink" href="${i.href}"><span><strong>${i.label}</strong><span>${i.p}</span></span>${arrow}</a></li>`).join("");
    return `${secOpen(b)}<div class="wrap grid"><div class="sec__head"><h2>${b.h2}</h2>${b.intro ? `<p class="lead">${b.intro}</p>` : ""}</div><ul class="rowlinks">${items}</ul></div></section>`;
  },

  places(b) {
    const chips = b.chips.map((c) => `<li>${esc(c)}</li>`).join("") + `<li class="chip--more">${esc(b.more)}</li>`;
    const links = (b.links || []).map(([label, href], i) => button(label, href, i === 0 ? "primary" : "secondary", { arrowIcon: i === 0 })).join("");
    return `${secOpen(b, " places")}<div class="wrap grid"><div class="places__text"><h2>${b.h2}</h2><p class="lead">${b.intro}</p><p class="actions">${links}</p></div><ul class="chips" aria-label="${esc(b.label || "Ciudades en las que trabajamos")}">${chips}</ul></div></section>`;
  },

  map(b) {
    // Proyección equirrectangular escalada por cos(40°): suficiente para un esquema de ciudades.
    const K = 88, cx = 0.766, minLon = -9.4, maxLat = 44, W = 940, H = 780, mx = 60, my = 50;
    const outline = JSON.parse(readFileSync(new URL("./data/spain-outline.json", import.meta.url), "utf8"));
    const d = "M" + outline.map(([lon, lat]) => `${(mx + (lon - minLon) * cx * K).toFixed(1)} ${(my + (maxLat - lat) * K).toFixed(1)}`).join("L") + "Z";
    const pts = b.cities.map((c) => {
      const x = mx + (c.lon - minLon) * cx * K, y = my + (maxLat - c.lat) * K;
      const [dx, dy, anchor] = { r: [16, 5, "start"], l: [-16, 5, "end"], t: [0, -16, "middle"], b: [0, 26, "middle"] }[c.side || "r"];
      return `<a class="map__city" href="${c.href}" data-zone="${c.zone}" aria-label="${esc(c.name)}: tasación y compra de antigüedades"><circle class="map__ring" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="11"/><circle class="map__dot" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="6"/><text x="${(x + dx).toFixed(1)}" y="${(y + dy).toFixed(1)}" text-anchor="${anchor}">${esc(c.name)}</text></a>`;
    }).join("");
    return `${secOpen(b, " map")}<div class="wrap"><div class="sec__head"><h2>${b.h2}</h2>${b.intro ? `<p class="lead">${b.intro}</p>` : ""}</div><div class="map__panel"><svg class="map__svg" viewBox="0 0 ${W} ${H}" role="group" aria-label="Mapa esquemático de ciudades de la España peninsular"><path class="map__land" d="${d}"/>${pts}</svg></div></div></section>`;
  },

  regions(b) {
    const items = b.items.map((i) => `<li><a class="region" href="${i.href}"><span class="region__name">${i.name}</span><span class="region__sub">${i.sub}</span>${arrow}</a></li>`).join("");
    return `${secOpen(b, " regions")}<div class="wrap"><div class="sec__head"><h2>${b.h2}</h2>${b.intro ? `<p class="lead">${b.intro}</p>` : ""}</div><ul class="regions__grid">${items}</ul>${b.more ? `<p class="actions">${button(b.more[0], b.more[1], "secondary")}</p>` : ""}</div></section>`;
  },

  thanks(b) {
    const steps = b.steps.map((s, i) => `<li class="step step--light"><span class="step__n" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span><h2 class="step__title">${s.h3}</h2><p>${s.p}</p></li>`).join("");
    return `<section class="sec thanks"><div class="wrap grid"><div class="thanks__box">
      <span class="thanks__check" aria-hidden="true"><svg width="30" height="30" viewBox="0 0 30 30" fill="none"><path d="M7 15.5l5.5 5.5L23 10" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
      <h1>${esc(b.h1)}</h1>
      <p class="lead">${esc(b.lead)}</p>
      <ol class="steps steps--3 thanks__steps">${steps}</ol>
      <p class="thanks__note">${b.note}</p>
      <p class="actions">${button("Volver al inicio", "/", "primary")}${button("Qué compramos", "/compra-antiguedades-madrid/", "secondary", { arrowIcon: false })}</p>
      <p class="thanks__phone">¿Prefiere hablar con nosotros? Llámenos: ${phoneLinks()}</p>
      <p class="thanks__phone">También por WhatsApp: ${waLinks()}</p>
    </div></div></section>`;
  },

  doc(b) {
    const secs = b.sections.map(([h, html]) => `<h2>${esc(h)}</h2>${html}`).join("");
    return `<section class="sec doc"><div class="wrap grid"><div class="prose"><h1>${esc(b.h1)}</h1>${secs}</div></div></section>`;
  },

  faq(b) {
    const items = b.items.map((f, i) => `<div class="acc"><h3><button class="acc__btn" type="button" aria-expanded="${i === 0}" aria-controls="faq-${b.key || "f"}-${i}" id="faq-${b.key || "f"}-b${i}"><span>${f.q}</span><svg class="acc__chev" width="14" height="9" viewBox="0 0 14 9" fill="none" aria-hidden="true"><path d="m1 1 6 6 6-6" stroke="currentColor" stroke-width="1.4"/></svg></button></h3><div class="acc__panel${i === 0 ? " is-open" : ""}" id="faq-${b.key || "f"}-${i}" role="region" aria-labelledby="faq-${b.key || "f"}-b${i}"><div class="acc__inner"><p>${f.a}</p></div></div></div>`).join("");
    return `${secOpen(b)}<div class="wrap grid faq"><div class="faq__head"><h2>${b.h2}</h2>${b.intro ? `<p class="lead">${b.intro}</p>` : ""}${b.more ? `<p class="actions">${textLink(b.more[0], b.more[1])}</p>` : ""}</div><div class="faq__list">${items}</div></div></section>`;
  },
};

export const renderBlock = (b) => {
  if (!blocks[b.t]) throw new Error(`Bloque desconocido: ${b.t}`);
  return blocks[b.t](b);
};

export const breadcrumbs = (trail) => {
  if (!trail || trail.length < 2) return "";
  const li = trail.map((c, i) => (i === trail.length - 1 ? `<li aria-current="page">${esc(c.name)}</li>` : `<li><a href="${c.href}">${esc(c.name)}</a></li>`)).join("");
  return `<nav class="crumbs" aria-label="Ruta de navegación"><ol>${li}</ol></nav>`;
};

export const legalNote = () => LEGAL;
