import { P, FAQ, crumb, stepsTasacion } from "./shared.mjs";

export default [
{
  path: P.comunidad,
  title: "Tasación y compra de antigüedades en Madrid y su Comunidad",
  description: "Tasación y compra de antigüedades en Madrid capital y en la Comunidad: Chamberí, Retiro, Chamartín, Pozuelo, La Moraleja y Las Rozas. Sin compromiso.",
  crumbs: crumb(["Tasación de antigüedades", P.tasacion], ["Madrid y Comunidad de Madrid", P.comunidad]),
  service: { name: "Tasación y compra de antigüedades en Madrid y la Comunidad de Madrid", type: "Tasación y compra de antigüedades", free: true, area: [{ "@type": "AdministrativeArea", name: "Comunidad de Madrid" }] },
  hero: {
    eyebrow: "Madrid y Comunidad de Madrid",
    h1: "Tasación y compra de antigüedades en <em>Madrid</em> y su Comunidad",
    lead: "Trabajamos en cualquier barrio de Madrid y en los municipios de la Comunidad. Valoramos y compramos muebles, cuadros, plata, joyas y objetos antiguos en viviendas y fincas.",
    img: "sillon-heurtaut", ratio: "portrait",
    phone: true,
  },
  blocks: [
    {
      t: "split", side: "right", ratio: "portrait",
      h2: "En su barrio, en su pueblo o en su finca",
      paras: [
        "Trabajamos en Madrid capital, entre otros barrios Chamberí, Retiro, Chamartín, Moncloa, Arganzuela y el Centro, y por municipios como Pozuelo de Alarcón, Aravaca, La Moraleja, Alcobendas, Las Rozas, Majadahonda, Boadilla del Monte, Torrelodones y Alcalá de Henares.",
        "Muchas viviendas y fincas de la región conservan colecciones que nunca se han valorado. Las vemos en su lugar, sin moverlas, y le explicamos qué merece la pena conservar, asegurar o vender.",
      ],
      list: ["Estudio gratuito de su solicitud", "Tasación de colecciones y de piezas sueltas", "Coordinación del traslado de las piezas"],
      img: "bronce-yacente",
    },
    {
      t: "facts", alt: true,
      h2: "Zonas en las que trabajamos",
      items: [
        { h3: "Madrid capital", p: "Chamberí, Retiro, Chamartín, Moncloa, Arganzuela, Centro y el resto de los distritos." },
        { h3: "Zona noroeste", p: "Pozuelo de Alarcón, Aravaca, Las Rozas, Majadahonda, Boadilla del Monte y Torrelodones." },
        { h3: "Zona norte y este", p: "La Moraleja, Alcobendas, San Sebastián de los Reyes, Tres Cantos y Alcalá de Henares." },
      ],
    },
    { t: "steps", h2: "Cómo pedir una visita", items: stepsTasacion },
    {
      t: "links", alt: true, h2: "Más información",
      items: [
        { label: "Compra de antigüedades", p: "Qué compramos y cómo es el proceso.", href: P.compra },
        { label: "Tasación de herencias", p: "Inventario, valoración y vaciado de viviendas.", href: P.herencias },
        { label: "Anticuarios en toda España", p: "Compra y tasación en cualquier provincia.", href: P.espana },
      ],
    },
  ],
  faq: [FAQ.domicilio, FAQ.gratis, FAQ.vender],
},
{
  path: P.espana,
  title: "Anticuarios en toda España | Tasación y compra | Casa Memoria",
  description: "Anticuarios en toda España: compramos y tasamos antigüedades, colecciones y herencias en cualquier provincia. Estudio de su solicitud sin compromiso.",
  crumbs: crumb(["Tasación de antigüedades", P.tasacion], ["Toda España", P.espana]),
  service: { name: "Anticuarios en toda España", type: "Tasación y compra de antigüedades", free: true, area: [{ "@type": "Country", name: "España" }] },
  hero: {
    eyebrow: "Toda España",
    h1: "Anticuarios en <em>toda España</em>",
    lead: "Compramos antigüedades en toda España. Estén donde estén sus piezas o su colección, rellene el formulario con unas fotografías: estudiamos su solicitud y, si nos interesa, le contactamos.",
    img: "goya-toros", ratio: "land",
    phone: true,
  },
  blocks: [
    {
      t: "split", side: "right", ratio: "land",
      h2: "Compramos en toda España",
      paras: [
        "Si su pieza o su colección está en Barcelona, Valencia, Sevilla, Bilbao, Málaga, Zaragoza, las islas o cualquier otro punto de España, el proceso es el mismo: formulario y fotografías, estudio de su solicitud y, si nos interesa, contacto con un anticuario.",
        "Examinamos la pieza en persona, que es cuando determinamos su valor. Para las compras coordinamos el embalaje y el transporte con empresas especializadas en obras de arte.",
      ],
      list: ["Compra y tasación en cualquier provincia", "Valoración siempre en persona", "Embalaje y transporte coordinados"],
      img: "paisaje-koch",
    },
    { t: "steps", h2: "Cómo trabajamos en toda España", items: stepsTasacion },
    {
      t: "facts", alt: true, h2: "Qué conviene saber",
      items: [
        { h3: "Las fotografías", p: "Nos permiten estudiar su solicitud y ver si la pieza puede interesarnos. El valor lo determinamos siempre examinándola en persona." },
        { h3: "Cualquier provincia", p: "Trabajamos en toda España, también con colecciones y herencias. Los detalles se acuerdan con usted antes de empezar." },
        { h3: "Traslado cuidado", p: "Embalaje a medida y transporte con seguro para piezas frágiles, de gran tamaño o de especial valor." },
      ],
    },
    {
      t: "links", h2: "Más información",
      items: [
        { label: "Tasación y compra en Madrid y su Comunidad", p: "Madrid capital y toda la región.", href: P.comunidad },
        { label: "Compra de antigüedades", p: "Qué compramos y cómo es el proceso.", href: P.compra },
        { label: "Preguntas frecuentes", p: "Respuestas sobre tasación, compra y discreción.", href: P.faq },
      ],
    },
  ],
  faq: [FAQ.espana, FAQ.fotos, FAQ.vender],
},
];
