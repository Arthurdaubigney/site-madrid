# Grupo Anticuarios — sitio web

Sitio estático de anticuarios a domicilio (tasación y compra de antigüedades) en Madrid y toda España. No hay tienda ni local: el servicio se presta siempre en casa del cliente.
HTML semántico, sin frameworks en el cliente, CSS incrustado, ~2,7 KiB de JS y tipografías autoalojadas.

## Uso

```bash
npm install          # solo las tipografías (fuentes de desarrollo)
npm run build        # genera dist/ (20 páginas + créditos y 404, sitemap.xml, robots.txt)
npm run preview      # sirve dist/ en http://localhost:4173
```

`dist/` está versionado: se puede publicar tal cual en cualquier hosting estático (Netlify, Cloudflare Pages, Vercel, GitHub Pages con dominio propio).

## Lo que debe completar el cliente

| Qué | Dónde |
| --- | --- |
| **ID del formulario Tally** (la parte final de `https://tally.so/r/XXXXXX`) | `TALLY_FORM_ID` en `src/config.mjs`, o `TALLY_FORM_ID=XXXXXX npm run build` |
| **Dominio** (canonical, sitemap, Schema.org, Open Graph) | Por defecto `https://www.grupo-anticuarios.es` en `SITE.url` (`src/config.mjs`). Para probar con otra URL: `SITE_URL=https://... npm run build` |
| Correo de contacto de reserva (hasta que exista Tally) | `SITE.email` en `src/config.mjs` |
| Datos legales (titular, SIREN, SIRET, IVA, correo y alojamiento) para el Aviso legal | `LEGAL` en `src/config.mjs` |
| Nombre de marca | `SITE.brand` / `SITE.short` («Grupo Anticuarios») |

El formulario Tally (`https://tally.so/r/PRzLpb`) ya está configurado en `TALLY_FORM_ID`. Si se vaciara, el módulo mostraría una tarjeta de contacto por correo.
Con el ID, `TallyForm` (`tallyForm()` en `src/components.mjs`) incrusta el iframe con carga diferida y ajuste automático de altura.

## Estructura

```
build.mjs                 generador (páginas, CSS inline, sitemap, robots, favicon)
src/config.mjs            marca, dominio, Tally, datos legales, navegación
src/components.mjs        cabecera, pie, TallyForm, bloques (split, cards, steps, facts, wall, links, faq, doc)
src/layout.mjs            <head> SEO, Open Graph, JSON-LD (AntiqueStore + LocalBusiness + ProfessionalService)
src/pages/*.mjs           contenido de cada página (datos, no HTML)
src/styles/main.css       sistema visual (marfil, tinta, granate; movimiento de transitions.dev)
src/scripts/main.js       menú móvil, acordeón FAQ, revelación de foto, carga diferida de Tally
public/                   imágenes (webp responsive), og/ (1200×630), fuentes
tools/                    fetch-images.py, og-images.py, preview.mjs
```

## SEO

- Un solo `<h1>` por página, jerarquía `h2`/`h3` estricta, `<title>` de 54–61 caracteres y `meta description` de ~145–155.
- JSON-LD: `ProfessionalService`/`LocalBusiness` (servicio a domicilio, sin dirección postal), `WebSite`, `WebPage`/`AboutPage`/`ContactPage`/`FAQPage`, `Service` y `BreadcrumbList`.
- Cada imagen lleva `alt` y `title` descriptivos, `width`/`height`, `srcset` y carga diferida (salvo la imagen principal, precargada).
- Páginas locales: Comunidad de Madrid, toda España; nueve especialidades (muebles y vargueños, pintura, plata, bronces, porcelana, relojes españoles, joyería española, monedas españolas, pieles); herencias con vaciado de vivienda; FAQ.

## Fotografías

Las fotografías proceden de la colección de acceso abierto del Metropolitan Museum of Art (dominio público, CC0) y de Wikimedia Commons (autores y licencias en `/creditos-fotograficos/`; `tools/import-commons.py`), descargadas y optimizadas con `npm run images`; después `python3 tools/image-meta.py` calcula el color de fondo de cada foto y `python3 tools/og-images.py` genera las vistas previas sociales. Todas se muestran enteras (sin recortar la pieza).
Son piezas de museo que sirven de ilustración: **sustitúyalas por fotografías propias** antes de presentar el sitio como inventario real.

## Puesta en marcha del dominio grupo-anticuarios.es (Vercel)

1. En Vercel: proyecto → **Settings → Domains → Add** → `grupo-anticuarios.es` y también `www.grupo-anticuarios.es`.
2. En el registrador del dominio, crear los registros DNS que indique Vercel (normalmente un registro **A** `76.76.21.21` para `grupo-anticuarios.es` y un **CNAME** `cname.vercel-dns.com` para `www`). Si Vercel muestra otros valores, usar los suyos.
3. Esperar a que Vercel marque el dominio como válido (certificado HTTPS automático).
4. La redirección entre `grupo-anticuarios.es` y `www.grupo-anticuarios.es` se configura SOLO en Vercel (Settings → Domains). Hoy el dominio sin www redirige a `www`, que es la dirección oficial (`SITE.url`). No añadir esa redirección también en `vercel.json`: provocaría un bucle (ERR_TOO_MANY_REDIRECTS).
5. Google Search Console: añadir la propiedad de dominio `grupo-anticuarios.es` (cubre también `www`), verificarla por DNS y enviar `https://www.grupo-anticuarios.es/sitemap.xml`.
6. La dirección oficial es siempre `https://www.grupo-anticuarios.es/`. La URL `*.vercel.app` no debe usarse ni enlazarse: todas las páginas declaran el dominio propio como canonical.

El `build` avisa si `SITE.url` no es el dominio oficial (por ejemplo, si se definió `SITE_URL` con otra dirección).

## Cookies y Google Ads

- Cookies técnicas: solo se guarda la elección del aviso en `localStorage` (clave `gac-cookies`, 12 meses).
- **Dos categorías de terceros, solo con permiso**: formulario de Tally y Google Ads. El aviso ofrece «Rechazar todo», «Configurar» y «Aceptar todo» con el mismo peso visual; «Configurar cookies» en el pie lo reabre.
- **Google Ads** (`GOOGLE_ADS_ID` en `src/config.mjs`, hoy `AW-18503417665`): en el `<head>` solo se declara el consentimiento por defecto en `denied`. La etiqueta `gtag/js` se inserta desde `src/scripts/main.js` únicamente si el visitante acepta Publicidad; entonces se actualiza el consentimiento a `granted` y se ejecuta `gtag('config', ID)`. Al retirar el permiso, la página se recarga.
- Importante: la etiqueta que se facilitó usaba `gtm.js?id=AW-…` (cargador de Tag Manager con un ID de Google Ads) y no incluía `gtag('config', …)`. Se sustituyó por la etiqueta oficial `gtag/js` + `config`.
- Las conversiones (por ejemplo el envío del formulario) requieren además configurar la acción de conversión en Google Ads; el evento `gac:consent` (`detail.tally`, `detail.ads`) está disponible para engancharse.
- Páginas relacionadas: `/politica-de-cookies/` y la sección «Publicidad (Google Ads)» de `/politica-de-privacidad/`.

## Página de agradecimiento (/gracias/)

- Página `noindex` (no aparece en el sitemap ni en buscadores) a la que se redirige tras enviar el formulario. Explica los pasos siguientes y que un solo formulario es suficiente. Oculta los botones «Solicitar tasación».
- **Configuración en Tally**: en el formulario → *Settings* → *Redirect on completion* → `https://www.grupo-anticuarios.es/gracias/`.
- Conversión de Google Ads: cuando se disponga de la etiqueta de conversión (`AW-18503417665/XXXX`), se dispara desde esta página y solo si el visitante aceptó la categoría Publicidad.
