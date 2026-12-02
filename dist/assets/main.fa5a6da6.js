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

  // ── Cookies: elección guardada 12 meses; el formulario de Tally (tercero) solo se carga con consentimiento ──
  const KEY = "gac-cookies", YEAR = 365 * 24 * 3600 * 1000;
  const readChoice = () => {
    try {
      const c = JSON.parse(localStorage.getItem(KEY) || "null");
      return c && Date.now() - c.t < YEAR ? c.v : null;
    } catch { return null; }
  };
  const saveChoice = (v) => { try { localStorage.setItem(KEY, JSON.stringify({ v, t: Date.now() })); } catch {} };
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
  const announce = (v) => document.dispatchEvent(new CustomEvent("gac:consent", { detail: { thirdParty: v === "all" } }));

  const choice = readChoice();
  if (!choice && banner) banner.hidden = false;
  if (choice === "all") startTallyWhenNear(); else gates.forEach((g) => { g.hidden = false; });
  announce(choice);

  $$("[data-cookie]").forEach((btn) => btn.addEventListener("click", () => {
    const v = btn.dataset.cookie;
    saveChoice(v);
    if (banner) banner.hidden = true;
    if (v === "all") startTally(); else gates.forEach((g) => { g.hidden = tallyStarted; });
    announce(v);
  }));
  $$("[data-cookie-settings]").forEach((btn) => btn.addEventListener("click", () => {
    if (!banner) return;
    banner.hidden = false;
    banner.querySelector("[data-cookie]").focus();
  }));
  // Carga puntual del formulario, sin guardar el consentimiento
  $$("[data-tally-load]").forEach((btn) => btn.addEventListener("click", startTally));
})();
