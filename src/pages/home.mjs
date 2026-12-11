import { P, FAQ } from "./shared.mjs";
import { REGIONS_BLOCK, MAP_BLOCK } from "./zonas.mjs";

export default [{
  path: "/",
  title: "Anticuarios que compran en toda España | Grupo Anticuarios",
  description: "Anticuarios en toda España: compramos antigüedades, muebles, cuadros, plata, joyas y monedas y tasamos herencias. Estudio de su solicitud sin compromiso.",
  ogImage: "goya-maria-luisa",
  geo: true,
  crumbs: [],
  hero: {
    eyebrow: "Tasación y compra de antigüedades en toda España",
    h1: "Anticuarios en <em>toda España</em>",
    lead: "Compramos antigüedades en toda España: muebles, cuadros, plata, bronces, porcelana, joyas, monedas y pieles antiguas. Rellene el formulario con unas fotografías y le contactamos.",
    img: "goya-maria-luisa",
    secondary: ["Qué compramos", P.compra],
    facts: ["Tasación gratuita", "Toda España", "Compra directa y discreta"],
    phone: true,
  },
  blocks: [
    {
      t: "links", id: "servicios",
      h2: "Tasación, <em>compra</em> y herencias",
      intro: "Tres servicios con un mismo criterio: estudiar cada pieza y decirle con claridad lo que vale.",
      items: [
        { label: "Tasación de antigüedades", p: "Muebles, cuadros, plata, joyas y objetos de colección, con valoración por escrito si la necesita.", href: P.tasacion },
        { label: "Compra directa de antigüedades", p: "Una oferta clara por la pieza o por el conjunto, sin intermediarios y con discreción.", href: P.compra },
        { label: "Tasación de herencias", p: "Inventario, valoración para el reparto y compra de lo que tiene valor.", href: P.herencias },
      ],
    },
    {
      t: "cards", alt: true, cols: 3, id: "que-compramos",
      h2: "Qué <em>antigüedades</em> compramos",
      intro: "Nueve tipos de piezas, del siglo XVI al XX, con atención a la autoría, el estado y la procedencia.",
      items: [
        { h3: "Muebles antiguos", p: "Vargueños y muebles renacentistas españoles, cómodas, consolas y secreteres.", img: "bargueno-valencia", href: P.muebles, cta: "Ver muebles" },
        { h3: "Pintura antigua", p: "Óleos y tablas de escuelas españolas y europeas, de los siglos XVI al XIX.", img: "goya-toros", href: P.pintura, cta: "Ver pintura" },
        { h3: "Plata antigua", p: "Soperas, juegos de té, candelabros y bandejas con marcas de platero.", img: "sopera-weyhe", href: P.plata, cta: "Ver plata" },
        { h3: "Bronces y esculturas", p: "Bronces patinados, mármoles y bustos de taller o de autor.", img: "bronce-yacente", href: P.bronces, cta: "Ver esculturas" },
        { h3: "Porcelana y cerámica", p: "Sèvres, Meissen, Buen Retiro y otras manufacturas europeas.", img: "sevres-perlas", href: P.porcelana, cta: "Ver porcelana" },
        { h3: "Relojes y objetos de arte", p: "Relojes antiguos españoles, tabaqueras, cofres y esmaltes.", img: "reloj-bellver-tempus", href: P.relojes, cta: "Ver relojes" },
        { h3: "Joyería española", p: "Perlas de Mallorca, damasquinado de Toledo, azabache y coral.", img: "joya-collar-perlas", href: P.joyeria, cta: "Ver joyería" },
        { h3: "Monedas españolas", p: "Monedas de todas las épocas, materiales y tiradas.", img: "moneda-excelentes", href: P.monedas, cta: "Ver monedas" },
        { h3: "Pieles y abrigos de piel", p: "Abrigos, capas, estolas y manguitos antiguos y vintage.", img: "piel-manguito-marron", href: P.pieles, cta: "Ver pieles" },
      ],
    },
    {
      t: "steps", id: "como-trabajamos",
      h2: "Cómo <em>funciona</em>",
      intro: "Un proceso corto y sin compromiso, con una sola persona de contacto desde el primer mensaje.",
      items: [
        { h3: "Formulario y fotografías", p: "Rellene el formulario y adjunte unas fotografías nítidas de sus piezas." },
        { h3: "Estudio de su solicitud", p: "Nuestros anticuarios la estudian: identificación, época, autoría, estado de conservación, rareza y demanda del mercado." },
        { h3: "Le contactamos", p: "Si su solicitud nos interesa, un anticuario le llama para hablar de los siguientes pasos, en cualquier punto de España." },
      ],
    },
    {
      t: "split", id: "anticuarios", moment: true, side: "right", ratio: "portrait",
      h2: "Anticuarios en <em>toda España</em>",
      paras: [
        "Trabajamos en toda España. Estudiamos su solicitud y, si la pieza nos interesa, la examinamos en persona, le explicamos qué es y qué puede valer y, si quiere vender, le hacemos una oferta.",
        "Todo lo que nos envía, la pieza, su propietario y su dirección, se trata con reserva.",
      ],
      list: ["Valoración por escrito cuando la necesita", "Sin intermediarios entre usted y quien compra", "Sin compromiso: usted decide si vende"],
      img: "bronce-hercules",
      cta: ["Quiénes somos", P.nosotros],
    },
    {
      t: "wall", id: "piezas",
      h2: "Del <em>Renacimiento</em> al siglo XIX",
      intro: "Algunas de las piezas que valoramos, desde bronces del siglo XVI hasta retratos y porcelana del XVIII.",
      imgs: ["goya-martinez", "bronce-mono", "sevres-elefante", "comoda-laca"],
    },
    MAP_BLOCK,
    { ...REGIONS_BLOCK, alt: true, more: ["Ver todas las zonas", P.donde] },
  ],
  faq: [FAQ.gratis, FAQ.domicilio, FAQ.fotos, FAQ.vender, FAQ.espana],
  faqMore: ["Ver todas las preguntas", P.faq],
}];
