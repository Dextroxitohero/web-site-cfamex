# CFA MEX — sitio público

Alcance: solo la carpeta `sitio-web`.

Sitio público del Centro de Formación Académica. Muestra la oferta de idiomas y lleva a las páginas de cursos, quiénes somos, alianzas y contacto.

La guía visual está en [design.md](./design.md). Los requerimientos están en [spec.md](./spec.md). El avance está en [task.md](./task.md). Lo que se hace y se valida en cada commit queda en [history.md](./history.md).

## Cómo funciona

La página de inicio, `/`, arma tres bloques:

1. **Hero.** Foto de una estudiante a todo el ancho, con el mensaje «Aprende un idioma, abre tus sueños» y el botón «Ver cursos», que lleva a `/cursos`.
2. **Cursos.** Cinco idiomas: inglés, alemán, francés, italiano y chino mandarín. Cada tarjeta lleva a `/cursos`. En pantallas angostas las tarjetas se recorren de lado.
3. **Testimonios.** Banda violeta con la foto de una estudiante y tres tarjetas de muestra. Esos nombres, citas y estrellas no son opiniones reales; hay que sustituirlos antes de publicar.

La barra superior queda fija. Tiene el logo, que vuelve al inicio, el menú y el botón «Suscríbete».

| Ruta | Estado |
|------|--------|
| `/` | Inicio con hero, cursos y testimonios |
| `/cursos` | Página vacía, solo el título |
| `/quienes-somos` | Página vacía, solo el título |
| `/alianzas-y-convenios` | Página vacía, solo el título |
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
│   ├── layout.tsx          # fuentes, metadatos, salto al contenido y navbar
│   ├── page.tsx            # inicio
│   ├── globals.css         # colores base, tipografía y marcas reutilizables
│   ├── cursos/
│   ├── quienes-somos/
│   ├── alianzas-y-convenios/
│   └── contacto/
├── src/components/
│   ├── layout/             # Navbar, estilos y enlaces
│   ├── home/               # Hero, cursos, testimonios y animación de entrada
│   └── ui/                 # HandwrittenLabel y HandwrittenNote
├── public/
│   ├── brand/logo-cfa.png
│   └── images/
│       ├── home/           # foto del hero
│       ├── courses/        # una imagen por idioma
│       └── testimonials/   # foto grande y retratos
├── assets-source/          # originales antes de recortar
└── scripts/                # preparación de imágenes
```

El layout carga Poppins en pesos 500, 700 y 800, y Caveat en 700. Kalam 700 lo carga cada marca manuscrita.

`HomeHero`, `CoursesSection`, `TestimonialsSection` y `Navbar` son componentes de cliente porque usan animación o estado. Las páginas vacías son componentes de servidor.

Las imágenes del sitio se sirven desde `public/`. Los originales de testimonios están en `assets-source/testimonials/`.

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
