# Guía de diseño

Alcance: solo la carpeta `sitio-web`.

Estilo vigente del sitio público. Las secciones nuevas usan esta paleta, estas letras y estos tamaños.

La dirección es una página educativa en tonos pastel, con violeta como color de acción y marcas escritas a mano para los acentos.

## Paleta

### Marca y acción

| Nombre | Color | Uso |
|--------|-------|-----|
| Violeta de acción | `#5428d6` | Botón principal, borde del botón secundario, foco de la barra, estado activo del menú |
| Violeta hover | `#4318b8` | Hover del botón principal |
| Violeta claro | `#7341e8` | Inicio del degradado de «Suscríbete» |
| Violeta de marca | `#8d67f3` | Palabra «sueños» y flecha decorativa de cursos |
| Lavanda de trazo | `#a18be8` | Subrayado manuscrito y trazo del menú |
| Rosa de marcador | `#f3a7d3` | Subrayado de «sueños» |

### Texto

| Nombre | Color | Uso |
|--------|-------|-----|
| Tinta | `#1b1633` | Títulos y texto principal de tarjetas |
| Tinta de barra | `#241c3a` | Texto de la barra |
| Tinta manuscrita | `#242132` | `HandwrittenLabel` |
| Texto de apoyo | `#514b63` | Párrafos y citas |
| Texto de etiqueta | `#2a2144` | Nombre del idioma en la tarjeta |
| Blanco | `#ffffff` | Texto sobre violeta y fondos de tarjeta |
| Estrella | `#f5b323` | Calificación de muestra |

### Fondos

| Nombre | Color | Uso |
|--------|-------|-----|
| Rosa del hero | `#fdecf7` | Fondo detrás de la foto de inicio |
| Lila de cursos | `#fdf9ff` | Fondo de la sección de cursos y de la curva de testimonios |
| Violeta de banda | `#8457ec` → `#9a74f3` | Degradado de izquierda a derecha en testimonios |
| Blanco de tarjeta | `#ffffff` | Tarjetas de cursos y de testimonios |
| Fondo general | `#fef4f3` | Fondo del `body` |
| Texto general | `#141a22` | Color de texto del `body` |

### Acentos de tarjeta

| Nombre | Color | Uso |
|--------|-------|-----|
| Lila | `#d7c6fb` | Etiqueta de inglés |
| Rosa | `#f7b7d4` | Etiqueta de alemán y avatar de Valeria |
| Amarillo | `#f6d56b` | Etiqueta de francés y avatar de Daniela |
| Azul | `#9ed6f8` | Etiqueta de italiano y avatar de Carlos |
| Lila suave | `#e4d7fb` | Etiqueta de chino mandarín |

### Colores de marca guardados

Estos tokens viven en `globals.css` y vienen del logo. La interfaz actual se apoya en la paleta violeta y pastel.

| Token | Color |
|-------|-------|
| `--cfa-red` | `#d0121a` |
| `--cfa-orange` | `#f08c00` |
| `--cfa-blue` | `#1565c0` |
| `--cfa-gold` | `#e4c56a` |
| `--cfa-ink` | `#141a22` |
| `--cfa-paper` | `#f3efe6` |
| `--cfa-night` | `#0e1620` |

## Letras

| Familia | Peso | Variable | Uso |
|---------|------|----------|-----|
| Poppins | 500 | `--font-poppins` | Todo el texto de cuerpo, menú, botones, párrafos y citas |
| Poppins | 700 | `--font-poppins` | Nombres de curso y nombres de las tarjetas de testimonio |
| Poppins | 800 | `--font-poppins` | Títulos `h1` y `h2` |
| Caveat | 700 | `--font-cfa-dreams` | Solo la palabra destacada «sueños» |
| Kalam | 700 | clase local | Etiquetas y notas escritas a mano |

Regla: el texto corrido usa Poppins 500. Los títulos usan Poppins 800. Los nombres dentro de tarjetas usan Poppins 700. Caveat y Kalam quedan para marcas especiales.

## Tamaños

| Rol | Tamaño | Interlineado | Peso | Color |
|-----|--------|--------------|------|-------|
| Título del hero | `clamp(1.8rem, 8.5vw, 3rem)`; en escritorio `min(4vw, 3.75rem)` | 1.08 | 800 | `#1b1633` |
| Palabra «sueños» | `clamp(2.6rem, 5vw, 4.8rem)` | 0.95 | 700 | `#8d67f3` |
| Título de sección | `clamp(1.75rem, 7vw, 2.5rem)`; en escritorio `clamp(1.9rem, 2.4vw, 2.5rem)` | 1.12 | 800 | `#1b1633`, o blanco sobre la banda violeta |
| Nombre de curso | `1.125rem` (`text-lg`) | ajustado | 700 | `#1b1633` |
| Nombre en testimonio | `0.875rem` (`text-sm`) | normal | 700 | `#1b1633` |
| Párrafo del hero | `1rem`; desde `xl`, `1.125rem` | holgado | 500 | `#514b63` |
| Párrafo de sección | tamaño base | holgado | 500 | `#514b63` |
| Texto de tarjeta | `0.875rem` | holgado | 500 | `#514b63` |
| Etiqueta de idioma | `0.75rem` (`text-xs`) | normal | 500 | `#2a2144` |
| Menú | `clamp(0.875rem, 1.05vw, 1rem)` | 1.4 | 500 | `#241c3a` |
| Etiqueta manuscrita | `clamp(1.25rem, 2vw, 2rem)` | 1.3 | 700 | `#242132` |
| Nota manuscrita | `clamp(1.25rem, 1.9vw, 1.75rem)` | 1.15 | 700 | `#ffffff` |

El tracking de los títulos es `-0.03em`.

## Marcas especiales

### Etiqueta manuscrita

Clase `.handwritten-label`, componente `HandwrittenLabel`.

- Kalam 700, rotación de `-5deg`.
- Dos trazos lavanda `#a18be8` de 4 px que se dibujan en 0.8 s.
- Con movimiento reducido, el trazo aparece completo.

### Nota manuscrita

Clase `.handwritten-note`, componente `HandwrittenNote`.

- Kalam 700, color blanco, rotación de `-8deg`.
- Sirve para una nota corta sobre un fondo de color.

### Palabra destacada

Clase `.hero-dreams`.

- Caveat 700, color `#8d67f3`, rotación de `-3deg`.
- Dos trazos rosa `#f3a7d3` debajo de la palabra.

## Componentes

### Barra

- Fija, con margen lateral de 3 % y, desde 64 rem, de 4 %.
- Fondo blanco al 63 %, borde blanco al 85 %, desenfoque de 20 px.
- Radio de píldora, sombra `0 8px 32px rgb(65 30 110 / 9%)`.
- «Suscríbete» es una píldora con degradado `115deg` de `#7341e8` a `#5428d6`.
- El enlace activo, en hover o con foco, pasa a `#5428d6` y muestra el trazo lavanda.
- Bajo 64 rem el menú se abre como panel blanco al 92 %.

### Botones

| Tipo | Forma | Alto mínimo | Estilo |
|------|-------|-------------|--------|
| Principal | Píldora | 48 px | Fondo `#5428d6`, texto blanco, hover `#4318b8` y sube 2 px |
| Secundario | Píldora | 48 px | Borde de 2 px `#5428d6`, texto `#5428d6`, hover con fondo violeta y texto blanco |
| Suscripción | Píldora | 44 px; 48 px en escritorio | Degradado violeta y texto blanco |

### Tarjetas

- Radio `1rem` (`rounded-2xl`).
- Cursos: sombra `0 6px 24px rgb(65 30 110 / 0.1)`; en hover suben 4 px y la sombra pasa a `0 14px 32px rgb(65 30 110 / 0.16)`.
- Testimonios: fondo blanco, relleno de 1.25 rem, sombra `0 10px 28px rgb(45 20 110 / 0.22)`.
- El avatar es un círculo de 3.25 rem con el color de acento de fondo.

## Espacio y forma

- El contenido deja un margen lateral de 6 %.
- Las secciones de cursos usan relleno vertical de 4 rem, y de 6 rem en escritorio.
- La separación entre tarjetas de cursos es de 1.25 rem.
- Los radios habituales son píldora para botones y barra, y `1rem` para tarjetas.
- El hero ocupa el ancho completo. La foto conserva su proporción.

## Movimiento

- La curva habitual es `cubic-bezier(0.23, 1, 0.32, 1)`.
- Las entradas de sección suben 24 px y aparecen en 0.45 s, con 0.07 s entre elementos.
- El hero entra con el mismo criterio, en pasos de 0.08 s.
- Con `prefers-reduced-motion`, esas entradas y los hovers de desplazamiento se detienen.

## Foco

- El foco visible general es un contorno blanco de 2 px con un halo dorado.
- En la barra, el foco es un contorno violeta de 3 px.
- El enlace «Saltar al contenido» aparece al recibir el foco.

## Cómo seguir esta guía

1. Reutilizar los colores de esta paleta antes de agregar uno nuevo.
2. Mantener Poppins 500 en el texto corrido.
3. Usar Caveat solo para una palabra destacada y Kalam solo para una marca manuscrita.
4. Si un color, una letra o un tamaño cambia, actualizar este archivo en el mismo trabajo.
