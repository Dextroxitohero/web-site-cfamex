# Guía de diseño

Alcance: solo la carpeta `sitio-web`.

Estilo vigente del sitio público. Las secciones nuevas usan esta paleta, estas letras y estos tamaños.

La dirección es una página educativa en tonos pastel, con violeta como color de acción y marcas escritas a mano para los acentos.

## Paleta

### Marca y acción

| Nombre | Color | Uso |
|--------|-------|-----|
| Violeta de acción | `#5428d6` | Botón principal, borde del botón secundario, foco de la barra, estado activo del menú |
| Violeta de tinta | `#3a17b0` | Gota de color del hover en «Ver cursos» y «Suscríbete» |
| Violeta claro | `#7341e8` | Inicio del degradado de «Suscríbete» |
| Violeta de marca | `#8d67f3` | Palabra «sueños», flecha decorativa de cursos y trazo del menú |
| Azul de fecha | `#156fc4` | «11 de enero» |
| Azul de acento | `#2563eb` | «Impulsa tu futuro», iconos y botón «Ver cursos» de esa sección |
| Azul de contacto | `#0954fa` | Formulario, WhatsApp de contacto, planes y «ti» del banner |
| Azul de hover | `#1d4ed8` | Gota de color del hover en «Ver cursos» de «Impulsa tu futuro» |
| Lavanda de trazo | `#a18be8` | Subrayado manuscrito |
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
| Azul de enero | `#e9f1fc` | Fondo de la diapositiva del 11 de enero |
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
| Plus Jakarta Sans | 400 | `--font-jakarta` | Texto de cuerpo |
| Plus Jakarta Sans | 500 | `--font-jakarta` | Etiquetas, párrafos de sección y citas |
| Plus Jakarta Sans | 600 | `--font-jakarta` | Enlaces y botones |
| Plus Jakarta Sans | 700 | `--font-jakarta` | Menú, nombres de curso y nombres de las tarjetas de testimonio |
| Plus Jakarta Sans | 800 | `--font-jakarta` | Títulos `h1` y `h2` |
| Caveat | 700 | `--font-cfa-dreams` | «sueños», «11 de enero», «ti», el idioma de `/cursos` y los acentos de Quiénes somos |
| Kalam | 700 | clase local | Etiquetas y notas escritas a mano |

El cuerpo usa Jakarta 400, etiquetas 500, botones 600, menú 700 y encabezados 800. El menú mide `clamp(0.875rem, 1.05vw, 1rem)`. Caveat y Kalam se conservan.

## Tamaños

| Rol | Tamaño | Interlineado | Peso | Color |
|-----|--------|--------------|------|-------|
| Título del hero | En teléfono `clamp(2rem, 10.5vw, 3.25rem)`. En horizontal, `5.02vw` | 1.08 | 800 | `#1b1633` |
| Título de enero | En teléfono `clamp(1.9rem, 9.75vw, 3.25rem)`. En horizontal, `3.95vw` | 1.08 | 800 | `#1b1633` |
| Fecha «11 de enero» | `1.29em` del título, con aire a la derecha para que Caveat no se corte | 1 | 700 | Degradado `#2b8fe6` → `#156fc4` → `#5a3fd6` |
| Palabra «sueños» | `1.18em` del título | 0.95 | 700 | `#8d67f3` |
| Título de sección | `--type-section`: `1.75rem`; desde 48 rem, `clamp(2.25rem, 3.4vw, 3rem)` | 1.12 | 800 | `#1b1633`, o blanco sobre la banda violeta |
| Nombre de curso | `--type-card-title` | ajustado | 700 | `#1b1633` |
| Nombre en testimonio | `--type-card` | normal | 700 | `#1b1633` |
| Párrafo del hero | `clamp(1rem, 4.95vw, 1.35rem)`. En horizontal, `max(0.95rem, 1.53vw)` | 1.4 | 400 | `#514b63` |
| Párrafo de sección | tamaño base | holgado | 500 | `#514b63` |
| Texto de tarjeta | `--type-card` | holgado | 400 | `#514b63` |
| Etiqueta de idioma | `--type-label` | normal | 500 | `#2a2144` |
| Menú | `clamp(0.875rem, 1.05vw, 1rem)` | 1.4 | 700 | `#241c3a`; en hover, `#5428d6` |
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

### Fecha destacada

Clase `.hero-date`, componente `HeroDate`.

- Caveat 700, la misma letra de «sueños», a `1.5em` del título y con rotación de `-2deg`.
- Degradado de `#2b8fe6` a `#156fc4` y luego a `#5a3fd6`.
- Sin trazos debajo.

### Palabra destacada

Clase `.hero-dreams`.

- Caveat 700, color `#8d67f3`, rotación de `-3deg`.
- Dos trazos rosa `#f3a7d3` debajo de la palabra.

## Componentes

### Barra

- Fija, con dos estados:
  - **Flotante** (arriba de la página): cápsula con margen lateral de 3 % y, en escritorio horizontal, de 4 %. Fondo en degradado blanco, borde blanco al 42 %, desenfoque de 9 px con saturación 145 %, radio de `2.5rem` y sombra `0 6px 20px #241c3a1c`.
  - **Acoplada** (después de 16 px de scroll): barra pegada al borde superior, de lado a lado y sin radio. Fondo blanco al 45 %, línea inferior `rgb(84 40 214 / 10%)` y sombra `0 6px 24px rgb(65 30 110 / 8%)`. Logo, menú y botón no se mueven en horizontal.
- Al cargar el sitio la cápsula baja y se despliega; luego entran logo, enlaces y «Suscríbete» en cascada (ver Movimiento).
- «Suscríbete» es una píldora con degradado `115deg` de `#7341e8` a `#5428d6`. Su letra usa `--type-button`.
- El menú usa Plus Jakarta Sans 700. El tamaño es `clamp(0.875rem, 1.05vw, 1rem)`.
- El logo mide `min(100%, 35.7vw, 10.2375rem)`. En escritorio horizontal, `clamp(9.45rem, 12.6vw, 11.55rem)`.
- El enlace activo, en hover o con foco, pasa a `#5428d6` y muestra el trazo `#8d67f3`.
- Bajo 64 rem, y en tableta vertical hasta 68 rem, el menú se abre como panel blanco al 92 %.

### Footer

- Compartido por todas las rutas desde el layout raíz.
- Fondo tinta `#1b1633`, franja «Volver al inicio» en `#241c3a`; en hover se llena con una gota `#33275a` (ver Botones).
- Logo CFA con sus colores originales; títulos blancos en Plus Jakarta Sans 700 de 0.875 rem. Enlaces de 0.875 rem en lila `#d7c6fb`.
- Separadores lila al 16 %. Foco visible lila de 2 px y enlaces subrayados al pasar el cursor.
- Contenido al 88 % del ancho, máximo 100 rem. Cinco columnas desde 80 rem: logo, Ayuda, Legales, Nosotros y el bloque de redes con Aceptamos.
- En tablet, logo arriba y tres columnas de enlaces. En móvil, dos columnas; bajo 23 rem, una columna. Redes y pagos ocupan una fila propia antes de 80 rem.
- Enlaces con altura mínima de 44 px. Los iconos de redes miden 2.25 rem. Los cuatro logotipos de pago se sirven como SVG locales de 57 × 36 px.
- Copyright centrado de 0.875 rem, con espacio para el área segura inferior del teléfono. Año automático según la zona de Ciudad de México, con revalidación diaria.
- «Volver al inicio» desplaza suavemente la página hacia arriba; su flecha sube 3 px al pasar el cursor o recibir foco. Con movimiento reducido, el regreso es inmediato y la flecha queda quieta.
- Las páginas vacías reservan 8 rem bajo la barra fija para evitar que tape el footer.

### Botones

| Tipo | Forma | Alto mínimo | Estilo |
|------|-------|-------------|--------|
| Principal | Píldora | 48 px | Fondo `#5428d6`, texto blanco; hover con gota `#3a17b0` y la flecha avanza 3 px |
| Secundario | Píldora | 48 px | Borde de 2 px `#5428d6`, texto `#5428d6`; hover con gota `#5428d6` y texto blanco |
| Suscripción | Píldora | 44 px; 48 px en escritorio | Degradado violeta y texto blanco; hover con gota `#3a17b0` y la flecha sale en diagonal |

Hover fluido (clase global `.btn-soft`, con `FluidButtons`): el color entra como una gota de tinta desde el punto donde entra el cursor, se expande con borde orgánico en 700 ms y, al salir, se recoge hacia el punto de salida en 420 ms. El color se define con `--hover-tint`. Sin brillos, resplandores ni movimiento en reposo; no se levanta. Solo con mouse; con teclado la gota sale del centro al recibir foco. Con movimiento reducido, el color aparece sin animación.

Las flechas del hero y de cursos no usan `.btn-soft`: conservan su propio hover.

### Tarjetas

- Radio `1rem` (`rounded-2xl`).
- Cursos: sombra `0 6px 24px rgb(65 30 110 / 0.1)` y tarjeta inmóvil. Al pasar el cursor sobre la foto, solo la imagen aumenta un 40 % (escala 1.4) dentro de su marco, con transición de 650 ms y curva `cubic-bezier(0.22, 1, 0.36, 1)`. Sin zoom con movimiento reducido.
- Testimonios: fondo blanco, relleno de 1.25 rem, sombra `0 10px 28px rgb(45 20 110 / 0.22)`.
- El avatar es un círculo de 3.25 rem con el color de acento de fondo.

## Espacio y forma

- El contenido deja un margen lateral de 6 %.
- Las secciones de cursos usan relleno vertical de 4 rem, y de 6 rem en escritorio.
- La separación entre tarjetas de cursos es de 1.25 rem.
- Esa fila no muestra barra de scroll. Si hay desbordamiento, reserva espacio estable para ambas flechas, fuera de las tarjetas y a media altura, con un margen de 0.4 rem. Las flechas se ocultan en los extremos conservando su espacio para que el ancho no cambie durante el desplazamiento suave. Con movimiento reducido, el desplazamiento es inmediato.
- Los radios habituales son píldora para botones y barra, y `1rem` para tarjetas.
- El hero usa fondos CSS y recortes importados. No depende de fotos de fondo `hero_*`.
- En teléfono «Suscríbete» no está en la barra. Aparece dentro del menú. En escritorio horizontal vuelve a la barra.
- Si el recorte es más alto que la ventana, los controles se quedan en el borde visible.
- Los controles del hero son círculos de cristal, fondo blanco translúcido y desenfoque de 16 px. Miden `clamp(2.75rem, 3.4vw, 4rem)`. El indicador activo es una píldora con degradado `#7b4ef2` → `#5428d6` que se desliza de un punto al otro.
- Inglés, chino, alemán, francés e italiano de la diapositiva de enero van en una barra de vidrio. En escritorio quedan a la derecha del megáfono.
- Los planes de pago van entre los testimonios e «Impulsa tu futuro», sobre `#fdf9ff`. El plan con beca lleva un listón violeta. El precio semanal usa Jakarta 800. En teléfono las dos tarjetas se apilan.
- La sección «Impulsa tu futuro» va entre los planes de pago y el banner. El fondo baja de azul claro a blanco, con manchas azul y lila detrás del retrato. Una curva `#fdf9ff` separa esa sección de los planes. «Impulsa tu futuro.», los iconos y el botón usan `#2563eb`. El botón «Ver cursos» es un rectángulo redondeado con el hover fluido. El retrato se importa desde `assets-source/home/future_portrait.png`. En teléfono las tres tarjetas se montan sobre la foto; desde 64 rem quedan a la derecha, pegadas al retrato. Debajo, el título y una onda lila van juntos. Cada ayuda lleva un icono de trazo azul sobre un cuadro con degradado claro. Van en 2×2 y, desde 64 rem, en una fila con una línea entre cada una.
- `/cursos` abre a pantalla completa. El fondo es la foto de la ciudad, con un velo oscuro. El título dice «Aprende» y el idioma en Caveat, con un subrayado de `#ff172e` a `#ff8a00`. El botón «Conoce el curso» es la píldora violeta. Sobre una foto y antes de hacer scroll, la barra es vidrio más claro: blanco al 12 %, desenfoque de 9 px y violeta `#4019b3`. Desde 56 rem el texto y las tarjetas van en dos columnas; por debajo, el texto queda arriba y las tarjetas en fila. Después siguen el equipo docente, la plataforma con cuatro vistas de ejemplo y el aviso de inscripciones del 7 de enero.
- `/contacto` usa el mismo título manuscrito. El botón de WhatsApp es la píldora violeta. Los métodos de pago cambian entre inscripciones y colegiaturas, sobre fondo `#fdf9ff`, y muestran los logotipos de BBVA y Santander. El formulario tiene ondas azules y el botón «Preparar correo» en `#0954fa`. Las preguntas frecuentes van en dos columnas desde 52 rem, con un sello violeta.
- El banner «Invierte en ti» va después de «Impulsa tu futuro». La frase «Tu próximo curso empieza aquí» y la foto del escritorio van en HTML y CSS, con la foto importada desde `assets-source/home/course-desk.png`. El título, el párrafo y el botón van centrados en el hueco. Desde 48 rem, y en horizontal, se suman tres datos en dos líneas bajo el botón. En teléfono vertical no se muestran. «ti» usa Caveat en `#0954fa`. El botón es la píldora violeta del hero.

## Movimiento

- La curva habitual es `cubic-bezier(0.23, 1, 0.32, 1)`.
- Al cambiar de diapositiva, el hero se desplaza de lado. En el teléfono ese movimiento lo hace el dedo; el scroll vertical de la página se conserva. La píldora del indicador usa un resorte.
- Las entradas de sección suben 24 px y aparecen en 0.45 s, con 0.07 s entre elementos.
- El hero entra con el mismo criterio, en pasos de 0.08 s.
- La barra entra al cargar: la cápsula baja (700 ms) y se despliega a lo ancho (900 ms); logo, enlaces y «Suscríbete» suben 0.6 rem y pasan de borrosos a nítidos, de 350 a 680 ms. Solo en cargas completas, no al navegar entre páginas.
- El paso de barra flotante a acoplada dura 500 ms: el contenido sube con `translate` y el fondo se estira hasta los bordes.
- Con `prefers-reduced-motion`, esas entradas y los hovers de desplazamiento se detienen.

## Foco

- El foco visible general es un contorno blanco de 2 px con un halo dorado.
- En la barra, el foco es un contorno violeta de 3 px.
- El enlace «Saltar al contenido» aparece al recibir el foco.

## Cómo seguir esta guía

1. Reutilizar los colores de esta paleta antes de agregar uno nuevo.
2. Mantener Plus Jakarta Sans variable como fuente principal, con cuerpo 400.
3. Usar Caveat para «sueños», «11 de enero» y los demás acentos manuscritos ya definidos, y Kalam solo para una marca manuscrita.
4. Si un color, una letra o un tamaño cambia, actualizar este archivo en el mismo trabajo.
