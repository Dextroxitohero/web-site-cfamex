# CFA MEX — sitio público

Alcance: solo la carpeta `sitio-web`.

Sitio público del Centro de Formación Académica. Muestra la oferta de idiomas y lleva a las páginas de cursos, quiénes somos, convenios y contacto.

La guía visual está en [design.md](./design.md). Los requerimientos están en [spec.md](./spec.md). El avance está en [task.md](./task.md). Lo que se hace y se valida en cada commit queda en [history.md](./history.md).

## Cómo funciona

La página de inicio, `/`, arma tres bloques:

1. **Hero.** Dos diapositivas. La primera usa la foto de una estudiante y el mensaje «Aprende un idioma, abre tus sueños». La segunda anuncia que los nuevos cursos abren el 11 de enero. La imagen ya incluye el megáfono, el calendario y los iconos de inglés, chino, alemán y francés. En teléfono vertical usa las imágenes `sm`, con el texto encima del marco 390×844. En horizontal, y en tableta vertical desde 48 rem, usa las `L`, la misma composición de la web a escala. Desde 64 rem la tableta usa las `md` a todo el ancho, sin recorte, y el texto crece con la misma proporción de la web. Desde 90 rem entra la imagen XL y los controles siguen dentro de la ventana. Ambas llevan el botón «Ver cursos» a `/cursos`. Se cambian con las flechas, los indicadores, las teclas izquierda y derecha, o deslizando el dedo de lado. En el teléfono la página sigue bajando si el dedo va en vertical. También avanzan solas cada 7 segundos, y se detienen al pasar el cursor o al enfocar un control.
2. **Cursos.** Cinco idiomas: inglés, alemán, francés, italiano y chino mandarín. Cada tarjeta lleva a `/cursos`. Si no caben, la fila se recorre con el dedo, arrastrando el cursor o con las flechas. La barra de scroll no se ve. Si las cinco caben, las flechas no aparecen.
3. **Testimonios.** Banda violeta con la foto de una estudiante y tres tarjetas de muestra. Esos nombres, citas y estrellas no son opiniones reales; hay que sustituirlos antes de publicar.

La barra superior queda fija. Tiene el logo, que vuelve al inicio, el menú y el botón «Suscríbete». El menú usa Poppins 500 en `clamp(0.875rem, 1.05vw, 1rem)`.

| Ruta | Estado |
|------|--------|
| `/` | Inicio con hero, cursos y testimonios |
| `/cursos` | Página vacía, solo el título |
| `/quienes-somos` | Página vacía, solo el título |
| `/convenios` | Página vacía, solo el título |
| `/contacto` | Página vacía, solo el título |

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
│   ├── home/               # Hero, cursos, testimonios y animación de entrada
│   └── ui/                 # HandwrittenLabel, HandwrittenNote, HeroDate y FluidButtons
├── public/
│   ├── brand/logo-cfa.png
│   └── images/
│       ├── home/           # fotos de las diapositivas del hero
│       ├── courses/        # una imagen por idioma
│       └── testimonials/   # foto grande y retratos
├── assets-source/          # originales de los testimonios, antes de recortar
└── scripts/                # preparación de imágenes
```

El layout carga Poppins en pesos 500, 700 y 800, y Caveat en 700. Kalam 700 lo carga cada marca manuscrita.

`HomeHero`, `CoursesSection`, `TestimonialsSection`, `Navbar` y `FluidButtons` son componentes de cliente porque usan animación o estado. `FluidButtons` no pinta nada: coloca el punto de entrada del cursor para el hover fluido de `.btn-soft`. Las páginas vacías son componentes de servidor.

Las imágenes del sitio se sirven desde `public/`. Los originales de testimonios están en `assets-source/testimonials/`. Las diapositivas XL están en `public/images/home/hero_1_XL.png` y `public/images/home/hero_2_XL.jpg`. Los iconos de idioma forman parte de la segunda imagen.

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
