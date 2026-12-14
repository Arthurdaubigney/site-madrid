import { P, FAQ, crumb } from "./shared.mjs";
import { SITE, LEGAL, PHONE_ZONES, PHONE_KEYS, phoneText, phoneHref, waHref } from "../config.mjs";
import { allImages } from "../images.mjs";

const creditRows = Object.entries(allImages()).filter(([, m]) => m.credit).map(([, m]) => `<li><a href="${m.credit.page}" rel="noopener">${m.alt}</a>. ${m.credit.by.replace(/</g, "&lt;")}, licencia ${m.credit.licence}.</li>`).join("");

const faqAll = [
  FAQ.gratis, FAQ.domicilio, FAQ.fotos, FAQ.discrecion, FAQ.vender, FAQ.valor, FAQ.herencia, FAQ.espana, FAQ.procedencia, FAQ.restauradas,
];

export default [
{
  path: P.nosotros,
  title: "Quiénes somos | Anticuarios en toda España | Grupo Anticuarios",
  description: "Somos anticuarios y trabajamos en toda España: estudiamos, valoramos y compramos antigüedades con discreción y sin compromiso. Tasación y compra.",
  schema: "about",
  crumbs: crumb(["Quiénes somos", P.nosotros]),
  hero: {
    eyebrow: "Quiénes somos",
    h1: "Somos anticuarios en <em>toda España</em>",
    lead: "Compramos y valoramos antigüedades en toda España. Estudiamos cada pieza con atención y hablamos con claridad.",
    img: "banco-cerralbo", ratio: "portrait",
    phone: true,
  },
  blocks: [
    {
      t: "split", side: "right", ratio: "portrait", moment: false,
      h2: "Anticuarios en toda España",
      paras: [
        "Trabajamos en toda España. Estudiamos cada pieza con atención y le decimos con claridad lo que vemos.",
        "Atendemos a particulares y familias que quieren saber qué tienen en casa, vender una pieza, valorar una colección o repartir una herencia: muebles, cuadros, plata, bronces, porcelana, joyas, monedas, pieles y objetos de colección.",
      ],
      img: "busto-moro",
    },
    {
      t: "facts", alt: true, h2: "Cómo trabajamos",
      items: [
        { h3: "Vemos la pieza en persona", p: "Siempre que es posible, la vemos en su lugar. Una fotografía orienta, pero verla de cerca es lo que decide." },
        { h3: "Claridad", p: "Le explicamos cómo hemos llegado al valor y le decimos con franqueza cuándo una pieza tiene poco valor de mercado." },
        { h3: "Discreción", p: "Lo que nos envía, la pieza, su propietario y su ubicación, se trata con reserva." },
      ],
    },
    {
      t: "wall", h2: "Lo que valoramos",
      intro: "Muebles, pintura, plata, bronces, porcelana, relojes y objetos de arte.",
      imgs: ["sevres-parisenfants", "retrato-terborch", "sopera-weyhe", "comoda-piffetti"],
    },
    {
      t: "links", alt: true, h2: "Nuestros servicios",
      items: [
        { label: "Tasación de antigüedades", p: "Con valoración por escrito si la necesita.", href: P.tasacion },
        { label: "Compra de antigüedades", p: "Oferta directa y sin intermediarios.", href: P.compra },
        { label: "Tasación de herencias", p: "Inventario y valoración de los bienes de una herencia.", href: P.herencias },
      ],
    },
  ],
},
{
  path: P.faq,
  title: "Preguntas frecuentes sobre tasación | Grupo Anticuarios",
  description: "Respuestas a las preguntas más habituales sobre tasación, compra y venta de antigüedades en toda España: coste, discreción, herencias y fotografías.",
  schema: "faq",
  crumbs: crumb(["Preguntas frecuentes", P.faq]),
  hero: {
    eyebrow: "Preguntas frecuentes",
    h1: "Preguntas frecuentes sobre tasación y compra de antigüedades",
    lead: "Respuestas claras a lo que más nos preguntan sobre el coste, dónde trabajamos, la discreción, las herencias y la venta de antigüedades.",
    img: "sevres-elefante", ratio: "portrait",
  },
  blocks: [],
  faq: faqAll,
  faqIntro: false,
},
{
  path: P.contacto,
  title: "Contacto | Tasación de antigüedades | Grupo Anticuarios",
  description: "Contacte con nosotros para pedir una tasación gratuita de antigüedades en toda España. Llámenos o escríbanos con fotografías de la pieza, sin compromiso.",
  schema: "contact",
  crumbs: crumb(["Contacto", P.contacto]),
  hero: {
    eyebrow: "Contacto",
    h1: "Contacte con nosotros y solicite su <em>tasación gratuita</em>",
    lead: "Rellene el formulario y adjunte unas fotografías nítidas de la pieza que desea valorar. Estudiamos su solicitud y, si nos interesa, le contactamos, en cualquier punto de España.",
    img: "reloj-brockbank", ratio: "portrait",
  },
  blocks: [
    {
      t: "facts", h2: "Cómo contactar",
      items: [
        { h3: "Por teléfono", p: `Llame a ${PHONE_KEYS.map((k) => `${PHONE_ZONES[k].label}: <a href="${phoneHref(PHONE_ZONES[k].number)}">${phoneText(PHONE_ZONES[k].number)}</a>`).join(" o a ")} y le atendemos. Cada línea atiende un territorio; si duda, llame a cualquiera de las dos.` },
        { h3: "Por WhatsApp", p: `Escríbanos por WhatsApp a ${PHONE_KEYS.map((k) => `${PHONE_ZONES[k].label}: <a href="${waHref(PHONE_ZONES[k].number)}" rel="noopener">${phoneText(PHONE_ZONES[k].number)}</a>`).join(" o a ")} y adjunte unas fotografías de la pieza.` },
        { h3: "Con fotografías", p: "Use el formulario y adjunte unas fotografías nítidas de la pieza. Estudiamos su solicitud y, si nos interesa, le contactamos." },
        { h3: "En toda España", p: "Nos desplazamos a cualquier zona de España." },
      ],
    },
  ],
  formCopy: { title: "Solicite su <em>tasación gratuita</em>" },
},
{
  path: "/aviso-legal/",
  title: "Aviso legal y condiciones de uso del sitio | Grupo Anticuarios",
  description: "Aviso legal de Grupo Anticuarios: titular del sitio web, alojamiento, condiciones de uso, propiedad intelectual, responsabilidad y legislación aplicable.",
  noindex: false, form: false, bare: true,
  crumbs: crumb(["Aviso legal", "/aviso-legal/"]),
  hero: { img: "goya-maria-luisa" },
  blocks: [
    {
      t: "doc", h1: "Aviso legal",
      sections: [
        ["Titular del sitio web", `<p>Este sitio web es titularidad de la persona que se indica a continuación y opera bajo la marca ${SITE.brand}, servicio de anticuarios a domicilio.</p><ul class="legal-data">${LEGAL.titular ? `<li><strong>Titular:</strong> ${LEGAL.titular}${LEGAL.forma ? `, ${LEGAL.forma}` : ""}.</li>` : ""}${LEGAL.siren ? `<li><strong>SIREN:</strong> ${LEGAL.siren}.</li>` : ""}${LEGAL.siret ? `<li><strong>SIRET del establecimiento principal:</strong> ${LEGAL.siret}.</li>` : ""}${LEGAL.iva ? `<li><strong>Número de IVA intracomunitario:</strong> ${LEGAL.iva}.</li>` : ""}${LEGAL.sede ? `<li><strong>Domicilio:</strong> ${LEGAL.sede}.</li>` : ""}${LEGAL.email ? `<li><strong>Correo electrónico:</strong> <a href="mailto:${LEGAL.email}">${LEGAL.email}</a></li>` : ""}</ul><p>También puede utilizar el <a href="/contacto/#formulario">formulario de contacto</a>.</p>`],
        ["Alojamiento web", `<p>Este sitio está alojado por ${LEGAL.hosting}, ${LEGAL.hostingAddress}. Sitio web: <a href="${LEGAL.hostingUrl}" rel="noopener">${LEGAL.hostingUrl.replace("https://", "")}</a>.</p>`],
        ["Condiciones de uso", "<p>El acceso y el uso de este sitio web atribuyen la condición de usuario e implican la aceptación de este aviso. La información publicada tiene carácter informativo y no constituye una oferta vinculante ni una tasación. Las valoraciones se emiten tras ver cada pieza.</p>"],
        ["Propiedad intelectual", "<p>Los textos y el diseño de este sitio pertenecen a su titular. Las fotografías proceden de la colección de acceso abierto del Metropolitan Museum of Art (licencia CC0) y de Wikimedia Commons; los <a href='/creditos-fotograficos/'>créditos</a> detallan autores y licencias. Queda prohibida la reproducción de los contenidos propios sin autorización.</p>"],
        ["Responsabilidad", "<p>Procuramos que la información sea exacta y actual, pero no respondemos de los errores u omisiones que pudieran existir ni del uso que se haga de ella. Los enlaces a sitios de terceros, como el servicio de formularios, se rigen por sus propias condiciones.</p>"],
        ["Legislación aplicable", "<p>Este aviso se rige por la legislación aplicable al titular del sitio y, para los usuarios consumidores, por las normas imperativas de su país de residencia.</p>"],
      ],
    },
  ],
},
{
  path: "/gracias/",
  title: "Gracias por su solicitud | Grupo Anticuarios",
  description: "Hemos recibido su solicitud. La estudiaremos y, si nos interesa, nos pondremos en contacto con usted. No es necesario enviar más de un formulario.",
  noindex: true, thanks: true, form: false, bare: true,
  crumbs: [],
  hero: { img: "goya-maria-luisa" },
  blocks: [
    {
      t: "thanks", h1: "Gracias, hemos recibido su solicitud",
      lead: "Nuestros anticuarios estudiarán la información y las fotografías que nos ha enviado. Si su solicitud nos interesa, nos pondremos en contacto con usted.",
      steps: [
        { h3: "Hemos recibido su formulario", p: "No necesita hacer nada más." },
        { h3: "Estudiamos su solicitud", p: "Revisamos las fotografías y los datos que nos ha enviado." },
        { h3: "Le contactamos", p: "Si su solicitud nos interesa, un anticuario le llamará o le escribirá." },
      ],
      note: "<strong>Un solo formulario es suficiente.</strong> Enviar varias solicitudes por la misma pieza no acelera la respuesta ni mejora su valoración: sus solicitudes se atienden por orden de recepción y las repetidas se descartan. Si desea añadir información o fotografías, llámenos y lo incorporamos a su solicitud.",
    },
  ],
},
{
  path: P.creditos,
  title: "Créditos de las fotografías | Grupo Anticuarios, toda España",
  description: "Autores, licencias y procedencia de las fotografías de Grupo Anticuarios, anticuarios en toda España: Metropolitan Museum of Art (CC0) y Wikimedia Commons.",
  form: false, bare: true,
  crumbs: crumb(["Créditos de las fotografías", P.creditos]),
  hero: { img: "goya-maria-luisa" },
  blocks: [
    {
      t: "doc", h1: "Créditos de las fotografías",
      sections: [
        ["Metropolitan Museum of Art", "<p>Muchas fotografías proceden de la colección de acceso abierto del Metropolitan Museum of Art de Nueva York, publicada en dominio público bajo licencia CC0.</p>"],
        ["Wikimedia Commons", `<p>Otras fotografías proceden de Wikimedia Commons, con las licencias y autores que se indican a continuación. Las imágenes de dominio público o CC0 no exigen atribución, pero se citan igualmente.</p><ul class="credits">${creditRows}</ul>`],
      ],
    },
  ],
},
{
  path: "/politica-de-cookies/",
  title: "Política de cookies y almacenamiento | Grupo Anticuarios",
  description: "Política de cookies de Grupo Anticuarios: qué guarda este sitio, el servicio externo del formulario (Tally) y cómo aceptar, rechazar o cambiar su elección.",
  form: false, bare: true,
  crumbs: crumb(["Política de cookies", "/politica-de-cookies/"]),
  hero: { img: "goya-maria-luisa" },
  blocks: [
    {
      t: "doc", h1: "Política de cookies",
      sections: [
        ["Qué son las cookies", "<p>Las cookies y tecnologías similares son pequeños archivos o datos que un sitio web guarda en su navegador para recordar información o prestar un servicio.</p>"],
        ["Cookies necesarias", "<p>Este sitio guarda en el almacenamiento local de su navegador su elección sobre este aviso, para no volver a preguntarle durante 12 meses. Es un dato técnico necesario y no requiere su consentimiento.</p>"],
        ["Cookies de terceros que usted puede permitir", "<p>Solo se cargan si usted las acepta. Puede aceptar cada categoría por separado.</p><ul class='legal-data'><li><strong>Formulario de contacto (Tally).</strong> El formulario lo presta Tally (tally.so), que puede instalar sus propias cookies o identificadores. Si no lo acepta, el formulario no se carga hasta que usted lo solicita con el botón «Cargar el formulario». Puede consultar la política de privacidad de Tally en su sitio web.</li><li><strong>Publicidad (Google Ads).</strong> Mide qué anuncios de Google llevan a este sitio y mejora su eficacia. Google puede instalar cookies como _gcl_au o _gcl_aw, de hasta 90 días, y tratar datos fuera del Espacio Económico Europeo. Información de Google: <a href='https://policies.google.com/technologies/cookies' rel='noopener'>policies.google.com/technologies/cookies</a>. Hasta que usted acepte, la etiqueta de Google no se carga y el consentimiento se mantiene denegado.</li></ul>"],
        ["Cómo cambiar su elección", "<p>Puede cambiar su decisión en cualquier momento con el botón «Configurar cookies» del pie de página. Si retira el permiso de publicidad, la página se recarga para que la etiqueta de Google deje de cargarse. También puede borrar los datos y las cookies del sitio desde los ajustes de su navegador, lo que volverá a mostrar el aviso.</p>"],
        ["Actualización", `<p>Esta política se actualizó por última vez en ${new Date().toLocaleDateString("es-ES", { month: "long", year: "numeric" })}.</p>`],
      ],
    },
  ],
},
{
  path: "/politica-de-privacidad/",
  title: "Política de privacidad | Grupo Anticuarios, toda España",
  description: "Política de privacidad de Grupo Anticuarios: qué datos trata el formulario de contacto, con qué finalidad, durante cuánto tiempo y cómo ejercer sus derechos.",
  form: false, bare: true,
  crumbs: crumb(["Política de privacidad", "/politica-de-privacidad/"]),
  hero: { img: "goya-maria-luisa" },
  blocks: [
    {
      t: "doc", h1: "Política de privacidad",
      sections: [
        ["Responsable del tratamiento", `<p>El responsable es el titular identificado en el <a href="/aviso-legal/">aviso legal</a>. Puede contactar a través del <a href="/contacto/#formulario">formulario de contacto</a>.</p>`],
        ["Qué datos tratamos y para qué", "<p>Cuando solicita una tasación o nos escribe, tratamos los datos que usted facilita (nombre y apellidos, correo electrónico, teléfono, código postal y fotografías de la pieza) para responder a su solicitud, valorar la pieza y, en su caso, formular una oferta de compra.</p>"],
        ["Base jurídica y conservación", "<p>La base jurídica es su consentimiento y la aplicación de medidas precontractuales a su petición. Conservamos los datos el tiempo necesario para atender su solicitud y durante los plazos legales aplicables.</p>"],
        ["Teléfono de su zona en la página de inicio", "<p>En la página de inicio mostramos el teléfono que corresponde a su zona. Para ello, el servicio de alojamiento (Vercel) deduce de forma aproximada su comunidad autónoma a partir de la dirección IP en el momento de la visita. No guardamos esa información ni la asociamos a usted, y sin ella se muestran los dos teléfonos.</p>"],
        ["WhatsApp", "<p>Si nos escribe por WhatsApp, la conversación se desarrolla en esa aplicación y sus datos los trata también WhatsApp según su propia política de privacidad. Este sitio solo incluye un enlace; no carga ningún componente de WhatsApp.</p>"],
        ["Servicio de formularios", "<p>El formulario de contacto se presta a través de Tally, que actúa como encargado del tratamiento. Los datos que usted introduce se transmiten a ese servicio para que nos lleguen. Consulte su política de privacidad para más información.</p>"],
        ["Sus derechos", "<p>Puede ejercer sus derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad escribiéndonos a través del formulario de contacto. Si considera que no hemos tratado sus datos correctamente, puede reclamar ante la autoridad de protección de datos competente.</p>"],
        ["Publicidad (Google Ads)", "<p>Si usted lo acepta en el aviso de cookies, utilizamos la etiqueta de Google Ads para medir la eficacia de nuestros anuncios. Google puede tratar datos técnicos y de navegación, también fuera del Espacio Económico Europeo, conforme a su propia política de privacidad. Puede retirar su permiso en cualquier momento con «Configurar cookies».</p>"],
        ["Cookies", "<p>Este sitio solo usa cookies técnicas necesarias; las de terceros (Tally y Google Ads) solo se cargan con su permiso. Encontrará los detalles en la <a href='/politica-de-cookies/'>política de cookies</a>.</p>"],
      ],
    },
  ],
},
];
