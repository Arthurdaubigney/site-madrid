// Utilidades y contenidos compartidos entre páginas.
export const home = { name: "Inicio", href: "/" };
export const crumb = (...items) => [home, ...items.map(([name, href]) => ({ name, href }))];

export const P = {
  tasacion: "/tasacion-antiguedades-madrid/",
  compra: "/compra-antiguedades-madrid/",
  herencias: "/tasacion-herencias-madrid/",
  comunidad: "/tasacion-antiguedades-comunidad-de-madrid/",
  espana: "/tasacion-antiguedades-toda-espana/",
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
  { h3: "Formulario y fotografías", p: "Rellene el formulario y adjunte unas fotografías nítidas de sus piezas, con todo lo que sepa de su historia." },
  { h3: "Estudio de su solicitud", p: "Nuestros anticuarios la estudian: identificación, época, autoría, estado de conservación, rareza y demanda del mercado." },
  { h3: "Le contactamos", p: "Si su solicitud nos interesa, un anticuario le llama para hablar de los siguientes pasos, en Madrid o en cualquier punto de España." },
];

export const FAQ = {
  gratis: { q: "¿La tasación es gratuita?", a: "El estudio de su solicitud y el primer contacto son gratuitos y sin compromiso. Si necesita un informe de valoración por escrito, por ejemplo para un seguro o una herencia, se lo presupuestamos antes de empezar. Fuera de Madrid, cualquier desplazamiento se acuerda antes de viajar." },
  domicilio: { q: "¿Trabajan a domicilio?", a: "Sí, somos anticuarios a domicilio y nos desplazamos por Madrid y por toda España. Todo empieza con el formulario y unas fotografías: estudiamos su solicitud y, si nos interesa, le contactamos para acordar los siguientes pasos." },
  local: { q: "¿Tienen tienda o local abierto al público?", a: "No. Somos anticuarios a domicilio: trabajamos en Madrid y en toda España y examinamos las piezas en el lugar donde están." },
  fotos: { q: "¿Para qué sirven las fotografías y cuáles debo enviar?", a: "Nos permiten estudiar su solicitud y ver si la pieza puede interesarnos; el valor lo determinamos siempre examinándola en persona. Envíe una vista general, el detalle de firmas, marcas, etiquetas o sellos, la parte posterior o inferior y cualquier desperfecto, con las medidas y lo que sepa de su procedencia." },
  discrecion: { q: "¿Cómo tratan la información?", a: "Con discreción. No publicamos ni difundimos datos del propietario ni de la pieza, y trabajamos con confidencialidad desde el primer mensaje." },
  vender: { q: "¿Estoy obligado a vender si me hacen una oferta?", a: "No. La tasación y la oferta son independientes y no le comprometen. Puede conservar la pieza, venderla a otro comprador o aceptar nuestra propuesta." },
  valor: { q: "¿Qué hace que una antigüedad tenga valor?", a: "Influyen la autoría o la escuela, la época, la calidad de ejecución, el estado, las restauraciones, la procedencia y la demanda del mercado. Una pieza antigua no siempre es valiosa, y se lo decimos con claridad." },
  herencia: { q: "¿Valoran los bienes de una herencia?", a: "Sí. Hacemos un inventario de los muebles, cuadros, objetos y joyas de la vivienda, los valoramos uno a uno y le entregamos una relación por escrito para el reparto. Consulte con su notario o asesor los requisitos de cada trámite." },
  espana: { q: "¿Se desplazan fuera de Madrid?", a: "Sí, nos desplazamos por toda España: Barcelona, Valencia, Sevilla, Bilbao, Málaga, Zaragoza y cualquier otro punto. Rellene el formulario con unas fotografías: estudiamos su solicitud y, si nos interesa, le contactamos para acordar los siguientes pasos. El embalaje y el transporte se coordinan con empresas especializadas en obras de arte." },
  procedencia: { q: "¿Compran piezas sin documentación?", a: "Para comprar necesitamos poder acreditar la propiedad y la procedencia legal de la pieza. Le indicamos qué documentación conviene reunir y cómo conseguirla." },
  restauradas: { q: "¿Compran piezas restauradas o con desperfectos?", a: "Sí. El estado influye en el valor, pero muchas piezas restauradas conservan un valor importante. Le explicamos la diferencia entre una restauración cuidadosa y una intervención que perjudica a la pieza." },
};

// Bloque que pone en primer plano Madrid y toda España (se repite en las páginas principales).
export const PLACES = {
  t: "places", id: "donde-nos-desplazamos",
  h2: "Nos desplazamos por <em>Madrid y toda España</em>",
  intro: "Trabajamos con usted estén donde estén sus piezas, en Madrid y en el resto de España. Cualquier desplazamiento fuera de Madrid se acuerda antes de viajar.",
  chips: ["Madrid", "Barcelona", "Valencia", "Sevilla", "Bilbao", "Málaga", "Zaragoza", "Palma de Mallorca", "Valladolid", "Granada", "A Coruña", "Santander", "Alicante", "Murcia", "San Sebastián", "Toledo", "Segovia", "Vigo"],
  more: "y cualquier otro punto de España",
  links: [["Madrid y Comunidad de Madrid", "/tasacion-antiguedades-comunidad-de-madrid/"], ["Toda España", "/tasacion-antiguedades-toda-espana/"]],
};
