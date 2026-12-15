/* Grupo Anticuarios — comportamiento mínimo: menú móvil, preguntas frecuentes, momento de foto y Tally diferido. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // Menú móvil
  const toggle = $(".nav__toggle"), sheet = $("#menu-movil");
  if (toggle && sheet) {
    const set = (open) => {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Cerrar el menú" : "Abrir el menú");
      sheet.hidden = !open;
      document.body.style.overflow = open ? "hidden" : "";
    };
    toggle.addEventListener("click", () => set(toggle.getAttribute("aria-expanded") !== "true"));
    sheet.addEventListener("click", (e) => { if (e.target.closest("a")) set(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") set(false); });
    matchMedia("(min-width:1024px)").addEventListener("change", (m) => m.matches && set(false));
  }

  // Barra de acciones móvil: se oculta mientras el formulario o el menú están a la vista
  const bar = $(".actionbar");
  if (bar && "IntersectionObserver" in window) {
    // Se oculta mientras el botón del hero o el formulario están en pantalla: nunca dos veces la misma acción.
    const seen = new Map();
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => seen.set(e.target, e.isIntersecting));
      bar.classList.toggle("is-hidden", [...seen.values()].some(Boolean));
    }, { threshold: 0.15 });
    [$(".hero .actions"), $("#formulario")].filter(Boolean).forEach((el) => io.observe(el));
  }
  if (bar && toggle) toggle.addEventListener("click", () => bar.classList.toggle("is-hidden", toggle.getAttribute("aria-expanded") === "true"));

  // Preguntas frecuentes
  $$(".acc__btn").forEach((btn) => {
    const panel = document.getElementById(btn.getAttribute("aria-controls"));
    btn.addEventListener("click", () => {
      const open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!open));
      panel.classList.toggle("is-open", !open);
    });
  });

  // Momento: revelación única de la foto
  const moments = $$("[data-moment]");
  if (moments.length && "IntersectionObserver" in window) {
    // Se observa la sección contenedora: el clip-path del propio elemento lo dejaría sin área visible.
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.querySelector("[data-moment]").classList.add("is-in"); io.unobserve(e.target); }
    }), { threshold: 0.3 });
    moments.forEach((m) => io.observe(m.parentElement));
  } else moments.forEach((m) => m.classList.add("is-in"));

  // ── Cookies: elección por categorías guardada 12 meses. Tally y Google Ads (terceros) solo se cargan con consentimiento ──
  const KEY = "gac-cookies", YEAR = 365 * 24 * 3600 * 1000;
  const readChoice = () => {
    try {
      const c = JSON.parse(localStorage.getItem(KEY) || "null");
      if (!c || Date.now() - c.t >= YEAR) return null;
      // Compatibilidad con la versión anterior del aviso ("all" solo cubría el formulario)
      if (c.v === "all") return { tally: true, ads: false };
      if (c.v === "necessary" || c.v === "none") return { tally: false, ads: false };
      return { tally: !!c.v.tally, ads: !!c.v.ads };
    } catch { return null; }
  };
  const saveChoice = (v) => { try { localStorage.setItem(KEY, JSON.stringify({ v, t: Date.now() })); } catch {} };

  // Google Ads (gtag.js): consentimiento denegado por defecto (script en <head>); la etiqueta solo se carga con permiso
  window.dataLayer = window.dataLayer || [];
  const gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  let adsLoaded = false;
  const loadAds = () => {
    const id = $("#cookies") && $("#cookies").dataset.adsId;
    if (adsLoaded || !id) return;
    adsLoaded = true;
    gtag("consent", "update", { ad_storage: "granted", ad_user_data: "granted", ad_personalization: "granted" });
    gtag("js", new Date());
    gtag("config", id);
    const s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(id);
    document.head.appendChild(s);
  };
  // Conversión de Google Ads en cada clic a WhatsApp (wa.me / api.whatsapp.com) o a un enlace tel:.
  // Un solo escuchador delegado (cubre también los enlaces que cambia la geolocalización); no frena el clic.
  // Solo se envía si el visitante aceptó las cookies de publicidad (la etiqueta ya está cargada).
  document.addEventListener("click", (e) => {
    if (!adsLoaded || !e.target.closest) return;
    const a = e.target.closest("a[href]");
    if (!a) return;
    const h = a.getAttribute("href") || "";
    if (/^tel:/i.test(h) || /^https?:\/\/(wa\.me|api\.whatsapp\.com)\//i.test(h)) {
      gtag("event", "conversion", { send_to: "AW-18503417665/ayZmCJ7R7swdEMH-jvdE", transport_type: "beacon" });
    }
  });
  const banner = $("#cookies");
  const frames = $$("iframe[data-tally-src]");
  const gates = $$("[data-tally-gate]");

  // Tally: su script asigna el iframe y ajusta su altura (dynamicHeight), sin barra de desplazamiento interior.
  let tallyStarted = false;
  const direct = () => frames.forEach((f) => { if (!f.src) f.src = f.dataset.tallySrc; });
  const startTally = () => {
    gates.forEach((g) => { g.hidden = true; });
    frames.forEach((f) => { f.hidden = false; });
    if (tallyStarted) return;
    tallyStarted = true;
    const s = document.createElement("script");
    s.src = "https://tally.so/widgets/embed.js";
    s.onload = () => (window.Tally ? window.Tally.loadEmbeds() : direct());
    s.onerror = direct;
    document.body.appendChild(s);
  };
  // Seguridad: si Tally no llega a ajustar la altura, el formulario sigue siendo utilizable con su propio desplazamiento.
  frames.forEach((f) => f.addEventListener("load", () => setTimeout(() => {
    if (f.offsetHeight === Number(f.getAttribute("height"))) {
      f.setAttribute("scrolling", "yes");
      f.style.height = "min(90vh, 900px)";
    }
  }, 5000)));
  const startTallyWhenNear = () => {
    frames.forEach((f) => { f.hidden = false; });
    const boxes = $$("[data-tally]");
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { startTally(); io.disconnect(); } }, { rootMargin: "400px" });
      boxes.forEach((b) => io.observe(b));
    } else startTally();
  };
  const announce = (c) => document.dispatchEvent(new CustomEvent("gac:consent", { detail: { tally: !!(c && c.tally), ads: !!(c && c.ads) } }));
  const panel = banner && banner.querySelector("[data-cookie-panel]");
  const configBtn = banner && banner.querySelector("[data-cookie-config]");
  const optBox = (name) => banner && banner.querySelector(`[data-opt="${name}"]`);
  const setPanel = (open) => {
    if (!panel) return;
    panel.hidden = !open;
    configBtn.setAttribute("aria-expanded", String(open));
    configBtn.textContent = open ? "Guardar selección" : "Configurar";
  };

  const choice = readChoice();
  if (!choice && banner) banner.hidden = false;
  if (choice && choice.tally) startTallyWhenNear(); else gates.forEach((g) => { g.hidden = false; });
  if (choice && choice.ads) loadAds();
  announce(choice);

  const apply = (c) => {
    saveChoice(c);
    if (banner) banner.hidden = true;
    setPanel(false);
    if (c.tally) startTally(); else gates.forEach((g) => { g.hidden = tallyStarted; });
    if (c.ads) loadAds();
    else if (adsLoaded) {
      // Retirar el permiso: se deniega y se recarga la página para que la etiqueta deje de cargarse
      gtag("consent", "update", { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
      location.reload();
    }
    announce(c);
  };
  $$("[data-cookie]").forEach((btn) => btn.addEventListener("click", () => {
    const v = btn.dataset.cookie;
    apply(v === "all" ? { tally: true, ads: true } : { tally: false, ads: false });
  }));
  if (configBtn) configBtn.addEventListener("click", () => {
    if (panel.hidden) { setPanel(true); optBox("tally").focus(); return; }
    apply({ tally: optBox("tally").checked, ads: optBox("ads").checked });
  });
  $$("[data-cookie-settings]").forEach((btn) => btn.addEventListener("click", () => {
    if (!banner) return;
    const c = readChoice() || { tally: false, ads: false };
    optBox("tally").checked = c.tally;
    optBox("ads").checked = c.ads;
    banner.hidden = false;
    setPanel(true);
    optBox("tally").focus();
  }));
  // Carga puntual del formulario, sin guardar el consentimiento
  $$("[data-tally-load]").forEach((btn) => btn.addEventListener("click", startTally));

  // Mapa: al pasar por una ciudad se resaltan las demás de su zona
  const cities = $$(".map__city");
  cities.forEach((c) => {
    const on = (v) => cities.forEach((o) => o.classList.toggle("is-on", v && o.dataset.zone === c.dataset.zone));
    c.addEventListener("mouseenter", () => on(true)); c.addEventListener("mouseleave", () => on(false));
    c.addEventListener("focus", () => on(true)); c.addEventListener("blur", () => on(false));
  });

  // Página de inicio: teléfono de la zona del visitante (el servidor deduce la comunidad a partir de la IP; sin respuesta se muestran los dos)
  const geo = document.body.dataset.geo;
  if (geo && window.fetch) {
    fetch(geo, { cache: "no-store", credentials: "omit" }).then((r) => (r.ok ? r.json() : null)).then((d) => {
      if (!d || !d.zone) return;
      const all = JSON.parse(document.body.dataset.phones || "{}"), p = all[d.zone];
      if (!p) return;
      $$("[data-phone-swap]").forEach((a) => {
        a.href = p.href; a.setAttribute("aria-label", "Llamar al " + p.text);
        const t = a.querySelector("[data-t]"); if (t) t.textContent = p.text;
      });
      $$("[data-wa-swap]").forEach((a) => { a.href = p.wa; });
      $$(".wa-btns a[data-zone]").forEach((a) => { a.hidden = a.dataset.zone !== d.zone; const l = $(".ph-label", a); if (l) l.hidden = true; });
      $$(".phones").forEach((w) => {
        $$("a[data-zone]", w).forEach((a) => { a.hidden = a.dataset.zone !== d.zone; const l = $(".ph-label", a); if (l) l.hidden = true; });
        $$("[data-sep]", w).forEach((s) => { s.hidden = true; });
      });
    }).catch(() => {});
  }
})();
