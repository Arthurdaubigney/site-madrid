import { P, FAQ, crumb, stepsTasacion } from "./shared.mjs";

export default [
{
  path: P.espana,
  title: "Anticuarios en toda España: tasación y compra de antigüedades",
  description: "Anticuarios en toda España: compramos y tasamos antigüedades, colecciones y herencias en cualquier provincia. Estudio de su solicitud sin compromiso.",
  crumbs: crumb(["Dónde trabajamos", P.donde], ["Toda España", P.espana]),
  service: { name: "Anticuarios en toda España", type: "Tasación y compra de antigüedades", free: true, area: [{ "@type": "Country", name: "España" }] },
  hero: {
    eyebrow: "Toda España",
    h1: "Compramos y tasamos antigüedades en <em>toda España</em>",
    lead: "Compramos antigüedades en toda España. Estén donde estén sus piezas o su colección, rellene el formulario con unas fotografías: estudiamos su solicitud y, si nos interesa, le contactamos.",
    img: "goya-toros", ratio: "land",
    phone: true,
  },
  blocks: [
    {
      t: "split", side: "right", ratio: "land",
      h2: "Compramos en toda España",
      paras: [
        "Si su pieza o su colección está en una de nuestras zonas, o en Navarra, La Rioja, Extremadura, Castilla-La Mancha, Ceuta, Melilla o cualquier otro punto de España, el proceso es el mismo: formulario y fotografías, estudio de su solicitud y, si nos interesa, contacto con un anticuario.",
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
        { label: "Dónde trabajamos", p: "Las trece zonas a las que nos desplazamos, una por una.", href: P.donde },
        { label: "Dónde vender antigüedades", p: "Anticuario, subasta o particular: las opciones, comparadas.", href: P.vender },
        { label: "Compra de antigüedades", p: "Qué compramos y cómo es el proceso.", href: P.compra },
        { label: "Preguntas frecuentes", p: "Respuestas sobre tasación, compra y discreción.", href: P.faq },
      ],
    },
  ],
  faq: [FAQ.espana, FAQ.fotos, FAQ.vender],
},
];
