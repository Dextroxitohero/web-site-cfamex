# CFA MEX — sitio público

Alcance: solo la carpeta `sitio-web`.

Sitio público del Centro de Formación Académica. Muestra la oferta de idiomas y lleva a las páginas de cursos, quiénes somos, convenios y contacto.

La guía visual está en [design.md](./design.md). Los requerimientos están en [spec.md](./spec.md). El avance está en [task.md](./task.md). Lo que se hace y se valida en cada commit queda en [history.md](./history.md).

## Cómo funciona

La página de inicio, `/`, arma seis bloques:

1. **Hero.** Dos slides con fondos CSS, recortes transparentes optimizados por Next Image y banderas SVG. La diapositiva de enero muestra inglés, chino, alemán, francés e italiano. Distribución independiente para escritorio, tablet vertical y móvil. Flechas, indicadores, teclado, gestos y avance cada siete segundos. Se pausa con foco o cursor y respeta movimiento reducido.
2. **Cursos.** Cinco idiomas: inglés, alemán, francés, italiano y chino mandarín. Cada tarjeta lleva a `/cursos`. Si no caben, la fila se recorre con el dedo, arrastrando el cursor o con las flechas. La barra de scroll no se ve. Si las cinco caben, las flechas no aparecen.
3. **Testimonios.** Banda violeta con la foto de una estudiante y tres tarjetas de muestra. Esos nombres, citas y estrellas no son opiniones reales; hay que sustituirlos antes de publicar.
4. **Planes de pago.** Compara el plan sin beca y el plan con beca: pago semanal, inscripción, examen de ubicación, diploma y material. Cada tarjeta lleva a `https://cfamex-plataforma.com/pre-registro`.
5. **Impulsa tu futuro.** Texto «Aprende. Practica. Impulsa tu futuro.», botón «Ver cursos», el retrato del estudiante, tres datos flotantes y un bloque de cuatro ayudas: videos, chat, tareas y clases en vivo. En teléfono el retrato va debajo del texto y las tarjetas se montan sobre la foto. Desde 64 rem el texto, la foto y las tarjetas van en tres columnas.
6. **Siguiente curso.** «Invierte en ti» se construye con HTML y CSS, con textos editables, nota adhesiva, chincheta, ondas y tres beneficios. Solo la fotografía del escritorio es un recurso rasterizado. Distribución de tres columnas desde 60 rem. En teléfono vertical no se muestran los tres beneficios.

La barra superior queda fija. Tiene el logo, que vuelve al inicio, el menú y el botón «Suscríbete». El menú incluye Inicio, Cursos, Quiénes somos, Convenios y Contacto. Usa Plus Jakarta Sans 500 en `clamp(0.875rem, 1.05vw, 1rem)`.

| Ruta | Estado |
|------|--------|
| `/` | Inicio con hero, cursos, testimonios, planes de pago, «Impulsa tu futuro» y el banner |
| `/cursos` | Carrusel de idiomas, equipo docente, plataforma e inscripciones |
| `/quienes-somos` | Sección institucional, con misión y visión |
| `/convenios` | Página vacía, solo el título |
| `/contacto` | Canales, métodos de pago, formulario de correo y preguntas frecuentes |
| `/preguntas-frecuentes` | Redirige a `/contacto#preguntas-frecuentes` |
| `/mision-y-vision` | Redirige a `/quienes-somos#mision` |
| `/facturacion` | Página vacía, solo el título |

«Suscríbete» abre el correo con un mensaje preparado hacia `controlescolar@cfamex.com`. No envía nada solo. Todavía no hay un formulario de suscripción.

El sitio está en español de México (`es-MX`).

## Cómo está construido

Aplicación Next.js con App Router.

| Pieza | Versión o uso |
|-------|----------------|
| Next.js | 16.5.1 |
| React | 19.3.1 |
| TypeScript | modo estricto |
| Tailwind CSS | 4.3.3 |
| Motion | transiciones de entrada (`motion/react`) |
| react-icons | iconos de flecha y estrellas |
| sharp | recorte de imágenes, disponible con Next |

```text
sitio-web/
├── src/app/
│   ├── layout.tsx          # fuentes, metadatos, salto al contenido, navbar e inicio arriba
│   ├── page.tsx            # inicio
│   ├── globals.css         # colores base, tipografía y marcas reutilizables
│   ├── cursos/
│   ├── quienes-somos/
│   ├── convenios/
│   └── contacto/
├── src/components/
│   ├── layout/             # Navbar, estilos y enlaces
│   ├── home/               # Hero, cursos, testimonios, planes, futuro, banner y animación de entrada
│   └── ui/                 # HandwrittenLabel, HandwrittenNote, HeroDate y FluidButtons
├── public/
│   ├── brand/logo-cfa.png
│   └── images/
│       ├── contact/        # retratos de la página de contacto
│       ├── courses/        # fotos de ciudad, tarjetas y las imágenes del inicio
│       ├── payments/       # logotipos de pago y de bancos
│       ├── social/         # iconos de redes
│       └── testimonials/   # foto grande y retratos
├── assets-source/          # originales del hero, testimonios, retrato y escritorio
└── scripts/                # preparación de imágenes
```

El layout carga Plus Jakarta Sans variable con display swap y --font-jakarta, integrada como font-sans. Caveat y Kalam conservan sus usos manuscritos.

`HomeHero`, `CoursesSection`, `TestimonialsSection`, `FutureSection`, `Navbar`, `FluidButtons`, `SectionLink`, `PaymentMethods` y `ContactForm` son componentes de cliente porque usan animación o estado. `FluidButtons` no pinta nada: coloca el punto de entrada del cursor para el hover fluido de `.btn-soft`. `PricingSection` y las preguntas frecuentes son componentes de servidor. Las páginas vacías también.

`/cursos` abre con un carrusel a pantalla completa. Cada idioma trae una foto de ciudad, una tarjeta y un diálogo con una frase de ejemplo. Al entrar solo se pide la foto de la ciudad visible; la anterior y la siguiente se piden después, cuando el navegador está libre. Las otras esperan a que el carrusel se acerque. Después van el equipo docente, la plataforma en línea y el aviso de inscripciones del 7 de enero, que enlaza a `https://cfamex-plataforma.com/pre-registro`. «Pedir información» abre el correo a `controlescolar@cfamex.com`. Sobre una foto, la barra flota más transparente. Los créditos de las fotos están en [src/app/cursos/fotografias.md](./src/app/cursos/fotografias.md).

`/contacto` muestra los canales de Facebook, Instagram, WhatsApp y correo, y los métodos de pago de inscripciones y colegiaturas. Los números se pueden copiar. PayPal abre `https://paypal.me/cfamexico`. Debajo hay un formulario que prepara un correo a `controlescolar@cfamex.com` y las preguntas frecuentes.

El footer muestra el teléfono `444 193 7398`, el correo de control escolar, las redes y los logotipos de pago. «Preguntas frecuentes» baja a la sección de contacto. «Misión y visión» baja a la misión en Quiénes somos.

Las imágenes del sitio se sirven desde `public/`, salvo los recortes del hero, el retrato de «Impulsa tu futuro» y la foto del escritorio, que se importan desde `assets-source/`. Los originales de testimonios están en `assets-source/testimonials/`. Los iconos de redes están en `public/images/social/`. Los logotipos de BBVA y Santander están en `public/images/payments/`.

## Desarrollo

```bash
npm install
npm run dev
```

El sitio queda en [http://localhost:3000](http://localhost:3000).

| Comando | Qué hace |
|---------|----------|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Compila para producción |
| `npm run start` | Sirve la compilación |
| `npm run lint` | Revisa el código |
| `npm run typecheck` | Revisa los tipos |

`NEXT_PUBLIC_SITE_URL` define el origen público. En local vale `http://localhost:3000`. La variable de ejemplo está en `.env.example`.

## Documentación

Estos archivos describen solo `sitio-web`. Antes de cada commit de esta carpeta hay que revisarlos y actualizarlos si el cambio lo pide:

| Archivo | Contenido |
|---------|-----------|
| `README.md` | Cómo funciona la app y cómo está construida |
| `spec.md` | Requerimientos |
| `task.md` | Actividades completadas y pendientes |
| `design.md` | Paleta, letras, tamaños y guía de diseño |
| `history.md` | Qué se hizo y qué se validó en cada commit |


## Actualizaci?n del 15 de diciembre de 2026

- Sistema tipogr?fico Plus Jakarta Sans variable con display swap, --font-jakarta y font-sans. Tokens --type-hero, --type-section, --type-subtitle, --type-card-title, --type-lead, --type-card, --type-button, --type-nav, --type-label y --type-footer. Interlineado de lectura 1.55.
- Hero reconstruido por capas. hero.css define fondos, recortes y responsive. HeroArtwork genera banderas SVG con brillo y volumen CSS. Entradas escalonadas, flotaci?n del meg?fono y banderas animadas.
- MarkerUnderline comparte el ray?n SVG entre el hero y el navbar. Enlaces de navegaci?n m?s grandes y Bold, con subrayado para hover, foco y p?gina activa.
- FutureSection adaptada a las referencias web y m?vil, aprovechando 90 % del ancho. Retrato original optimizado, tres tarjetas y cuatro beneficios. Espaciado vertical de 48 a 80 px en el bloque Aprende. Practica. Correcci?n de las claves React en ambas listas.
- NextCourseSection reconstruida con invite.css. Foto course-desk.png independiente, textos editables, nota y chincheta CSS, ondas y tres beneficios tambi?n en m?vil.
- Conservadas las tipograf?as Caveat y Kalam y las rutas existentes. Las p?ginas internas siguen pendientes de contenido definitivo.
- Validaci?n visual con Chromium en escritorio, tablet y m?vil, incluidos 360?800, 390?844, 430?932, 768?1024, 1024?1365/1366, 1366?1024, 1440?900 y 1920?1024/1080, adem?s de tama?os extremos.
- Verificados gestos t?ctiles, flechas, indicadores, teclado, autoplay, men? m?vil y movimiento reducido. Comprobado en desarrollo que FutureSection ya no emite la advertencia de claves.
- Compilaci?n de producci?n, TypeScript y ESLint correctos.
