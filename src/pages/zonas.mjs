// Páginas de zona: Madrid (URL existente), once zonas nuevas, el índice «Dónde trabajamos» y la guía «Dónde vender antigüedades».
// Cada zona tiene su propio contenido (objetos, estilos y preguntas de la zona): no se generan clonando una plantilla con otro nombre.
// Los lugares son zonas a las que nos desplazamos; no son sedes ni tiendas.
// Las referencias de historia del arte («nos interesan…») son orientativas: se formulan como piezas que nos interesan, nunca como compras realizadas.
import { P, FAQ, crumb } from "./shared.mjs";

const pathOf = (slug) => `/tasacion-antiguedades-${slug}/`;

// Enlaces a las nueve categorías, con la intención de búsqueda de quien vende.
const CATS = [
  ["Vender muebles antiguos", "Vargueños, cómodas, consolas y sillería de época.", P.muebles],
  ["Vender cuadros antiguos y tasación de cuadros", "Óleos y tablas de escuelas españolas y europeas.", P.pintura],
  ["Vender plata antigua", "Soperas, juegos de té, candelabros y bandejas.", P.plata],
  ["Vender bronces y esculturas antiguas", "Bronces, mármoles y terracotas.", P.bronces],
  ["Vender porcelana antigua", "Sèvres, Meissen, Buen Retiro y cerámica.", P.porcelana],
  ["Vender relojes antiguos y objetos de arte", "Relojes, tabaqueras, cofres y esmaltes.", P.relojes],
  ["Vender joyas antiguas y tasación de joyas", "Perlas, azabache, coral y joyería española.", P.joyeria],
  ["Vender monedas antiguas y valor de monedas", "Monedas de todas las épocas y materiales.", P.monedas],
  ["Vender un abrigo de piel", "Abrigos, capas, estolas y manguitos antiguos.", P.pieles],
].map(([label, p, href]) => ({ label, p, href }));

export const ZONES = [
{
  slug: "madrid", phone: "madrid", path: P.comunidad, name: "Madrid y Comunidad de Madrid", short: "Madrid",
  sub: "Madrid capital, Toledo, Guadalajara y Alcalá",
  title: "Vender antigüedades en Madrid y su Comunidad",
  description: "Vender antigüedades en Madrid y su Comunidad: compramos y tasamos muebles, cuadros, relojes, plata y joyas. Nos desplazamos a Madrid, Toledo y Guadalajara.",
  area: ["Comunidad de Madrid", "Castilla-La Mancha"],
  eyebrow: "Madrid y Comunidad de Madrid",
  h1: "Vender antigüedades en <em>Madrid y su Comunidad</em>",
  lead: "Nos desplazamos a cualquier barrio de Madrid y a los municipios de la Comunidad, y también a Toledo y Guadalajara. Compramos y tasamos muebles, cuadros, relojes, plata y objetos antiguos.",
  hero: "sillon-heurtaut", img: "bronce-yacente", side: "right",
  h2: "¿Dónde vender antigüedades en Madrid?",
  paras: [
    "Madrid reúne piezas de procedencias muy distintas: mobiliario de las casas del barrio de Salamanca y de Chamberí, colecciones de familias de la sierra y objetos llegados de otras ciudades. Si quiere vender antigüedades en Madrid, puede hacerlo con nosotros sin moverlas de su sitio hasta que decidan los siguientes pasos.",
    "Para saber quién compra antigüedades en su caso, empiece por el formulario: estudiamos su solicitud y, si nos interesa, un anticuario le llama y acuerda con usted cómo ver la pieza.",
  ],
  list: ["Compra de antigüedades sueltas y de conjuntos", "Tasación de antigüedades en Madrid capital y municipios", "Retirada coordinada de las piezas que se compren"],
  factsH2: "Qué nos interesa en Madrid",
  facts: [
    { h3: "Porcelana del Buen Retiro", p: "Nos interesan las piezas de la Real Fábrica del Buen Retiro, del siglo XVIII, y otras manufacturas españolas y europeas." },
    { h3: "Vargueños y mobiliario castellano", p: "Vargueños, taquillones, arcones y sillería de talla española, que en el Museo Cerralbo de Madrid pueden verse como referencia." },
    { h3: "Relojes, plata y damasquinado", p: "Relojes de sobremesa, plata de mesa y piezas de damasquinado toledano, además de cuadros de escuelas españolas y europeas." },
  ],
  placesH2: "Dónde nos desplazamos desde Madrid",
  placesIntro: "Nos desplazamos por los distritos de Madrid y por los municipios de la Comunidad. También a las provincias vecinas de Toledo y Guadalajara. Las piezas voluminosas, como armarios, vitrinas o mesas de comedor, las trasladan empresas especializadas que acordamos con usted.",
  towns: ["Chamberí", "Retiro", "Chamartín", "Salamanca", "Moncloa", "Pozuelo de Alarcón", "Aravaca", "La Moraleja", "Alcobendas", "Las Rozas", "Majadahonda", "Boadilla del Monte", "Alcalá de Henares", "Toledo", "Guadalajara"],
  faq: [
    { q: "¿Quién compra antigüedades en Madrid?", a: "Compran anticuarios, casas de subastas y coleccionistas. Nosotros somos anticuarios: estudiamos su solicitud y, si la pieza nos interesa, la examinamos en persona y le hacemos una oferta. <a href=\"/donde-vender-antiguedades/\">Comparamos las opciones</a> para que decida con calma." },
    { q: "¿Compran piezas de una vivienda de la sierra o de una finca?", a: "Sí. Nos desplazamos por la Comunidad de Madrid y por las provincias vecinas. Cuéntenos en el formulario dónde está la pieza y el tipo de objetos que tiene." },
    { q: "¿Cuánto cuesta una tasación de antigüedades en Madrid?", a: "El estudio de su solicitud es gratuito y sin compromiso. Si necesita un informe de valoración por escrito, por ejemplo para un seguro o una herencia, se lo presupuestamos antes de empezar." },
    { q: "¿Se pueden vender muebles antiguos pesados o de gran tamaño?", a: "Sí. Si compramos, el embalaje y el traslado de piezas grandes se coordinan con empresas especializadas en obras de arte, y se acuerda con usted antes de mover nada." },
  ],
  near: ["castilla-y-leon", "valencia-y-alicante", "zaragoza-y-aragon"],
},
{
  slug: "barcelona-y-cataluna", phone: "barcelona", name: "Barcelona y Cataluña", short: "Barcelona",
  sub: "Barcelona, Girona, Tarragona y Lleida",
  title: "Vender antigüedades en Barcelona y Cataluña",
  description: "Vender antigüedades en Barcelona y Cataluña: compramos y tasamos mobiliario modernista, cuadros, cerámica y monedas. Nos desplazamos a toda la comunidad.",
  area: ["Cataluña"],
  eyebrow: "Barcelona y Cataluña",
  h1: "Vender antigüedades en <em>Barcelona y Cataluña</em>",
  lead: "Nos desplazamos a Barcelona y a toda Cataluña, de la Costa Brava a las tierras del Ebro. Compramos y tasamos mobiliario, pintura, cerámica, vidrio y monedas antiguas.",
  hero: "consola-dorada", img: "sevres-perlas", side: "left",
  h2: "Compro antigüedades en Barcelona: cómo funciona",
  paras: [
    "Cataluña tiene una tradición de artes decorativas muy propia, del mobiliario de los siglos XVII al XIX a la eclosión del Modernismo. Muchas viviendas del Eixample y de las localidades de la costa conservan muebles, cuadros y objetos que nunca se han valorado.",
    "Si quiere vender antigüedades en Barcelona o en cualquier punto de Cataluña, rellene el formulario con unas fotografías. Estudiamos su solicitud y, si nos interesa, un anticuario le llama para acordar los siguientes pasos.",
  ],
  list: ["Mobiliario modernista y catalán de época", "Cuadros, dibujos y grabados", "Cerámica, vidrio y objetos de vitrina", "Monedas y documentos antiguos"],
  factsH2: "Qué nos interesa en Cataluña",
  facts: [
    { h3: "Modernismo", p: "Nos interesa el mobiliario y las artes decorativas del Modernismo, con ebanistas como Gaspar Homar como referencia, además de vidrieras, hierros y lámparas de la época." },
    { h3: "Cerámica y vidrio", p: "Cerámica popular catalana, como la de La Bisbal d'Empordà, azulejería y vidrio soplado antiguo." },
    { h3: "Pintura y monedas", p: "Pintura de la Escuela de Olot y del siglo XIX, y monedas antiguas, entre ellas las acuñadas en la ceca de Barcelona." },
  ],
  placesH2: "Dónde nos desplazamos en Cataluña",
  placesIntro: "Nos desplazamos por las cuatro provincias catalanas: pisos y casas de Barcelona, masías del Ampurdán y del Vallès y casas de veraneo de la costa. Si la pieza está en un edificio con escaleras estrechas, lo tenemos en cuenta al organizar el traslado.",
  towns: ["Barcelona", "Sarrià-Sant Gervasi", "Sitges", "Sant Cugat del Vallès", "Terrassa", "Sabadell", "Girona", "Figueres", "Cadaqués", "Vic", "Tarragona", "Reus", "Lleida"],
  faq: [
    { q: "¿Dónde puedo vender antigüedades en Barcelona?", a: "Puede hacerlo con nosotros desde cualquier punto de Cataluña. Otras vías son las casas de subastas y la venta entre particulares: las comparamos en <a href=\"/donde-vender-antiguedades/\">nuestra guía para vender antigüedades</a>." },
    { q: "¿Compran mobiliario modernista?", a: "Nos interesa el mobiliario modernista y el catalán de época. El valor depende de la autoría, el estado y la procedencia; unas fotografías de marcas, etiquetas y firmas ayudan a estudiar su solicitud." },
    { q: "¿Se desplazan a una masía o a una casa de la Costa Brava?", a: "Sí, nos desplazamos por toda Cataluña: Girona, Tarragona, Lleida y las comarcas del interior. Indíquenos en el formulario la localidad." },
    { q: "¿Valoran monedas y colecciones antiguas en Cataluña?", a: "Sí. Valoramos monedas sueltas y colecciones. La ceca, el año, el metal y la conservación influyen en el valor; se lo explicamos al examinarlas." },
  ],
  near: ["zaragoza-y-aragon", "valencia-y-alicante", "bilbao-y-pais-vasco"],
},
{
  slug: "valencia-y-alicante", phone: "barcelona", name: "Valencia y Alicante", short: "Valencia",
  sub: "Valencia, Alicante, Castellón y la costa",
  title: "Compramos antigüedades en Valencia y Alicante",
  description: "Compramos antigüedades en Valencia y Alicante: cerámica de Manises, azulejería, vargueños, cuadros y plata. Tasación gratuita y sin compromiso en la región.",
  area: ["Comunitat Valenciana"],
  eyebrow: "Valencia y Alicante",
  h1: "Compramos antigüedades en <em>Valencia y Alicante</em>",
  lead: "Nos desplazamos a Valencia, Alicante y Castellón y a las localidades de la costa y del interior. Compramos cerámica, azulejería, muebles, pintura, plata y joyas antiguas.",
  hero: "bargueno-valencia", img: "vargueno-detalle", side: "right",
  h2: "Tasación de antigüedades en Valencia y la Comunitat",
  paras: [
    "La Comunitat Valenciana tiene una larga tradición cerámica y de azulejería, además de mobiliario de talla y taracea, pintura de escuela valenciana y muchas segundas residencias de la costa con piezas de procedencias distintas.",
    "Si quiere vender antigüedades en Valencia o en Alicante, el primer paso es el formulario con unas fotografías. Estudiamos su solicitud y, si nos interesa, le contactamos para acordar cómo ver la pieza.",
  ],
  list: ["Cerámica y azulejería de Manises y Paterna", "Muebles de talla y taracea", "Pintura de escuela valenciana", "Plata, joyas y abanicos antiguos"],
  factsH2: "Qué nos interesa en la Comunitat Valenciana",
  facts: [
    { h3: "Cerámica y azulejos", p: "Nos interesan las cerámicas de Manises y Paterna, los azulejos antiguos y las piezas de la Real Fábrica de l'Alcora, del siglo XVIII." },
    { h3: "Mobiliario y talla", p: "Bargueños y vargueños, arcones y sillería de talla española, como los que se conservan en el Museo de Bellas Artes de Valencia." },
    { h3: "Pintura y arte del XIX", p: "Cuadros de escuela valenciana y de la pintura de los siglos XIX y XX, con la luz del Mediterráneo como una de sus señas." },
  ],
  placesH2: "Dónde nos desplazamos en la Comunitat",
  placesIntro: "Nos desplazamos por las tres provincias: pisos de Valencia y Alicante, alquerías y casas de la huerta, villas de la costa y segundas residencias. El transporte de cerámica y vidrio, frágiles, se organiza con embalaje a medida.",
  towns: ["Valencia", "Alicante", "Castellón de la Plana", "Elche", "Gandía", "Dénia", "Jávea", "Benidorm", "Torrevieja", "Alcoy", "Sagunto", "Xàtiva"],
  faq: [
    { q: "¿Compran cerámica y azulejos antiguos?", a: "Sí, nos interesa la cerámica antigua, sobre todo la de calidad y bien conservada. El valor depende de la manufactura, la época, el decorado y los desperfectos." },
    { q: "¿Valoran antigüedades en una casa de la costa o una segunda residencia?", a: "Sí. Muchas segundas residencias contienen colecciones de procedencias diversas. Nos desplazamos y estudiamos con usted qué piezas pueden interesarnos." },
    { q: "¿Qué hago con un vargueño o un arcón que he heredado en Valencia?", a: "Fotografíe la pieza entera, el interior de los cajones y los herrajes, y rellene el formulario. Estudiamos su solicitud; si nos interesa, la examinamos en persona." },
    { q: "¿Trabajan también en Castellón y en el interior de Alicante?", a: "Sí, trabajamos en las tres provincias, de la costa al interior." },
  ],
  near: ["murcia", "barcelona-y-cataluna", "zaragoza-y-aragon"],
},
{
  slug: "sevilla-y-andalucia-occidental", phone: "madrid", name: "Sevilla y Andalucía occidental", short: "Sevilla",
  sub: "Sevilla, Córdoba, Cádiz, Huelva y Jerez",
  title: "Tasación de antigüedades en Sevilla y Andalucía",
  description: "Tasación de antigüedades en Sevilla y Andalucía occidental: platería, cerámica de Triana, cuadros y arte colonial. Compramos en Córdoba, Cádiz y Huelva.",
  area: ["Andalucía"],
  eyebrow: "Sevilla y Andalucía occidental",
  h1: "Tasación de antigüedades en <em>Sevilla y Andalucía occidental</em>",
  lead: "Nos desplazamos a Sevilla, Córdoba, Cádiz y Huelva. Tasamos y compramos platería, cerámica, mobiliario, pintura y objetos antiguos de casas urbanas, haciendas y cortijos.",
  hero: "reloj-bellver-porcelana", img: "retrato-andaluz", side: "left",
  h2: "Tasar antigüedades en Sevilla: qué miramos",
  paras: [
    "Sevilla fue durante siglos puerta del comercio con América, y se nota en las casas y colecciones de la región: platería, mobiliario de influencia mudéjar, pintura de escuela andaluza y piezas que llegaron de ultramar.",
    "Si quiere tasar una antigüedad en Sevilla, Córdoba o Cádiz, rellene el formulario con unas fotografías. Estudiamos su solicitud y, si nos interesa, un anticuario le llama.",
  ],
  list: ["Platería civil y religiosa", "Cerámica y azulejería", "Pintura de escuela andaluza", "Mobiliario y objetos de arte colonial"],
  factsH2: "Qué nos interesa en Andalucía occidental",
  facts: [
    { h3: "Platería", p: "Nos interesa la platería sevillana y cordobesa, de bandejas y candelabros a juegos de mesa, con sus punzones de contraste." },
    { h3: "Cerámica de Triana", p: "Cerámica y azulejería de Triana y de otros alfares andaluces, además de piezas de loza antigua." },
    { h3: "Pintura y arte colonial", p: "Pintura de escuela sevillana, retratos de caballeros y objetos de ultramar, como arcones, marfiles y plata de origen americano." },
  ],
  placesH2: "Dónde nos desplazamos en Andalucía occidental",
  placesIntro: "Nos desplazamos por las provincias de Sevilla, Córdoba, Cádiz y Huelva: casas del casco histórico, haciendas del Aljarafe, cortijos y viviendas de la costa gaditana. En patios y casas con escaleras o accesos estrechos, organizamos el traslado de cada pieza con cuidado.",
  towns: ["Sevilla", "Aljarafe", "Córdoba", "Jerez de la Frontera", "Cádiz", "El Puerto de Santa María", "Sanlúcar de Barrameda", "Huelva", "Carmona", "Écija", "Ronda"],
  faq: [
    { q: "¿Compran plata antigua en Sevilla y Córdoba?", a: "Sí. La plata se valora por el platero, la época y el trabajo, no solo por su peso. Fotografíe las marcas o punzones, si los tiene, y le decimos si nos interesa." },
    { q: "¿Valoran objetos de una hacienda o de un cortijo?", a: "Sí. Nos desplazamos y estudiamos el conjunto con usted: mobiliario, cuadros, cerámica, plata y objetos de colección." },
    { q: "¿Cómo tasar una antigüedad que viene de América?", a: "Fotografíe la pieza y cualquier documento que tenga. Estudiamos su solicitud; para comprar, necesitamos poder acreditar la propiedad y la procedencia legal." },
    { q: "¿Trabajan en Cádiz y Huelva, además de en Sevilla?", a: "Sí, en toda Andalucía occidental. Para Málaga, Granada y la Andalucía oriental, consulte la zona de Málaga y la Costa del Sol." },
  ],
  near: ["malaga-y-costa-del-sol", "murcia", "castilla-y-leon"],
},
{
  slug: "malaga-y-costa-del-sol", phone: "madrid", name: "Málaga y Costa del Sol", short: "Málaga",
  sub: "Málaga, Marbella, Granada y Almería",
  title: "Vender antigüedades en Málaga y Costa del Sol",
  description: "Vender antigüedades en Málaga y la Costa del Sol: compramos y tasamos mobiliario, cuadros, joyas, plata y relojes en viviendas y villas. Granada y Almería.",
  area: ["Andalucía"],
  eyebrow: "Málaga y Costa del Sol",
  h1: "Vender antigüedades en <em>Málaga y la Costa del Sol</em>",
  lead: "Nos desplazamos a Málaga, Marbella, Estepona y Nerja, y también a Granada, Almería y Jaén. Compramos mobiliario, pintura, joyas, plata y relojes de viviendas y villas.",
  hero: "busto-canova", img: "estuche-te", side: "right",
  h2: "Vender antigüedades en Málaga: cuándo tiene sentido",
  paras: [
    "En la Costa del Sol hay muchas villas y segundas residencias con colecciones reunidas a lo largo de décadas: muebles, cuadros, alfombras, plata, relojes y objetos de procedencias muy variadas, de España y de otros países.",
    "Si va a vender antigüedades en Málaga o en la costa, o debe decidir qué hacer con las piezas de una vivienda que se vende, rellene el formulario con unas fotografías. Estudiamos su solicitud y, si nos interesa, le contactamos.",
  ],
  list: ["Mobiliario, espejos y sillería de época", "Joyas, relojes y plata de mesa", "Cuadros y esculturas", "Colecciones reunidas en la costa"],
  factsH2: "Qué nos interesa en la Costa del Sol",
  facts: [
    { h3: "Colecciones de procedencia variada", p: "Muchas casas reúnen piezas de orígenes diversos. Nos interesa el conjunto coherente y la pieza suelta de calidad, sea cual sea su procedencia." },
    { h3: "Joyas, relojes y plata", p: "Joyería antigua, relojes de sobremesa y de pulsera, y plata de mesa: piezas fáciles de transportar y con mercado activo." },
    { h3: "Granada y Andalucía oriental", p: "En Granada nos interesan las taraceas, los muebles de influencia nazarí y la cerámica, además de plata y cuadros." },
  ],
  placesH2: "Dónde nos desplazamos en la Costa del Sol",
  placesIntro: "Nos desplazamos por la costa malagueña, del Rincón de la Victoria a Estepona, y a las provincias de Granada, Almería y Jaén. En urbanizaciones y villas con acceso controlado, acordamos con usted el día y la hora.",
  towns: ["Málaga", "Marbella", "Estepona", "Benalmádena", "Fuengirola", "Mijas", "Nerja", "Antequera", "Granada", "Almería", "Jaén"],
  faq: [
    { q: "¿Compran antigüedades en una villa de Marbella o de la costa?", a: "Sí. Nos desplazamos por la Costa del Sol y estudiamos con usted el conjunto de la vivienda: mobiliario, cuadros, alfombras, plata, joyas y relojes." },
    { q: "¿Compran piezas de procedencia extranjera?", a: "Sí, nos interesa la calidad de la pieza, no su origen. Para comprar, necesitamos poder acreditar la propiedad y la procedencia legal." },
    { q: "¿Y si tengo que vender el contenido de una vivienda con prisa?", a: "Cuéntenoslo en el formulario. Estudiamos su solicitud con la mayor agilidad posible y le decimos con claridad qué piezas nos interesan." },
    { q: "¿Trabajan en Granada, Almería y Jaén?", a: "Sí, nos desplazamos a toda Andalucía oriental desde esta zona." },
  ],
  near: ["sevilla-y-andalucia-occidental", "murcia", "valencia-y-alicante"],
},
{
  slug: "bilbao-y-pais-vasco", phone: "barcelona", name: "Bilbao y País Vasco", short: "Bilbao",
  sub: "Bilbao, San Sebastián, Vitoria y Pamplona",
  title: "Compramos antigüedades en Bilbao y País Vasco",
  description: "Compramos antigüedades en Bilbao y el País Vasco: damasquinado de Éibar, arcas, plata y cuadros. Tasación gratuita en San Sebastián, Vitoria y Pamplona.",
  area: ["País Vasco", "Navarra"],
  eyebrow: "Bilbao y País Vasco",
  h1: "Compramos antigüedades en <em>Bilbao y el País Vasco</em>",
  lead: "Nos desplazamos a Bilbao, San Sebastián y Vitoria, y a Pamplona y el resto de Navarra. Compramos mobiliario, pintura, plata, damasquinado y objetos antiguos de pisos y caseríos.",
  hero: "sopera-weyhe", img: "caja-oro-bodson", side: "left",
  h2: "Anticuarios que compran en el País Vasco",
  paras: [
    "Entre los palacios de Neguri y Getxo, los pisos del Ensanche bilbaíno, los caseríos del interior y las casas de San Sebastián hay colecciones que reflejan la prosperidad industrial y comercial de los siglos XIX y XX.",
    "Si quiere saber quién compra antigüedades en Bilbao o en el País Vasco, rellene el formulario con unas fotografías: estudiamos su solicitud y, si nos interesa, un anticuario le llama.",
  ],
  list: ["Plata y objetos de mesa", "Mobiliario burgués del XIX y de caserío", "Pintura vasca y española", "Damasquinado, hierros antiguos y arcas"],
  factsH2: "Qué nos interesa en el País Vasco",
  facts: [
    { h3: "Damasquinado de Éibar", p: "Nos interesan las piezas de damasquinado de Éibar y otros trabajos de hierro antiguo, como cajas, joyas y objetos de escritorio." },
    { h3: "Arcas y mobiliario de caserío", p: "Arcas y arcones de madera tallada, y mobiliario de caserío o de casa de indianos, cuando conserva su talla y herrajes originales." },
    { h3: "Pintura vasca", p: "Pintura de los siglos XIX y XX, con Ignacio Zuloaga como referencia, y retratos, marinas y paisajes de escuela española." },
  ],
  placesH2: "Dónde nos desplazamos en el País Vasco y Navarra",
  placesIntro: "Nos desplazamos por las tres provincias vascas y por Navarra: pisos del Ensanche de Bilbao, casas de la costa, caseríos y villas de Getxo. En el casco viejo y en edificios sin ascensor, planificamos el traslado con cuidado.",
  towns: ["Bilbao", "Getxo", "San Sebastián", "Hondarribia", "Vitoria-Gasteiz", "Éibar", "Barakaldo", "Bermeo", "Pamplona", "Tudela"],
  faq: [
    { q: "¿Compran piezas de damasquinado de Éibar?", a: "Sí, nos interesa el damasquinado antiguo de calidad. Fotografíe la pieza por delante, por detrás y cualquier marca, y estudiamos su solicitud." },
    { q: "¿Valoran los objetos de una casa de indianos o de un caserío?", a: "Sí. Estudiamos con usted el conjunto: mobiliario, plata, cuadros, cerámica y objetos de colección." },
    { q: "¿Compran plata y relojes de familias bilbaínas?", a: "Sí, nos interesa la plata de mesa y los relojes de calidad. Fotografíe marcas y firmas para que podamos estudiar su solicitud." },
    { q: "¿Trabajan también en Navarra?", a: "Sí. Desde esta zona nos desplazamos a Pamplona y al resto de Navarra." },
  ],
  near: ["zaragoza-y-aragon", "asturias-y-cantabria", "castilla-y-leon"],
},
{
  slug: "zaragoza-y-aragon", phone: "barcelona", name: "Zaragoza y Aragón", short: "Zaragoza",
  sub: "Zaragoza, Huesca, Teruel y el Pirineo",
  title: "Tasación de antigüedades en Zaragoza y Aragón",
  description: "Tasación de antigüedades en Zaragoza y Aragón: mobiliario aragonés, cerámica de Muel, cuadros y grabados. Compramos en Huesca, Teruel y el Pirineo.",
  area: ["Aragón"],
  eyebrow: "Zaragoza y Aragón",
  h1: "Tasación de antigüedades en <em>Zaragoza y Aragón</em>",
  lead: "Nos desplazamos a Zaragoza, Huesca y Teruel, y a los valles del Pirineo. Tasamos y compramos mobiliario, cuadros, grabados, cerámica y objetos de casas urbanas y de piedra.",
  hero: "bargueno-goya", img: "goya-toros", side: "right",
  h2: "Tasación de antigüedades en Aragón: cómo es",
  paras: [
    "Aragón combina grandes casas de Zaragoza con casas de piedra del Pirineo y del Maestrazgo. Cada una conserva objetos distintos: del mobiliario de talla al grabado, la cerámica o los hierros de forja.",
    "Si quiere tasar antigüedades en Zaragoza, en Huesca o en Teruel, rellene el formulario con unas fotografías. Estudiamos su solicitud y, si nos interesa, le contactamos.",
  ],
  list: ["Mobiliario aragonés de talla", "Cuadros, dibujos y grabados", "Cerámica y objetos de hierro", "Piezas de casas de piedra del Pirineo"],
  factsH2: "Qué nos interesa en Aragón",
  facts: [
    { h3: "Mobiliario aragonés", p: "Arcones, bargueños y mesas de talla y taracea, con la casa natal de Goya en Fuendetodos como una referencia de interiores aragoneses." },
    { h3: "Grabados y pintura", p: "Grabados, dibujos y cuadros de los siglos XVIII y XIX. Goya, aragonés, ha marcado el interés por el grabado español." },
    { h3: "Cerámica de Muel", p: "Cerámica popular y de alfar de Muel, loza antigua y piezas de cobre y hierro de uso doméstico." },
  ],
  placesH2: "Dónde nos desplazamos en Aragón",
  placesIntro: "Nos desplazamos por Zaragoza, Huesca y Teruel, y a pueblos de montaña y valles donde las distancias son largas. Cuando la vivienda está lejos, lo planificamos con usted para agrupar la visita con otros desplazamientos.",
  towns: ["Zaragoza", "Huesca", "Teruel", "Jaca", "Barbastro", "Calatayud", "Alcañiz", "Tarazona", "Albarracín", "Ejea de los Caballeros"],
  faq: [
    { q: "¿Compran grabados y dibujos antiguos?", a: "Sí. Valoramos la autoría, el estado del papel y la tirada. Fotografíe la hoja entera y los márgenes." },
    { q: "¿Se desplazan a un pueblo del Pirineo o de Teruel?", a: "Sí. Nos desplazamos por todo Aragón; indíquenos la localidad en el formulario y organizamos el viaje con usted." },
    { q: "¿Valoran mobiliario de talla de una casa de piedra?", a: "Sí. Nos interesa el mobiliario de talla y de época en buen estado, y también el que necesita restauración: le explicamos cuánto influye en el valor." },
    { q: "¿Cómo vendo antigüedades heredadas en Zaragoza?", a: "Empiece por el formulario y consulte nuestra <a href=\"/tasacion-herencias-madrid/\">página de tasación de herencias</a>, donde explicamos cómo trabajamos con varios herederos." },
  ],
  near: ["barcelona-y-cataluna", "bilbao-y-pais-vasco", "castilla-y-leon"],
},
{
  slug: "galicia", phone: "madrid", name: "Galicia", short: "Galicia",
  sub: "A Coruña, Vigo, Santiago, Lugo y Ourense",
  title: "Vender antigüedades en Galicia",
  description: "Vender antigüedades en Galicia: compramos y tasamos azabache, cerámica de Sargadelos y Buño, mobiliario y cuadros en pazos, casas y pisos gallegos.",
  area: ["Galicia"],
  eyebrow: "Galicia",
  h1: "Vender antigüedades en <em>Galicia</em>",
  lead: "Nos desplazamos a A Coruña, Vigo, Santiago, Lugo, Ourense y Pontevedra. Compramos y tasamos mobiliario, cerámica, azabache, plata y pintura de pazos, casas y pisos gallegos.",
  hero: "bronce-termino", img: "meissen-helado", side: "left",
  h2: "Dónde vender antigüedades en Galicia",
  paras: [
    "Los pazos, las casas de las rías y los pisos de las ciudades gallegas guardan colecciones que en muchos casos han pasado de generación en generación sin valorarse.",
    "Si quiere vender antigüedades en Galicia, rellene el formulario con unas fotografías de las piezas. Estudiamos su solicitud y, si nos interesa, un anticuario le llama para acordar los siguientes pasos.",
  ],
  list: ["Mobiliario y cuadros de pazos y casas señoriales", "Cerámica de Sargadelos y de Buño", "Azabache y joyería antigua", "Plata, porcelana y objetos de mesa"],
  factsH2: "Qué nos interesa en Galicia",
  facts: [
    { h3: "Azabache compostelano", p: "Nos interesan las piezas de azabache, material que se ha trabajado en Santiago de Compostela desde hace siglos: amuletos, colgantes y joyas." },
    { h3: "Cerámica gallega", p: "Cerámica antigua de Sargadelos, del siglo XIX, y piezas de alfar tradicional como las de Buño." },
    { h3: "Pazos y casas de las rías", p: "Mobiliario de talla, arcas, cuadros y plata de pazos y casas señoriales de las Rías Baixas y de la Mariña." },
  ],
  placesH2: "Dónde nos desplazamos en Galicia",
  placesIntro: "Nos desplazamos por las cuatro provincias gallegas, de las ciudades a las aldeas del interior. Muchas viviendas están en lugares apartados: lo organizamos con usted para que el desplazamiento tenga sentido y el traslado sea cuidadoso.",
  towns: ["A Coruña", "Santiago de Compostela", "Vigo", "Pontevedra", "Lugo", "Ourense", "Ferrol", "Sanxenxo", "Baiona", "Ribadeo", "Betanzos"],
  faq: [
    { q: "¿Compran azabache y joyas antiguas gallegas?", a: "Sí, nos interesa el azabache tallado de calidad y la joyería antigua. Fotografíe la pieza por delante y por detrás y cualquier marca." },
    { q: "¿Valoran los muebles y objetos de un pazo?", a: "Sí. Estudiamos con usted el conjunto, de arcas y mesas a cuadros, cerámica y plata. Cuéntenos en el formulario qué tiene y dónde está." },
    { q: "¿Se desplazan a aldeas o a casas de difícil acceso?", a: "Sí, nos desplazamos por toda Galicia. Indíquenos la localidad y organizamos el viaje con usted." },
    { q: "¿Qué pasa con las piezas de una herencia repartida entre varios hermanos?", a: "Hablamos con todas las partes que usted indique. Lea cómo funciona en <a href=\"/tasacion-herencias-madrid/\">tasación de herencias</a>." },
  ],
  near: ["asturias-y-cantabria", "castilla-y-leon", "bilbao-y-pais-vasco"],
},
{
  slug: "asturias-y-cantabria", phone: ["madrid", "barcelona"], phoneLabels: { madrid: "Asturias", barcelona: "Cantabria" }, name: "Asturias y Cantabria", short: "Asturias y Cantabria",
  sub: "Oviedo, Gijón, Santander y los Picos de Europa",
  title: "Compramos antigüedades en Asturias y Cantabria",
  description: "Compramos antigüedades en Asturias y Cantabria: casonas, casas de indianos, azabache, plata y cuadros. Tasación gratuita en Oviedo, Gijón y Santander.",
  area: ["Principado de Asturias", "Cantabria"],
  eyebrow: "Asturias y Cantabria",
  h1: "Compramos antigüedades en <em>Asturias y Cantabria</em>",
  lead: "Nos desplazamos a Oviedo, Gijón y Santander, a la costa cantábrica y a los valles del interior. Compramos mobiliario, plata, pintura y objetos de casonas y casas de indianos.",
  hero: "paisaje-koch", img: "sopera-lamerie", side: "right",
  h2: "Quién compra antigüedades en la cornisa cantábrica",
  paras: [
    "Las casonas montañesas con escudo, los palacetes de la costa y las casas de indianos que regresaron de América conservan mobiliario, plata, pintura y objetos traídos de ultramar.",
    "Si quiere vender antigüedades en Asturias o en Cantabria, rellene el formulario con unas fotografías. Estudiamos su solicitud y, si nos interesa, le contactamos.",
  ],
  list: ["Plata de mesa y objetos de casas de indianos", "Mobiliario de casonas montañesas", "Pintura y grabados", "Azabache asturiano y joyería"],
  factsH2: "Qué nos interesa en la cornisa cantábrica",
  facts: [
    { h3: "Casas de indianos", p: "Nos interesan los objetos que volvieron de América con los indianos: mobiliario, plata, relojes y piezas de colección." },
    { h3: "Casonas montañesas", p: "Mobiliario de talla, arcones y piezas con escudos de armas procedentes de casonas de Cantabria y de Asturias." },
    { h3: "Azabache y joyas", p: "Azabache asturiano tallado, ligado a la tradición de los peregrinos, y joyería antigua." },
  ],
  placesH2: "Dónde nos desplazamos en Asturias y Cantabria",
  placesIntro: "Nos desplazamos por las dos comunidades: ciudades, villas marineras, valles y pueblos del interior. Algunas piezas cuentan con escudos u otros elementos que conviene fotografiar: se lo indicamos en el formulario.",
  towns: ["Oviedo", "Gijón", "Avilés", "Llanes", "Ribadesella", "Cangas de Onís", "Santander", "Santillana del Mar", "Comillas", "Laredo", "Torrelavega"],
  faq: [
    { q: "¿Compran objetos de una casa de indianos?", a: "Sí. Nos interesa el conjunto y las piezas sueltas de calidad: mobiliario, plata, relojes y objetos traídos de ultramar." },
    { q: "¿Valoran mobiliario de una casona con escudo?", a: "Sí. Fotografíe la pieza entera, el detalle del escudo y los herrajes. Estudiamos su solicitud y, si nos interesa, la examinamos en persona." },
    { q: "¿Tasan colecciones de monedas y de relojes en Asturias y Cantabria?", a: "Sí. Valoramos monedas y relojes antiguos, sueltos o en colección." },
    { q: "¿Cómo se hace una tasación de antigüedades en Santander?", a: "Rellene el formulario con fotografías y cuéntenos qué tiene. Estudiamos su solicitud; si nos interesa, un anticuario le llama y acuerda con usted los siguientes pasos." },
  ],
  near: ["galicia", "bilbao-y-pais-vasco", "castilla-y-leon"],
},
{
  slug: "castilla-y-leon", phone: "madrid", name: "Castilla y León", short: "Castilla y León",
  sub: "Valladolid, Burgos, León, Salamanca y Segovia",
  title: "Tasación de antigüedades en Castilla y León",
  description: "Tasación de antigüedades en Castilla y León: escultura policromada, vargueños, cuadros y monedas. Nos desplazamos a Valladolid, Burgos, León y Salamanca.",
  area: ["Castilla y León"],
  eyebrow: "Castilla y León",
  h1: "Tasación de antigüedades en <em>Castilla y León</em>",
  lead: "Nos desplazamos a Valladolid, Burgos, León, Salamanca, Segovia y al resto de la comunidad. Tasamos y compramos escultura, mobiliario castellano, cuadros, monedas y objetos de casas solariegas.",
  hero: "cabeza-castellana", img: "vargueno-taquillon", side: "left",
  h2: "Tasar antigüedades en Castilla y León: qué miramos",
  paras: [
    "Castilla y León reúne algunas de las ciudades con más historia de España y casas solariegas que conservan mobiliario de talla castellana, escultura de tradición religiosa, cuadros y objetos acumulados durante generaciones.",
    "Si quiere tasar o vender antigüedades en Valladolid, Burgos, Salamanca o cualquier otra provincia, rellene el formulario con fotografías. Estudiamos su solicitud y, si nos interesa, un anticuario le llama.",
  ],
  list: ["Escultura policromada y talla religiosa", "Mobiliario castellano y vargueños", "Pintura de escuela castellana", "Monedas antiguas y documentos"],
  factsH2: "Qué nos interesa en Castilla y León",
  facts: [
    { h3: "Escultura y talla castellana", p: "La escuela de escultura de Valladolid ha marcado el gusto por la talla policromada. Nos interesan la escultura y la talla de calidad, con la documentación de su procedencia." },
    { h3: "Mobiliario castellano", p: "Vargueños, taquillones, arcones, sillas de cadera y sillería de fraileros, de nogal y con herrajes de hierro." },
    { h3: "Monedas e historia", p: "Monedas medievales y modernas, entre ellas las de la Casa de la Moneda de Segovia, y documentos y libros antiguos." },
  ],
  placesH2: "Dónde nos desplazamos en Castilla y León",
  placesIntro: "Nos desplazamos a las nueve provincias: casas solariegas, palacetes, pisos de las capitales y casas de pueblo. Las distancias son largas, por lo que organizamos los viajes con usted. Para piezas de interés histórico, le indicamos qué documentación conviene reunir.",
  towns: ["Valladolid", "Burgos", "León", "Salamanca", "Segovia", "Ávila", "Zamora", "Palencia", "Soria", "Ponferrada", "Aranda de Duero", "Medina del Campo"],
  faq: [
    { q: "¿Compran escultura religiosa y talla policromada?", a: "Nos interesa la escultura de calidad. Algunas piezas de interés histórico requieren documentación y autorizaciones: consúltenoslo antes de enviar nada." },
    { q: "¿Se desplazan a una casa solariega o a un pueblo?", a: "Sí, nos desplazamos por las nueve provincias. Indíquenos la localidad en el formulario y organizamos el viaje con usted." },
    { q: "¿Qué documentación necesito para vender una pieza antigua?", a: "Para comprar, necesitamos poder acreditar la propiedad y la procedencia legal. Le indicamos qué documentos conviene reunir en cada caso." },
    { q: "¿Valoran colecciones de monedas?", a: "Sí. Valoramos monedas sueltas y colecciones: la ceca, el año, el metal y la conservación influyen en el valor." },
  ],
  near: ["madrid", "galicia", "zaragoza-y-aragon"],
},
{
  slug: "murcia", phone: "madrid", name: "Murcia", short: "Murcia",
  sub: "Murcia, Cartagena, Lorca y Albacete",
  title: "Vender antigüedades en la Región de Murcia",
  description: "Vender antigüedades en la Región de Murcia: compramos y tasamos imaginería, seda, mobiliario, cuadros y plata en Murcia, Cartagena, Lorca y alrededores.",
  area: ["Región de Murcia"],
  eyebrow: "Región de Murcia",
  h1: "Vender antigüedades en la <em>Región de Murcia</em>",
  lead: "Nos desplazamos a Murcia, Cartagena, Lorca y a la huerta y la costa. Compramos y tasamos mobiliario, escultura, cuadros, plata y objetos antiguos.",
  hero: "bronce-hercules", img: "salon-burdeos", side: "right",
  h2: "Dónde vender antigüedades en Murcia",
  paras: [
    "La Región de Murcia tiene una tradición artesana y devocional muy marcada, con casas de la huerta, palacetes de Cartagena, casas de Lorca y segundas residencias del Mar Menor.",
    "Si quiere vender antigüedades en Murcia o tasar las de una vivienda, rellene el formulario con unas fotografías. Estudiamos su solicitud y, si nos interesa, un anticuario le llama para acordar los siguientes pasos.",
  ],
  list: ["Escultura y talla de tradición murciana", "Mobiliario y cuadros", "Plata y joyería", "Objetos de colección y monedas"],
  factsH2: "Qué nos interesa en la Región de Murcia",
  facts: [
    { h3: "Imaginería", p: "Nos interesa la escultura de tradición murciana, con Francisco Salzillo como gran referencia, siempre con la documentación de su procedencia." },
    { h3: "Seda y objetos de vitrina", p: "Textiles antiguos, abanicos y objetos de vitrina vinculados a la tradición sedera de la huerta murciana." },
    { h3: "Casas de Cartagena y del Mar Menor", p: "Mobiliario, cuadros y plata de palacetes de Cartagena y de las segundas residencias de la costa." },
  ],
  placesH2: "Dónde nos desplazamos en Murcia",
  placesIntro: "Nos desplazamos por toda la región, de la huerta de Murcia a la costa del Mar Menor y del Mediterráneo, y también a Albacete. Las piezas frágiles se trasladan con embalaje a medida.",
  towns: ["Murcia", "Cartagena", "Lorca", "Molina de Segura", "Águilas", "Cieza", "Caravaca de la Cruz", "San Pedro del Pinatar", "La Manga", "Albacete"],
  faq: [
    { q: "¿Compran escultura religiosa y objetos devocionales?", a: "Nos interesa la escultura de calidad. Algunas piezas de interés histórico requieren documentación y autorizaciones: consúltenoslo antes de enviar nada." },
    { q: "¿Valoran objetos de una casa de la huerta o del Mar Menor?", a: "Sí. Estudiamos con usted el conjunto: mobiliario, cuadros, plata, cerámica y objetos de colección." },
    { q: "¿Trabajan también en Albacete?", a: "Sí, desde esta zona nos desplazamos a Albacete y a su provincia." },
    { q: "¿Cómo pido la tasación de unas antigüedades en Cartagena?", a: "Rellene el formulario con fotografías y cuéntenos qué tiene. Estudiamos su solicitud; si nos interesa, un anticuario le llama." },
  ],
  near: ["valencia-y-alicante", "malaga-y-costa-del-sol", "sevilla-y-andalucia-occidental"],
},
];

const zoneByslug = Object.fromEntries(ZONES.map((z) => [z.slug, z]));
const hrefOf = (z) => z.path || pathOf(z.slug);
ZONES.forEach((z) => { z.path = hrefOf(z); });
export const zoneHref = (slug) => zoneByslug[slug].path;

const stepsZona = (z) => [
  { h3: "Formulario y fotografías", p: "Rellene el formulario e indique la localidad. Adjunte unas fotografías nítidas de sus piezas." },
  { h3: "Estudio de su solicitud", p: "Nuestros anticuarios la estudian: identificación, época, autoría, estado de conservación, rareza y demanda del mercado." },
  { h3: "Le contactamos", p: `Si su solicitud nos interesa, un anticuario le llama para acordar los siguientes pasos. Nos desplazamos a ${z.short === "Madrid" ? "Madrid y su Comunidad" : z.name}.` },
];

const makeZone = (z) => ({
  path: z.path,
  title: [" | Grupo Anticuarios", " | Anticuarios"].map((x) => z.title + x).find((t) => t.length <= 62) || z.title,
  description: z.description,
  crumbs: crumb(["Dónde trabajamos", P.donde], [z.name, z.path]),
  service: { name: `Tasación y compra de antigüedades en ${z.name}`, type: "Tasación y compra de antigüedades", free: true, area: z.area.map((n) => ({ "@type": "AdministrativeArea", name: n })) },
  phones: [].concat(z.phone), phoneLabels: z.phoneLabels,
  hero: { eyebrow: z.eyebrow, h1: z.h1, lead: z.lead, img: z.hero, phone: true },
  blocks: [
    { t: "split", side: z.side, ratio: "land", h2: z.h2, paras: z.paras, list: z.list, img: z.img },
    { t: "facts", alt: true, h2: z.factsH2, items: z.facts },
    { t: "places", id: "desplazamientos", h2: z.placesH2, intro: z.placesIntro, chips: z.towns, more: "y alrededores", links: [["Todas las zonas", P.donde]], label: `Localidades de ${z.name} a las que nos desplazamos` },
    { t: "steps", h2: `Cómo vender o tasar antigüedades en ${z.short === "Madrid" ? "Madrid" : z.short}`, items: stepsZona(z) },
    { t: "links", alt: true, h2: `Qué compramos en ${z.name}`, intro: "Cada tipo de pieza tiene su página, con lo que miramos y las preguntas más habituales.", items: CATS },
    {
      t: "links", h2: "Otras zonas y guías",
      items: [
        ...z.near.map((s) => ({ label: zoneByslug[s].name, p: zoneByslug[s].sub, href: zoneByslug[s].path })),
        { label: "Dónde vender antigüedades", p: "Anticuario, subasta o particular: comparamos las opciones.", href: P.vender },
        { label: "Todas las zonas", p: "Las once zonas a las que nos desplazamos.", href: P.donde },
      ],
    },
  ],
  faq: z.faq,
});

// ── Mapa interactivo: ciudades de referencia (latitud, longitud) y la zona a la que enlaza cada una ──
// side: lado de la etiqueta (r, l, t, b). Las posiciones son esquemáticas, no cartográficas.
const C = (name, lat, lon, slug, side = "r") => ({ name, lat, lon, zone: slug, href: zoneByslug[slug].path, side });
export const MAP_BLOCK = {
  t: "map", id: "mapa", dark: true,
  h2: "Las ciudades <em>de referencia</em>",
  intro: "Pulse una ciudad para ver la zona en la que trabajamos y qué piezas nos interesan allí. Nos desplazamos también a los municipios cercanos.",
  cities: [
    C("Madrid", 40.42, -3.70, "madrid", "r"), C("Toledo", 39.86, -4.02, "madrid", "l"),
    C("Barcelona", 41.39, 2.17, "barcelona-y-cataluna", "b"), C("Girona", 41.98, 2.82, "barcelona-y-cataluna", "r"), C("Tarragona", 41.12, 1.25, "barcelona-y-cataluna", "b"), C("Lleida", 41.62, 0.62, "barcelona-y-cataluna", "t"),
    C("Valencia", 39.47, -0.38, "valencia-y-alicante", "r"), C("Castellón", 39.99, -0.04, "valencia-y-alicante", "r"), C("Alicante", 38.35, -0.48, "valencia-y-alicante", "r"),
    C("Sevilla", 37.39, -5.98, "sevilla-y-andalucia-occidental", "b"), C("Córdoba", 37.89, -4.78, "sevilla-y-andalucia-occidental", "t"), C("Cádiz", 36.53, -6.29, "sevilla-y-andalucia-occidental", "l"), C("Huelva", 37.26, -6.95, "sevilla-y-andalucia-occidental", "l"),
    C("Málaga", 36.72, -4.42, "malaga-y-costa-del-sol", "b"), C("Granada", 37.18, -3.60, "malaga-y-costa-del-sol", "r"), C("Almería", 36.84, -2.46, "malaga-y-costa-del-sol", "r"),
    C("Bilbao", 43.26, -2.93, "bilbao-y-pais-vasco", "b"), C("San Sebastián", 43.32, -1.98, "bilbao-y-pais-vasco", "r"), C("Pamplona", 42.82, -1.64, "bilbao-y-pais-vasco", "r"),
    C("Zaragoza", 41.65, -0.89, "zaragoza-y-aragon", "l"), C("Huesca", 42.14, -0.41, "zaragoza-y-aragon", "r"),
    C("A Coruña", 43.36, -8.41, "galicia", "l"), C("Santiago", 42.88, -8.54, "galicia", "l"), C("Vigo", 42.24, -8.72, "galicia", "l"),
    C("Oviedo", 43.36, -5.85, "asturias-y-cantabria", "t"), C("Santander", 43.46, -3.80, "asturias-y-cantabria", "t"),
    C("Valladolid", 41.65, -4.72, "castilla-y-leon", "b"), C("Burgos", 42.34, -3.70, "castilla-y-leon", "r"), C("León", 42.60, -5.57, "castilla-y-leon", "t"), C("Salamanca", 40.97, -5.66, "castilla-y-leon", "l"),
    C("Murcia", 37.99, -1.13, "murcia", "l"), C("Cartagena", 37.60, -0.99, "murcia", "r"),
  ],
};

// ── Índice de zonas ─────────────────────────────────────────────────────────
export const REGIONS_BLOCK = {
  t: "regions", id: "zonas",
  h2: "Nos desplazamos a <em>toda España</em>",
  intro: "Elija su zona para ver qué piezas nos interesan y cómo trabajamos allí.",
  items: [
    ...ZONES.map((z) => ({ name: z.name, sub: z.sub, href: z.path })),
    { name: "Toda España", sub: "Navarra, La Rioja, Extremadura, Castilla-La Mancha y el resto", href: P.espana },
  ],
};

const hub = {
  path: P.donde,
  title: "Dónde trabajamos: compra y tasación de antigüedades en España",
  description: "Zonas de España a las que nos desplazamos para comprar y tasar antigüedades: Madrid, Barcelona, Valencia, Sevilla, Málaga, Bilbao, Zaragoza, Galicia y más.",
  crumbs: crumb(["Dónde trabajamos", P.donde]),
  service: { name: "Tasación y compra de antigüedades en toda España", type: "Tasación y compra de antigüedades", free: true, area: [{ "@type": "Country", name: "España" }] },
  hero: {
    eyebrow: "Dónde trabajamos",
    h1: "Anticuarios que compran en <em>toda España</em>",
    lead: "Nos desplazamos a las once zonas de la España peninsular que ve más abajo y al resto de la Península. Compramos y tasamos antigüedades estén donde estén sus piezas.",
    img: "goya-toros", phone: true,
  },
  blocks: [
    MAP_BLOCK,
    { ...REGIONS_BLOCK, alt: true },
    {
      t: "split", side: "right", ratio: "land", alt: true,
      h2: "Cómo trabajamos en cualquier zona",
      paras: [
        "El proceso es el mismo en toda España: usted rellena el formulario e indica dónde está la pieza, estudiamos su solicitud y, si nos interesa, un anticuario le llama para acordar cómo verla. Para las compras coordinamos el embalaje y el transporte con empresas especializadas.",
        "Si su pieza está en una zona sin página propia, como Navarra, La Rioja, Extremadura o Castilla-La Mancha, el proceso es igual: consulte «Toda España» o escríbanos directamente.",
      ],
      list: ["Estudio de su solicitud gratuito y sin compromiso", "Nos desplazamos a la zona que nos indique", "Embalaje y transporte coordinados con usted"],
      img: "paisaje-koch",
    },
    {
      t: "links", h2: "Qué compramos y dónde vender",
      items: [
        { label: "Compra de antigüedades", p: "Qué compramos y cómo es una compra.", href: P.compra },
        { label: "Tasación de antigüedades", p: "Cómo se valora una pieza o una colección.", href: P.tasacion },
        { label: "Tasación de herencias", p: "Inventario y valoración de los bienes de una herencia.", href: P.herencias },
        { label: "Dónde vender antigüedades", p: "Anticuario, subasta o particular: las opciones, comparadas.", href: P.vender },
      ],
    },
  ],
  faq: [FAQ.domicilio, FAQ.espana, FAQ.fotos, FAQ.gratis],
};

// ── Guía: dónde vender antigüedades ─────────────────────────────────────────
const guide = {
  path: P.vender,
  title: "Dónde vender antigüedades: anticuario, subasta o particular",
  description: "Dónde vender antigüedades y quién las compra: anticuarios, subastas y venta entre particulares, con ventajas e inconvenientes y cómo preparar su venta.",
  crumbs: crumb(["Dónde vender antigüedades", P.vender]),
  hero: {
    eyebrow: "Guía para vendedores",
    h1: "Dónde vender antigüedades y <em>quién las compra</em>",
    lead: "Si ha heredado o reunido antigüedades y quiere venderlas, tiene tres caminos. Los comparamos con claridad para que elija el que le conviene.",
    img: "sopera-roettiers", phone: true,
  },
  blocks: [
    {
      t: "facts", h2: "Tres formas de vender antigüedades",
      intro: "No hay una única respuesta: depende de la pieza, del tiempo que tenga y de cuánto esfuerzo quiera dedicar.",
      items: [
        { h3: "A un anticuario", p: "Es la vía más directa: una persona examina la pieza y le hace una oferta. Se evita esperar a una fecha de subasta, aunque el precio es una oferta de compra y no el resultado de varios pujadores." },
        { h3: "En una casa de subastas", p: "Varios compradores pujan por la pieza, lo que puede ser bueno para obras muy demandadas. Hay que esperar a la fecha de la subasta y normalmente se pagan comisiones y gastos." },
        { h3: "Entre particulares", p: "Anuncios y plataformas en línea permiten pedir el precio que usted quiera, pero exigen tiempo, atender a muchos interesados y cuidar la seguridad en el pago y en la entrega." },
      ],
    },
    {
      t: "split", side: "right", ratio: "land", alt: true,
      h2: "Quién compra antigüedades",
      paras: [
        "Compran anticuarios, casas de subastas, coleccionistas y algunos compradores particulares. Cada uno busca cosas distintas: un anticuario valora la pieza como profesional, un coleccionista persigue un tipo concreto de objeto.",
        "Nosotros somos anticuarios: estudiamos su solicitud y, si la pieza nos interesa, la examinamos en persona y le hacemos una oferta. Si no le convence, no pasa nada: usted decide.",
      ],
      list: ["Compramos muebles, cuadros, plata, joyas, relojes, monedas y pieles", "Trabajamos en toda España", "Sin compromiso de venta"],
      img: "busto-roland",
      cta: ["Dónde trabajamos", P.donde],
    },
    {
      t: "steps", h2: "Cómo preparar la venta de una antigüedad",
      items: [
        { h3: "No la limpie ni la restaure", p: "Una limpieza o una restauración inadecuadas pueden bajar el valor. Deje la pieza como está." },
        { h3: "Reúna lo que sepa de ella", p: "Facturas, certificados, fotografías antiguas, inventarios de la familia o recuerdos de cómo llegó a casa." },
        { h3: "Fotografíela bien", p: "Vista general, detalle de firmas, marcas y sellos, la parte posterior o inferior y los desperfectos." },
      ],
    },
    {
      t: "facts", alt: true, h2: "Señales de alerta al vender",
      items: [
        { h3: "Quien le ofrece mucho sin ver la pieza", p: "Ninguna oferta firme puede cerrarse sin examinar la pieza en persona. Desconfíe de los precios cerrados por mensaje." },
        { h3: "Quien le pide dinero por adelantado", p: "Para tasar o comprar no hace falta que usted pague por anticipado. Desconfíe de los intermediarios que cobran antes de vender." },
        { h3: "Piezas con restricciones", p: "Algunas piezas de interés histórico, o con material protegido, tienen restricciones de venta o exportación. Pregunte antes de venderlas." },
      ],
    },
    {
      t: "links", h2: "Qué podemos comprarle",
      items: [
        ...CATS,
        { label: "Tasación de herencias y objetos de herencia", p: "Cómo valorar y vender los bienes de una herencia.", href: P.herencias },
        { label: "Dónde trabajamos", p: "Zonas de toda España a las que nos desplazamos.", href: P.donde },
      ],
    },
  ],
  faq: [
    { q: "¿Dónde puedo vender antigüedades?", a: "A un anticuario, en una casa de subastas o entre particulares. Cada vía tiene ventajas e inconvenientes, que explicamos más arriba. Si nos interesa su pieza, le hacemos una oferta sin compromiso." },
    { q: "¿Quién compra antigüedades?", a: "Anticuarios, casas de subastas, coleccionistas y algunos particulares. Nosotros somos anticuarios y compramos en toda España." },
    { q: "¿Cuánto valen mis antigüedades?", a: "No se puede saber sin ver la pieza: el valor depende de la autoría, la época, el estado, las restauraciones, la procedencia y la demanda del mercado. Una pieza antigua no siempre es valiosa y se lo decimos con claridad." },
    FAQ.vender, FAQ.procedencia,
  ],
};


// ── Vaciado de pisos con compra ─────────────────────────────────────────────
const vaciado = {
  path: P.vaciado,
  title: "Vaciado de pisos con compra de antigüedades en toda España",
  description: "Vaciado de pisos con compra: compramos lo que tiene valor y nos ocupamos del vaciado de la vivienda, con discreción. Sirve para herencias y ventas.",
  crumbs: crumb(["Tasación de herencias", P.herencias], ["Vaciado de pisos con compra", P.vaciado]),
  service: { name: "Vaciado de pisos con compra de antigüedades", type: "Vaciado de viviendas con compra de bienes", free: false, area: [{ "@type": "Country", name: "España" }] },
  hero: {
    eyebrow: "Vaciado con compra",
    h1: "Vaciado de pisos con compra de <em>lo que tiene valor</em>",
    lead: "Compramos lo que tiene valor y nos ocupamos del vaciado de la vivienda. Útil cuando hay que dejar libre un piso tras una herencia o antes de venderlo.",
    img: "salon-tesse", phone: true,
  },
  blocks: [
    {
      t: "split", side: "right", ratio: "portrait",
      h2: "Compramos lo que tiene valor y nos ocupamos del vaciado",
      paras: [
        "Cuando una vivienda debe quedar libre, suele haber de todo: muebles, cuadros, plata, porcelana, relojes, joyas y objetos sin interés. Separamos lo que tiene valor, le hacemos una oferta por ello y coordinamos la retirada del resto con empresas especializadas.",
        "Usted decide en cada paso. La compra y el vaciado se acuerdan antes de empezar, y la vivienda queda vacía para venderla o alquilarla.",
      ],
      list: ["Compra de las piezas con valor", "Clasificación de lo que puede donarse o retirarse", "Retirada del resto con empresas especializadas", "Trabajamos en toda España"],
      img: "salon-tesse",
    },
    {
      t: "steps", h2: "Cómo se desarrolla",
      items: [
        { h3: "Formulario y fotografías", p: "Rellene el formulario, indique la localidad y adjunte unas fotografías de las estancias y de las piezas que más le interesen." },
        { h3: "Estudio de su solicitud", p: "Nuestros anticuarios la estudian y ven si lo que nos envía puede interesarnos." },
        { h3: "Le contactamos", p: "Si nos interesa, un anticuario le llama para acordar qué compramos, cómo se hace el vaciado y cuándo." },
      ],
    },
    {
      t: "facts", alt: true, h2: "Lo que conviene saber",
      items: [
        { h3: "Qué compramos", p: "Muebles, cuadros, plata, porcelana, relojes, joyas, monedas y objetos de colección con interés para nosotros." },
        { h3: "Qué ocurre con el resto", p: "Lo que no compramos puede donarse o retirarse. Se acuerda con usted y se coordina con empresas especializadas." },
        { h3: "Discreción", p: "No difundimos el contenido ni la ubicación de la vivienda. Todo queda entre usted y nosotros." },
      ],
    },
    {
      t: "links", h2: "Más información",
      items: [
        { label: "Tasación de herencias", p: "Inventario y valoración de los bienes de una herencia.", href: P.herencias },
        { label: "Compra de antigüedades", p: "Qué compramos y cómo es una compra.", href: P.compra },
        { label: "Dónde vender antigüedades", p: "Anticuario, subasta o particular: las opciones, comparadas.", href: P.vender },
        { label: "Dónde trabajamos", p: "Las zonas de España a las que nos desplazamos.", href: P.donde },
      ],
    },
  ],
  faq: [
    { q: "¿Qué incluye el vaciado de un piso con compra?", a: "Compramos lo que tiene valor y coordinamos la retirada del resto con empresas especializadas, hasta dejar la vivienda vacía. Se acuerda todo antes de empezar." },
    { q: "¿Trabajan en toda España?", a: "Sí. Indíquenos la localidad en el formulario y organizamos el desplazamiento con usted." },
    { q: "¿Tengo que vender todo?", a: "No. Usted decide qué se queda, qué vende y qué se retira. La compra es independiente y no le compromete." },
    FAQ.discrecion,
  ],
};

export default [...ZONES.map(makeZone), hub, guide, vaciado];
