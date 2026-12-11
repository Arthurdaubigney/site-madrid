import { P, FAQ, crumb, stepsTasacion, PLACES } from "./shared.mjs";

export default [
{
  path: P.tasacion,
  title: "Tasación de antigüedades en toda España | Grupo Anticuarios",
  description: "Tasar antigüedades en toda España: muebles, cuadros, plata, joyas, relojes y monedas. Estudio de su solicitud gratuito y sin compromiso. Herencias incluidas.",
  crumbs: crumb(["Tasación de antigüedades", P.tasacion]),
  service: { name: "Tasación y compra de antigüedades", type: "Tasación de antigüedades", free: true },
  hero: {
    eyebrow: "Tasación de antigüedades",
    h1: "Tasación y compra de antigüedades en <em>toda España</em>",
    lead: "Tasamos y compramos muebles, cuadros, joyas, monedas y objetos antiguos en toda España. Rellene el formulario con unas fotografías: estudiamos su solicitud, sin coste ni compromiso, y si nos interesa le contactamos.",
    img: "secreter-weisweiler", ratio: "portrait",
    secondary: ["Cómo funciona", "#como"],
    phone: true,
  },
  blocks: [
    {
      t: "split", side: "right", ratio: "land",
      h2: "Qué incluye una tasación",
      paras: [
        "Examinamos la pieza, identificamos su época, su procedencia y su autoría probable, y miramos su estado y su demanda actual en el mercado. Con todo ello fijamos un valor de mercado y un valor de compra.",
        "Si la pieza tiene marcas, firmas, sellos o etiquetas, las fotografiamos y las contrastamos con catálogos y repertorios.",
      ],
      list: ["Época, escuela y autoría probable", "Estado de conservación y restauraciones", "Valor de mercado y valor de compra", "Informe de valoración por escrito si lo necesita"],
      img: "comoda-piffetti",
    },
    {
      t: "facts", alt: true,
      h2: "Cómo valoramos una pieza",
      items: [
        { h3: "Estudio de su solicitud", p: "Con las fotografías y los datos que nos envía, vemos si la pieza puede interesarnos. Es gratuito y sin compromiso." },
        { h3: "Examen en persona", p: "Si la pieza nos interesa, la examinamos en persona y la fotografiamos. Es entonces cuando determinamos su valor." },
        { h3: "Informe de valoración", p: "Documento por escrito para seguros, herencias, particiones, donaciones o ventas. Se presupuesta antes de empezar." },
      ],
    },
    { t: "steps", id: "como", h2: "Cómo pedir una tasación", intro: "Cuatro pasos, sin compromiso en ninguno.", items: stepsTasacion },
    {
      t: "split", side: "left", ratio: "portrait",
      h2: "Para qué sirve una tasación",
      paras: [
        "Muchas personas piden una tasación porque heredan una vivienda con muebles y cuadros. Otras quieren asegurar una colección, repartir bienes entre hermanos, donar una obra o simplemente saber qué tienen en casa.",
        "En todos los casos hacemos lo mismo: ver la pieza, explicarle cómo hemos llegado al valor y dárselo por escrito si lo necesita.",
      ],
      img: "sillon-jacob",
    },
    {
      t: "wall", h2: "Qué tasamos",
      intro: "Muebles, pintura, plata, bronces, porcelana, relojes y objetos de arte.",
      imgs: ["salon-luis-xv", "retrato-terborch", "sopera-lamerie", "reloj-lenoir"],
    },
    { ...PLACES, alt: true },
    {
      t: "links",
      h2: "Siga leyendo",
      items: [
        { label: "Compra de antigüedades", p: "Si después de la tasación quiere vender, le hacemos una oferta.", href: P.compra },
        { label: "Tasación de herencias", p: "Inventario y valoración de los bienes de una herencia.", href: P.herencias },
        { label: "Dónde trabajamos", p: "Las zonas de España a las que nos desplazamos.", href: P.donde },
        { label: "Dónde vender antigüedades", p: "Anticuario, subasta o particular: las opciones, comparadas.", href: P.vender },
      ],
    },
  ],
  faq: [FAQ.gratis, FAQ.fotos, FAQ.domicilio, FAQ.valor, FAQ.vender],
},

{
  path: P.compra,
  title: "Compramos antigüedades en toda España | Grupo Anticuarios",
  description: "Compra de antigüedades en toda España: anticuarios que compran cuadros, plata, joyas, monedas y muebles. Oferta directa, sin intermediarios y con discreción.",
  crumbs: crumb(["Compra de antigüedades", P.compra]),
  service: { name: "Compra de antigüedades", type: "Compra de antigüedades" },
  hero: {
    eyebrow: "Compra directa",
    h1: "Compramos antigüedades en <em>toda España</em>",
    lead: "Somos anticuarios y compramos muebles, cuadros, plata, bronces, porcelana, joyas, monedas, pieles y objetos de colección. Le presentamos una oferta clara, sin intermediarios y con discreción.",
    img: "sopera-percier", ratio: "portrait",
    secondary: ["Ver qué compramos", "#que-compramos"],
    phone: true,
  },
  blocks: [
    {
      t: "split", side: "right", ratio: "portrait",
      h2: "Vender una antigüedad con facilidad",
      paras: [
        "Nos envía el formulario con fotografías, estudiamos su solicitud y, si nos interesa, examinamos la pieza y le hacemos una oferta por ella o por el conjunto. Así evita plazos de subasta y la incertidumbre de una venta entre particulares.",
        "Si la oferta no le convence, no pasa nada: la tasación y la compra son independientes y usted decide.",
      ],
      list: ["Una sola persona de contacto", "Oferta por escrito y sin presión", "Retirada de las piezas coordinada con usted"],
      img: "busto-canova",
    },
    {
      t: "cards", alt: true, cols: 3, cardRatio: "square", id: "que-compramos",
      h2: "Qué compramos",
      items: [
        { h3: "Muebles antiguos", p: "Vargueños y muebles renacentistas españoles, cómodas y secreteres.", img: "comoda-laca", href: P.muebles, cta: "Ver muebles" },
        { h3: "Pintura antigua", p: "Óleos, tablas y cobres de escuelas europeas.", img: "paisaje-koch", href: P.pintura, cta: "Ver pintura" },
        { h3: "Plata antigua", p: "Platería civil y de mesa con marcas de contraste.", img: "sopera-lamerie", href: P.plata, cta: "Ver plata" },
        { h3: "Bronces y esculturas", p: "Bronces, mármoles y terracotas de taller o de autor.", img: "bronce-hercules", href: P.bronces, cta: "Ver esculturas" },
        { h3: "Porcelana y cerámica", p: "Manufacturas europeas y de Compañía de Indias.", img: "sevres-bastones", href: P.porcelana, cta: "Ver porcelana" },
        { h3: "Relojes y objetos de arte", p: "Relojes antiguos españoles, tabaqueras, cofres y esmaltes.", img: "reloj-bellver-tempus", href: P.relojes, cta: "Ver relojes" },
        { h3: "Joyería española", p: "Perlas de Mallorca, damasquinado de Toledo, azabache y coral.", img: "joya-collar-perlas", href: P.joyeria, cta: "Ver joyería" },
        { h3: "Monedas españolas", p: "Monedas de todas las épocas, materiales y tiradas.", img: "moneda-cinco-pesetas", href: P.monedas, cta: "Ver monedas" },
        { h3: "Pieles y abrigos de piel", p: "Abrigos, capas, estolas y manguitos antiguos y vintage.", img: "piel-capa-rojiza", href: P.pieles, cta: "Ver pieles" },
      ],
    },
    {
      t: "steps", h2: "Cómo se desarrolla una compra",
      items: [
        { h3: "Formulario y fotografías", p: "Rellene el formulario y adjunte unas fotografías nítidas de sus piezas." },
        { h3: "Estudio de su solicitud", p: "Nuestros anticuarios la estudian: identificación, época, autoría, estado de conservación, rareza y demanda del mercado." },
        { h3: "Le contactamos", p: "Si su solicitud nos interesa, un anticuario le llama. Tras examinar la pieza, le presentamos una oferta por escrito y usted decide." },
      ],
    },
    { ...PLACES },
    {
      t: "facts", alt: true, h2: "Compramos con garantías",
      items: [
        { h3: "Discreción", p: "Ni la pieza ni su propietario se difunden. Trabajamos con confidencialidad desde el primer mensaje." },
        { h3: "Sin intermediarios", p: "Habla con quien ve la pieza y con quien decide la compra." },
        { h3: "Procedencia clara", p: "Pedimos la documentación necesaria para formalizar la compraventa con todas las garantías legales." },
      ],
    },
  ],
  faq: [FAQ.vender, FAQ.procedencia, FAQ.restauradas, FAQ.discrecion],
},

{
  path: P.herencias,
  title: "Tasación de herencias y objetos de herencia en toda España",
  description: "Tasación de herencias en toda España: inventario, valoración y compra de los objetos de una herencia que tienen valor, con discreción y respeto.",
  crumbs: crumb(["Tasación de herencias", P.herencias]),
  service: { name: "Tasación de herencias y vaciado de viviendas", type: "Tasación de bienes de herencias", free: true },
  hero: {
    eyebrow: "Tasación de herencias",
    h1: "Tasación de herencias y venta de objetos de herencia en <em>toda España</em>",
    lead: "Inventariamos y valoramos lo que tiene interés, compramos lo que quiera vender. Con respeto por la familia y con discreción.",
    img: "bargueno-valencia", ratio: "land",
    secondary: ["Cómo trabajamos", "#proceso"],
    phone: true,
  },
  blocks: [
    {
      t: "split", side: "right", ratio: "land",
      h2: "Una herencia con piezas de valor",
      paras: [
        "Al heredar una vivienda con muebles, cuadros, plata, joyas o porcelana suele surgir la misma pregunta: qué vale cada cosa y cómo se reparte. Le ayudamos a responderla sin prisas.",
        "Estudiamos su solicitud y, si nos interesa, hacemos un inventario de lo que tiene interés, lo fotografiamos y lo valoramos. Después le entregamos una relación por escrito que sirve de base para el reparto entre herederos.",
      ],
      list: ["Inventario fotográfico de los bienes de interés", "Valoración de cada pieza", "Relación por escrito para notario, abogado o gestor", "Oferta de compra del conjunto o de piezas sueltas"],
      img: "cofre-esmalte",
    },
    {
      t: "steps", id: "proceso", h2: "Cómo trabajamos en una herencia",
      items: [
        { h3: "Formulario y fotografías", p: "Rellene el formulario y adjunte unas fotografías nítidas de lo que quiera que veamos de la vivienda." },
        { h3: "Estudio de su solicitud", p: "Nuestros anticuarios estudian lo que nos envía: identificación, época, autoría, estado, rareza y demanda del mercado." },
        { h3: "Le contactamos", p: "Si la herencia nos interesa, un anticuario le llama para acordar el inventario, la valoración y, si lo desean, la compra y el vaciado." },
      ],
    },
    {
      t: "facts", alt: true,
      h2: "Lo que conviene saber",
      items: [
        { h3: "Trato respetuoso", p: "Entendemos que una herencia es también un momento personal. Trabajamos sin presión y con tacto." },
        { h3: "Varios herederos", p: "Hablamos con todas las partes que usted indique y entregamos la relación a quien corresponda." },
        { h3: "Reserva total", p: "No difundimos el contenido ni la ubicación de la vivienda. Todo queda entre la familia y nosotros." },
      ],
    },
    {
      t: "split", side: "left", ratio: "portrait", id: "vaciado",
      h2: "Vaciado de la vivienda",
      paras: [
        "Cuando los herederos ya han elegido lo que se quedan, queda una casa llena de objetos. Nos ocupamos del vaciado completo de la vivienda: separamos lo que tiene valor, lo que puede donarse y lo que hay que retirar.",
        "Compramos las piezas de interés, le entregamos la vivienda vacía y coordinamos la retirada del resto con empresas especializadas. Usted decide en cada paso y recibe una relación de todo lo que se ha retirado.",
      ],
      list: ["Clasificación de muebles, cuadros, objetos y enseres", "Compra de las piezas de valor", "Retirada y gestión del resto con empresas especializadas", "Vivienda vacía y lista para vender o alquilar"],
      img: "salon-luis-xv",
      cta: ["Vaciado de pisos con compra", P.vaciado],
    },
    { ...PLACES, alt: true },
    {
      t: "wall",
      h2: "Bienes que valoramos en una herencia",
      imgs: ["secreter-porcelana", "retrato-andaluz", "sopera-roettiers", "caja-oro-heric"],
    },
  ],
  faq: [FAQ.herencia, { q: "¿Cómo puedo vender los objetos de una herencia?", a: "Rellene el formulario con fotografías de las piezas que le interesa vender. Estudiamos su solicitud y, si nos interesa, un anticuario le llama; examinamos las piezas y le hacemos una oferta por ellas o por el conjunto. Si hay varios herederos, hablamos con todos los que usted indique. En <a href=\"/donde-vender-antiguedades/\">nuestra guía</a> comparamos las opciones de venta." }, { q: "¿Pueden vaciar una vivienda completa?", a: "Sí. Clasificamos los bienes, compramos lo que tiene valor y coordinamos la retirada del resto con empresas especializadas, hasta dejar la vivienda vacía. Se acuerda antes de empezar." }, FAQ.gratis, FAQ.discrecion],
},
];
