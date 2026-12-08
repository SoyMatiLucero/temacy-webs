# temacy-webs

Sitios de clientes de temacy en borrador, para revisión. Se publican en `https://web.temacy.com/`, cada uno en
su carpeta.

| Carpeta | Sitio | Dirección | Estado |
|---|---|---|---|
| [`mavic/`](mavic/) | Mavic, la mutual de los vigiladores de Córdoba | https://web.temacy.com/mavic/ | Borrador para revisión (v3) |
| [`suvico/`](suvico/) | Suvico, el sindicato de los vigiladores de Córdoba | https://web.temacy.com/suvico/ | Propuesta (v2) |
| [`tramasandinas/`](tramasandinas/) | Tramas Andinas, apart hotel en Salta | https://web.temacy.com/tramasandinas/ | Borrador para revisión |
| [`tramasredes/`](tramasredes/) | Tramas Andinas: propuesta de redes (estrategia, feed simulado, reels) | https://web.temacy.com/tramasredes/ | Propuesta (v1) |
| [`multicarrier/`](multicarrier/) | Multicarrier Services, transporte internacional de cargas en Córdoba | https://web.temacy.com/multicarrier/ | Propuesta de rediseño (v1) |
| [`multicarrier/v2/`](multicarrier/v2/) | Multicarrier, variante con fotografía | https://web.temacy.com/multicarrier/v2/ | Propuesta de rediseño (v2, con fotos) |
| [`estudiorodriguez/`](estudiorodriguez/) | Estudio Rodríguez & Asoc., contadores públicos y consultores tributarios (Córdoba y CABA) | https://web.temacy.com/estudiorodriguez/ | Propuesta de rediseño (v4) |
| [`examen/`](examen/) | Simulador de examen: Timonel y Patrón (webapp instalable, funciona sin conexión) | https://web.temacy.com/examen/ | Publicado (v8) |
| [`ziguu/`](ziguu/) | Ziguu, plataforma de compras de materiales para desarrollistas y constructoras | https://web.temacy.com/ziguu/ | Propuesta (v5) |
| [`labarca/`](labarca/) | La Barca Náutica, escuela náutica en los lagos de Córdoba, con campus online | https://web.temacy.com/labarca/ | Propuesta (v1) |
| [`labarca/simulador/`](labarca/simulador/) | Simulador de examen con la marca La Barca (misma app que `examen/`, generada) | https://web.temacy.com/labarca/simulador/ | Propuesta (v1) |

## Cómo se publica

Cada carpeta es un sitio estático completo: HTML, CSS, JavaScript e imágenes, sin paso de compilación. El
contenido de este repositorio se copia tal cual a la carpeta pública de `web.temacy.com` (deploy por Git del
hosting), y cada sitio queda en `web.temacy.com/<carpeta>/`.

En la raíz, `.htaccess` y `robots.txt` piden a los buscadores que no indexen nada del subdominio.

## Sobre el sitio de Mavic

- La carpeta `mavic/` es **salida generada**: no se edita a mano. La fuente y el generador están en el
  repositorio del proyecto (`mavic_web`); para cambiar algo se edita ahí, se regenera y se vuelve a copiar acá.
- Está generado para la dirección `https://web.temacy.com/mavic`: la vista previa de los links, la dirección
  canónica y la página de error (`mavic/404.html`, con rutas `/mavic/…`) dependen de eso. Si el sitio se muda a
  otro dominio hay que regenerarlo con la dirección nueva.
- Es un borrador: faltan textos que tiene que completar Mavic, y los botones de WhatsApp llevan a la página de
  contacto hasta que se cargue el número.

## Sobre el sitio de Suvico

- Identidad propia, distinta de Mavic: fondo papel, títulos Big Shoulders Display en mayúscula, rojo del logo y fotos
  en blanco y negro con viraje rojo. CSS y JavaScript propios, sin GSAP.
- La carpeta `suvico/` también es **salida generada**. La fuente (`_fuente/build.py`) está en la carpeta del proyecto
  `sitio-suvico/`; se edita ahí, se regenera y se copia acá.
- Generado para `https://web.temacy.com/suvico` (canónica, vista previa y `suvico/404.html` dependen de eso).

## Sobre el sitio de Tramas Andinas

- Paleta sobria (ciruela y piedra sobre neutros), títulos en Fraunces y texto en Manrope. Movimiento con GSAP y Lenis,
  empaquetados en `tramasandinas/assets/`.
- La carpeta `tramasandinas/` también es **salida generada** (Astro). La fuente está en la carpeta del proyecto
  `tramas-andinas-web/sitio/`: se edita ahí, se corre `npm run build`, y se copia `dist/` acá cambiando las rutas
  `/assets/` por `assets/`.
- Generado para `https://web.temacy.com/tramasandinas/` (canónica y vista previa de links dependen de eso).
- El buscador de fechas abre WhatsApp hasta que se elija motor de reservas.

## Sobre el sitio de Multicarrier

- Propuesta de rediseño. Concepto "manifiesto de carga": títulos Big Shoulders Display, códigos de puerto en IBM Plex
  Mono, azul mar con naranja contenedor. HTML, CSS y JavaScript en un solo archivo, sin dependencias.
- Esta carpeta es la fuente: se edita directo acá.
- El cotizador arma el mensaje y abre WhatsApp. El formulario de contacto todavía no envía (es un prototipo).
- Faltan logo oficial, cifras y logos de clientes. Las rutas del tablero son ejemplos.
- `multicarrier/v2/` es una variante con fotos de Unsplash (licencia libre, enlazadas desde images.unsplash.com). Usa los logos de `multicarrier/img/`.

## Sobre el sitio de Estudio Rodríguez

- Propuesta de rediseño. Concepto "libro mayor": renglones contables, cifras en IBM Plex Mono, títulos Barlow Condensed
  en mayúscula con acentos en Instrument Serif. Bordó y gris tomados del logo real.
- Un solo `index.html` con el logo embebido. Esta carpeta es la fuente: se edita directo acá.
- Usa GSAP y ScrollTrigger desde cdnjs para la línea de tiempo fija; sin ellos pasa a una línea vertical.
- Fotos de Unsplash enlazadas desde images.unsplash.com. Los tableros, recibos y balances son ejemplos ilustrativos.
- El armador de consulta abre el correo con la ficha lista; no envía nada por sí solo.

## Sobre el simulador de examen

- Webapp instalable (PWA): `manifest.webmanifest`, `sw.js` (guarda todo para usarla sin conexión) e íconos en `icons/`.
  Fuentes Barlow Condensed y Atkinson Hyperlegible incluidas en `fonts/`, sin dependencias externas.
- La carpeta `examen/` es **salida generada** a partir de la fuente del simulador en la carpeta del proyecto
  `simulador/preguntero.html`. Al regenerarla cambia el nombre del cache en `sw.js`, así los celulares que ya la
  instalaron bajan la versión nueva.
- `examen/.htaccess` sirve `sw.js`, `index.html` y el manifest sin cache para que las actualizaciones lleguen enseguida.

## Sobre el sitio de Ziguu

- Brandbook v2 de Ziguu: fondo negro violáceo `#12090F`, degradé magenta → coral → naranja solo en botones, números y
  titulares cortos, hueso `#F4F1E8`. Títulos en Space Grotesk, texto en Inter y precios en JetBrains Mono.
- La carpeta `ziguu/` se generó desde la propuesta de diseño (canvas de Claude); se puede editar directo acá.
- Las maquetas de la app son HTML simplificado, no capturas. Los proveedores y obras que se ven ahí son de ejemplo.
- Fotos de Unsplash (licencia libre), copiadas en `ziguu/img/`.
- El formulario "Pedí una demo" todavía no envía (es un prototipo).
- Generado para `https://web.temacy.com/ziguu/` (canónica y vista previa de links dependen de eso).

## Sobre el sitio de La Barca

- Propuesta de rediseño para labarcanautica.com que suma la oferta online (simulador y videos de `examen/`).
- Esta carpeta es la fuente: HTML, CSS y JavaScript a mano, GSAP + ScrollTrigger en `labarca/js/vendor/`.
- Concepto "noche de lago": azul profundo con degradé de atardecer. Títulos Clash Display, texto General Sans
  (Fontshare), datos en JetBrains Mono, acentos en Instrument Serif itálica.
- Imágenes generadas con Gemini en `labarca/img/` (hero, cursos de Timonel, Conductor y Regata, paseos, viajes,
  campus online, cierre). Las fotos de los lagos y la flota se toman directo de labarcanautica.com (unos 2,2 MB, con carga diferida):
  si ese sitio cambia de rutas, hay que bajarlas al repo.
- Precios, fechas y datos de contacto copiados de labarcanautica.com (diciembre 2026). Las modalidades marcadas
  "Propuesta" en el campus online todavía no existen.
