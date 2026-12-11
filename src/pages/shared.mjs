// Utilidades y contenidos compartidos entre páginas.
export const home = { name: "Inicio", href: "/" };
export const crumb = (...items) => [home, ...items.map(([name, href]) => ({ name, href }))];

export const P = {
  tasacion: "/tasacion-antiguedades-madrid/",
  compra: "/compra-antiguedades-madrid/",
  herencias: "/tasacion-herencias-madrid/",
  comunidad: "/tasacion-antiguedades-comunidad-de-madrid/",
  espana: "/tasacion-antiguedades-toda-espana/",
  donde: "/donde-trabajamos/",
  vender: "/donde-vender-antiguedades/",
  vaciado: "/vaciado-de-pisos-con-compra/",
  nosotros: "/quienes-somos/",
  faq: "/preguntas-frecuentes/",
  contacto: "/contacto/",
  muebles: "/compra-antiguedades-madrid/muebles-antiguos/",
  pintura: "/compra-antiguedades-madrid/pintura-antigua/",
  plata: "/compra-antiguedades-madrid/plata-antigua/",
  bronces: "/compra-antiguedades-madrid/bronces-y-esculturas/",
  porcelana: "/compra-antiguedades-madrid/porcelana-y-ceramica/",
  relojes: "/compra-antiguedades-madrid/relojes-y-objetos-de-arte/",
  joyeria: "/compra-antiguedades-madrid/joyeria-espanola/",
  monedas: "/compra-antiguedades-madrid/monedas-espanolas/",
  pieles: "/compra-antiguedades-madrid/pieles-y-abrigos-de-piel/",
  creditos: "/creditos-fotograficos/",
};

export const stepsTasacion = [
  { h3: "Formulario y fotografías", p: "Rellene el formulario y adjunte unas fotografías nítidas de sus piezas." },
  { h3: "Estudio de su solicitud", p: "Nuestros anticuarios la estudian: identificación, época, autoría, estado de conservación, rareza y demanda del mercado." },
  { h3: "Le contactamos", p: "Si su solicitud nos interesa, un anticuario le llama para hablar de los siguientes pasos, en cualquier punto de España." },
];

export const FAQ = {
  gratis: { q: "¿La tasación es gratuita?", a: "El estudio de su solicitud y el primer contacto son gratuitos y sin compromiso. Si necesita un informe de valoración por escrito, por ejemplo para un seguro o una herencia, se lo presupuestamos antes de empezar." },
  domicilio: { q: "¿Dónde trabajan?", a: "En toda España. Nos desplazamos a Madrid, Barcelona, Valencia, Sevilla, Bilbao y al resto de zonas que puede ver en <a href=\"/donde-trabajamos/\">Dónde trabajamos</a>. Todo empieza con el formulario y unas fotografías: estudiamos su solicitud y, si nos interesa, le contactamos para acordar los siguientes pasos." },
  fotos: { q: "¿Para qué sirven las fotografías y cuáles debo enviar?", a: "Nos permiten estudiar su solicitud y ver si la pieza puede interesarnos; el valor lo determinamos siempre examinándola en persona. Envíe una vista general, el detalle de firmas, marcas, etiquetas o sellos, la parte posterior o inferior y cualquier desperfecto." },
  discrecion: { q: "¿Cómo tratan la información?", a: "Con discreción. No publicamos ni difundimos datos del propietario ni de la pieza, y trabajamos con confidencialidad desde el primer mensaje." },
  vender: { q: "¿Estoy obligado a vender si me hacen una oferta?", a: "No. La tasación y la oferta son independientes y no le comprometen. Puede conservar la pieza, venderla a otro comprador o aceptar nuestra propuesta." },
  valor: { q: "¿Qué hace que una antigüedad tenga valor?", a: "Influyen la autoría o la escuela, la época, la calidad de ejecución, el estado, las restauraciones, la procedencia y la demanda del mercado. Una pieza antigua no siempre es valiosa, y se lo decimos con claridad." },
  herencia: { q: "¿Valoran los bienes de una herencia?", a: "Sí. Hacemos un inventario de los muebles, cuadros, objetos y joyas de la vivienda, los valoramos uno a uno y le entregamos una relación por escrito para el reparto. Consulte con su notario o asesor los requisitos de cada trámite." },
  espana: { q: "¿Trabajan en toda España?", a: "Sí, trabajamos en toda España, incluidas Baleares y Canarias. Rellene el formulario con unas fotografías: estudiamos su solicitud y, si nos interesa, le contactamos para acordar los siguientes pasos. El embalaje y el transporte se coordinan con empresas especializadas en obras de arte." },
  procedencia: { q: "¿Compran piezas sin documentación?", a: "Para comprar necesitamos poder acreditar la propiedad y la procedencia legal de la pieza. Le indicamos qué documentación conviene reunir y cómo conseguirla." },
  restauradas: { q: "¿Compran piezas restauradas o con desperfectos?", a: "Sí. El estado influye en el valor, pero muchas piezas restauradas conservan un valor importante. Le explicamos la diferencia entre una restauración cuidadosa y una intervención que perjudica a la pieza." },
};

// Bloque de ciudades (se repite en las páginas de servicio): enlaza al índice de zonas.
export const PLACES = {
  t: "places", id: "donde-trabajamos",
  h2: "Nos desplazamos a <em>toda España</em>",
  intro: "Compramos y valoramos antigüedades en toda España, estén donde estén sus piezas. Consulte las zonas en las que trabajamos y los objetos que nos interesan en cada una.",
  chips: ["Madrid", "Barcelona", "Valencia", "Sevilla", "Bilbao", "Málaga", "Zaragoza", "Palma de Mallorca", "Valladolid", "Granada", "A Coruña", "Santander", "Alicante", "Murcia", "San Sebastián", "Toledo", "Segovia", "Las Palmas"],
  more: "y cualquier otro punto de España",
  links: [["Dónde trabajamos", "/donde-trabajamos/"], ["Dónde vender antigüedades", "/donde-vender-antiguedades/"]],
};
