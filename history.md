# Historial de cambios

Alcance: solo la carpeta `sitio-web`.

Cada commit de esta carpeta agrega una entrada con lo que se hizo y lo que se validó.

Antes de crear el commit se revisan `README.md`, `spec.md`, `task.md`, `design.md` y este archivo, y se actualizan si el cambio los afecta.

## 2026-12-20 — Documentación alineada con el código

**Commit:** 8638bfd

### Qué se hizo

- README, spec, task y design describen el menú, las rutas, los componentes de cliente, las imágenes y el estilo actuales.
- Se quitaron los apéndices del 15 de diciembre que contradecían el sitio vigente.

### Qué se validó

- Se contrastaron los cinco archivos con las rutas, el menú, el footer, el hero, el banner y los pesos tipográficos del código.

## 2026-12-20 — Planes, contacto y limpieza

**Commit:** 337f68f

### Qué se hizo

- El inicio suma los planes de pago entre los testimonios e «Impulsa tu futuro». La diapositiva de enero incluye italiano. El menú agrega Inicio.
- `/contacto` suma el formulario que prepara un correo y las preguntas frecuentes. Los bancos se muestran con logotipo.
- El footer enlaza el teléfono, el correo y las redes. Preguntas frecuentes y Misión y visión bajan a la sección correspondiente.
- Se quitó el estilo sin uso de Quiénes somos y se dejó el logotipo de Santander solo con el dibujo visible. En teléfono vertical, el banner «Invierte en ti» vuelve a ocultar los tres beneficios.

### Qué se validó

- `npm run typecheck`, `npm run lint` y `npm run build` pasan. La compilación genera 14 rutas.
- En escritorio y en 390 px se revisaron el inicio, los planes, el menú, el footer y `/contacto`. Colegiaturas cambia las cuentas. `/preguntas-frecuentes` y `/mision-y-vision` llegan a su sección.

## 2026-12-17 — Cursos, contacto y barra de vidrio

**Commit:** 9cf308f

### Qué se hizo

- `/cursos` suma el equipo docente, la vista de la plataforma y el aviso de inscripciones del 7 de enero. Los textos del carrusel ahora hablan de una situación concreta por idioma.
- `/contacto` deja de estar vacía: canales de Facebook, Instagram, WhatsApp y correo, y métodos de pago con copia al portapapeles.
- Los controles del hero de inicio pasan a un componente compartido. Sobre una foto, la barra flota más transparente.
- La foto de ciudad visible en `/cursos` se pide al entrar. La anterior y la siguiente se piden cuando el navegador está libre.

### Qué se validó

- `npm run typecheck`, `npm run lint` y `npm run build` pasan.
- En `/cursos` el carrusel pasa a francés, la plataforma cambia a «Mis clases» y se ve el aviso del 7 de enero.
- En `/contacto` aparecen los canales y, al elegir colegiaturas, cambian las cuentas.

## 2026-12-16 — Carga diferida de las fotos de cursos

**Commit:** 9cf308f

### Qué se hizo

- En `/cursos` la foto de ciudad visible se pide al entrar. La anterior y la siguiente se piden cuando el navegador está libre. El resto espera a que el carrusel se acerque.
- Las tarjetas que quedan a más de un lugar del centro usan carga perezosa.

### Qué se validó

- Al abrir `/cursos` se piden Nueva York, y enseguida París y Roma. Berlín y Shanghái no entran. Al pasar a francés aparece Berlín; al llegar a alemán, Shanghái. El título cambia con la foto.

## 2026-12-16 — Carrusel de cursos

**Commit:** 08c727b

### Qué se hizo

- `/cursos` dejó de estar vacía. Muestra los cinco idiomas con foto de ciudad, tarjetas y un diálogo para pedir información por correo.
- En esa ruta la barra se aclara para leerse sobre la fotografía.
- Se quitaron la ciudad y el país, que no se mostraban, y el scroll de las tarjetas, que la fila ya no usa.

### Qué se validó

- `npm run typecheck`, `npm run lint` y `npm run build` pasan.
- En `/cursos` el carrusel pasa de inglés a francés, el diálogo abre «Pedir información» hacia `controlescolar@cfamex.com` y las fotos cargan.

## Cómo anotar un commit

```md
## AAAA-MM-DD — mensaje del commit

**Commit:** hash corto, o «pendiente» si todavía no existe.

### Qué se hizo

- Cambio principal y por qué.

### Qué se validó

- Comprobación hecha y resultado.
```

## 2026-12-14 — Barra que se acopla, inicio arriba y hover fluido

**Commit:** 90a7a05

### Qué se hizo

- La barra es más transparente al inicio (blanco al 28 %). Al cargar el sitio baja y se despliega, y sus elementos entran en cascada.
- Al hacer scroll la barra deja de flotar y se pega al borde superior, de lado a lado, sin perder lo translúcido. El cambio usa `translate` y el fondo, no `padding`, para no recalcular el layout en cada cuadro.
- El área vacía alrededor de la cápsula ya no bloquea clics (`pointer-events`).
- Al abrir o recargar el sitio siempre empieza arriba: un script en línea del layout desactiva la restauración del scroll del navegador. Si la dirección trae un ancla, se respeta.
- «Ver cursos», «Suscríbete», «Ver todos los cursos» y «Volver al inicio» tienen un hover fluido: una gota de tinta que nace donde entra el cursor y se recoge hacia donde sale. Ya no se levantan. Se probaron y descartaron olas de líquido, un brillo que cruzaba el botón y un resplandor.
- Las flechas del hero y de cursos conservan su hover original.

### Qué se validó

- `npm run lint`, `npm run typecheck` y `next build` pasan.
- Pendiente de revisión en el navegador.

## 2026-12-15 — Sección Impulsa tu futuro

**Commit:** pendiente

### Qué se hizo

- Entre los testimonios y el banner se agregó «Aprende. Practica. Impulsa tu futuro.» con el retrato, tres datos, el botón a `/cursos` y cuatro ayudas.
- El retrato se guardó como `future_portrait.webp` sin el fondo negro.

### Qué se validó

- En 1440 px la sección queda entre testimonios y el banner: texto, retrato y tres datos en tres columnas; abajo, cuatro ayudas en una fila.
- En 390 px el texto va arriba, el retrato al centro y las tarjetas se montan sobre la foto; las cuatro ayudas van en 2×2. El botón lleva a `/cursos`.
- El fondo baja de azul a blanco, con manchas detrás del retrato. El título de las ayudas y la onda van juntos, y entre cada ayuda hay una sola línea.
- Las cuatro ayudas usan iconos de trazo propios, sobre cuadros con degradado azul, como en la referencia.

## 2026-12-15 — Banner Invierte en ti

**Commit:** pendiente

### Qué se hizo

- Después de los testimonios se agregó el banner con las fotos de móvil y web. El título, el párrafo, «Ver todos los cursos» y los tres datos van encima del hueco de la imagen.

### Qué se validó

- En 1440 px se ve `invite_web.jpg`: el texto al centro, la frase a la izquierda y la foto a la derecha.
- En 390 px se ve `invite_sm.jpg`: el texto queda entre la frase y la foto, sin taparlas. El botón lleva a `/cursos`. Los tres datos no se muestran en teléfono vertical.
- En escritorio los tres datos van en dos líneas iguales para que iconos y textos coincidan.

## 2026-12-15 — Limpieza de imágenes y de la cursiva

**Commit:** 611bb0c

### Qué se hizo

- Se quitaron los tres JPG viejos de enero en `assets-source/home`. El sitio no los usaba.
- Poppins ya no carga la cursiva. Ningún texto la usa.

### Qué se validó

- `npm run typecheck` pasa.

## 2026-12-15 — Hero de la tableta vertical

**Commit:** 611bb0c

### Qué se hizo

- En tableta vertical, desde 48 rem, el hero usa la foto ancha de la web y el texto a esa escala. El teléfono vertical sigue en 390×844.

### Qué se validó

- En 768×1024 las dos diapositivas usan la foto L, miden 768×432 y el título queda en 30 px. El botón queda separado de los controles.
- El teléfono vertical no cambia.

## 2026-12-15 — Hero del teléfono en horizontal

**Commit:** 611bb0c

### Qué se hizo

- Si el teléfono está horizontal, el hero usa la foto ancha de la web y el mismo texto a escala. En vertical sigue el marco 390×844.

### Qué se validó

- En 852×393 se ve `hero_1_L.png` a todo el ancho, con el título en 29 px y el botón separado de los controles.
- En vertical sigue `hero_1_sm.webp` a 390×844. En 1024 px sigue la foto md y en 1440 px la XL.

## 2026-12-15 — Hero de tableta con la proporción web

**Commit:** 611bb0c

### Qué se hizo

- El teléfono se quedó en 390×844.
- Desde 64 rem la tableta muestra la foto apaisada completa y usa los mismos tamaños proporcionales del hero web. La imagen XL sigue desde 90 rem.

### Qué se validó

- En 390 px el teléfono sigue en 390×844 con `hero_1_sm.webp`.
- En 1024 px las dos diapositivas miden 1024×768 con las fotos md, sin recorte. En 1366 px miden 1366×1025 y el título queda en 53 px, cerca de los 55 px de la web.
- En 1440 px sigue `hero_1_XL.png` y el título mide 55 px.

## 2026-12-15 — Rutas de las fotos del hero

**Commit:** 611bb0c

### Qué se hizo

- La foto móvil de idiomas apunta a `hero_1_sm.webp`. La de enero apunta a `hero_2_sm.png`.

### Qué se validó

- Los dos archivos existen en `public/images/home` y miden 853×1844.

## 2026-12-15 — Marco del hero y suscripción en el menú

**Commit:** 611bb0c

### Qué se hizo

- El hero usa el mismo marco en las dos diapositivas: 390×844, 1024×1366 y 1366×1024.
- En teléfono «Suscríbete» sale de la barra y queda dentro del menú. Desde tableta sigue en la barra.

### Qué se validó

- En 390 px las dos diapositivas miden 390×844 y «Suscríbete» está dentro del menú.
- En 1024 px miden 1024×1366 y el botón está en la barra. En 1366 px miden 1366×1024.

## 2026-12-14 — Hero de teléfono y tableta

**Commit:** 611bb0c

### Qué se hizo

- El hero usa `hero_*_sm` hasta 48 rem y `hero_*_md` hasta 80 rem. El texto, «Ver cursos» y los controles quedan encima de la imagen, como en la referencia.
- Desde 80 rem se conserva la imagen XL a todo el ancho.

### Qué se validó

- En 390 px se ven `hero_1_sm` y `hero_2_sm`: el texto arriba, el botón de enero centrado abajo y los controles al pie de la foto.
- En 1024 px se ven `hero_1_md` y `hero_2_md`: texto y botón a la izquierda, sin tapar a la estudiante ni al megáfono.
- En 1440 px sigue la imagen XL y el título mide 55 px.

## 2026-12-14 — Menú original

**Commit:** c347871

### Qué se hizo

- El menú volvió a Poppins 500, a `clamp(0.875rem, 1.05vw, 1rem)` y al trazo lavanda de antes.
- El logo y «Suscríbete» se quedaron con el tamaño que ya tenían.

### Qué se validó

- En 1580 px el menú mide 16 px, Poppins 500, y el trazo es lavanda de 3 px. «Suscríbete» sigue en 19.7 px y el logo en 185 px.

## 2026-12-14 — Puntas del trazo y sin degradado

**Commit:** c347871

### Qué se hizo

- El trazo del menú quedó liso, grueso al centro y en punta en los extremos.
- Se quitó el degradado. La letra del hover es `#5428d6` y el trazo es lavanda `#a18be8`.

### Qué se validó

- Pendiente de revisión en el navegador.

## 2026-12-14 — Trazo del menú un poco más grueso

**Commit:** c347871

### Qué se hizo

- El trazo volvió a la línea redonda de antes. Solo subió de `0.2em` a `0.28em`.

### Qué se validó

- En hover, «Cursos» vuelve a mostrar la línea redonda y el degradado. El trazo mide 5 px, frente a los 3.6 px de antes.

## 2026-12-14 — Menú más marcado

**Commit:** c347871

### Qué se hizo

- El menú pasó a Poppins 600 y a `max(0.9625rem, 1.155vw)`, un 10 % sobre la medida anterior y sin tope.
- El trazo del hover subió a `0.2em`. La letra y el trazo usan degradado violeta.

### Qué se validó

- En 1580 px el menú mide 18.2 px, Poppins 600. En hover, «Cursos» muestra el degradado y el trazo de 0.2 em.

## 2026-12-14 — Menos espacio alrededor de la flecha de cursos

**Commit:** c347871

### Qué se hizo

- La flecha de cursos solo deja 0.4 rem del lado de las tarjetas. El margen exterior se lo quedó la fila.

### Qué se validó

- La flecha queda a 6 px de las tarjetas y pegada al borde de la fila, sin montarse sobre ellas.

## 2026-12-14 — Tamaño original del menú

**Commit:** c347871

### Qué se hizo

- La letra del menú volvió a Poppins 500 y a `clamp(0.875rem, 1.05vw, 1rem)`, el tipo y el tamaño de antes de los cambios. El botón y el logo se quedaron como estaban.

### Qué se validó

- En 1580 px el menú mide 16 px, Poppins 500. «Suscríbete» sigue en 19.7 px y el logo en 185 px.

## 2026-12-14 — Menú con la letra de las descripciones

**Commit:** c347871

### Qué se hizo

- El menú usa Poppins 500, la misma letra de las descripciones. El tamaño no cambió.

### Qué se validó

- El menú y la descripción de cursos usan Poppins en peso 500.

## 2026-12-14 — Favicon del logo

**Commit:** c347871

### Qué se hizo

- El sitio usa el logo CFA como favicon, en `src/app/favicon.ico` y `src/app/icon.png`.

### Qué se validó

- La página enlaza `/favicon.ico` y `/icon.png`. El icono es el logo CFA y la página de inicio responde.

## 2026-12-14 — Menú Convenios y barra ajustada

**Commit:** c347871

### Qué se hizo

- «Alianzas y convenios» pasó a «Convenios». La ruta y el módulo quedaron en `/convenios`.
- La letra del menú bajó un 10 %: `calc(0.765rem + 0.63vw)`.
- «Suscríbete» bajó un 20 %: `calc(0.68rem + 0.56vw)`.
- El logo subió un 5 %: `min(100%, 35.7vw, 10.2375rem)` y, desde 64 rem, `clamp(9.45rem, 12.6vw, 11.55rem)`.

### Qué se validó

- En 1580 px la letra del menú quedó al 90 % de la medida anterior, «Suscríbete» al 80 % y el logo al 105 %.
- El menú dice «Convenios» y abre `/convenios`, con el título Convenios. La ruta anterior ya no existe.

## 2026-12-14 — Flechas fuera de las tarjetas

**Commit:** c347871

### Qué se hizo

- Las flechas de cursos quedaron al lado de las tarjetas, a la mitad de su altura, con espacio propio. Ya no se montan sobre el texto.
- «Ver todos los cursos» se mantiene en una línea. Si la columna se queda corta, esa zona crece y las tarjetas ceden espacio.
- Las tarjetas quedaron un poco más grandes para que no se encojan tanto en pantallas medianas.

### Qué se validó

- Las flechas quedan fuera de las tarjetas, con espacio antes y después, y su centro coincide con el centro de la tarjeta.
- Al avanzar, la fila no regresa al inicio. Si las cinco caben, las flechas no aparecen.
- «Ver todos los cursos» queda en una línea en 1120 px y en 390 px. En la pantalla angosta la columna del texto crece y las tarjetas siguen en 240 px como mínimo.

## 2026-12-14 — Menú con la letra de «Cursos de idiomas»

**Commit:** c347871

### Qué se hizo

- El menú pasó a Kalam 700, la misma letra de «Cursos de idiomas», y quedó un poco más grande.
- El tamaño es `calc(0.85rem + 0.7vw)`. Crece con la pantalla y baja si la pantalla baja.

### Qué se validó

- En 1580 px la letra mide 24.7 px, es Kalam y la barra no se desborda.
- El tamaño medido fue 16.3 px en 390, 22.6 px en 1280, 27 px en 1920 y 31.5 px en 2560.
- En 390 px el menú abierto muestra las cuatro entradas y «Alianzas y convenios» cabe en el panel.

## 2026-12-14 — Fila de cursos sin barra

**Commit:** c347871

### Qué se hizo

- La fila de cursos ya no muestra la barra de scroll. Si alguna tarjeta queda fuera, aparecen flechas de cristal solo de ese lado.
- El dedo y el cursor recorren la fila sin usar esas flechas. Si las cinco tarjetas caben, las flechas no se muestran.

### Qué se validó

- En 1680 px las cinco tarjetas caben y no aparecen flechas. La barra de scroll no se ve.
- En 1180 px y en 390 px sobra contenido: solo se muestra la flecha del lado que todavía se puede recorrer. La flecha mueve la fila. Arrastrar con el cursor también la mueve. La página no se desborda de lado.

## 2026-12-14 — Deslizamiento del hero con el dedo

**Commit:** c347871

### Qué se hizo

- El hero ahora se recorre de lado con el dedo, como un scroll horizontal. Las flechas y el avance automático usan el mismo desplazamiento.
- El dedo en vertical sigue bajando la página. Mientras el dedo está sobre el hero, el avance automático se detiene.

### Qué se validó

- En 390 px el hero mide el doble de ancho por dentro, así que el dedo puede pasar a la siguiente diapositiva. La página no se desborda de lado y sigue pudiendo bajar.
- La flecha anterior regresa a la primera diapositiva.

## 2026-12-14 — Fecha completa y flechas de cristal

**Commit:** c347871

### Qué se hizo

- «11 de enero» tiene aire a la derecha para que la última letra de Caveat no se corte con el degradado.
- Las flechas bajaron a 2.15 rem y el cristal quedó más transparente, más cerca del tamaño de la píldora.

### Qué se validó

- En escritorio, «11 de enero» se lee completo y la tinta queda dentro de su caja.
- Las flechas miden 34 px y la píldora 22 px de alto, con fondo blanco al 38 %. En 390 px la fecha no desborda.

## 2026-12-14 — Controles del carrusel

**Commit:** c347871

### Qué se hizo

- Las flechas del hero pasaron a círculos de vidrio, con un leve levantamiento al pasar el cursor y la flecha que se adelanta hacia el lado al que van.
- El indicador activo es una píldora que se desliza de un punto al otro. La diapositiva entra con un desplazamiento corto.

### Qué se validó

- Las flechas se ven como círculos de vidrio sobre la diapositiva.
- Al pasar de «Cursos de idiomas» a «Cursos de enero», la píldora queda en el punto activo y el título cambia.

## 2026-12-14 — Fecha con la letra de «sueños»

**Commit:** c347871

### Qué se hizo

- «11 de enero» usa Caveat 700, la misma letra de «sueños», y pasó de `1.18em` a `1.5em`.
- El color plano se cambió por un degradado de `#2b8fe6` a `#156fc4` y `#5a3fd6`. Sigue sin trazos debajo.

### Qué se validó

- En escritorio, «11 de enero» se lee en Caveat, a 1.5 veces el título, con degradado de azul a violeta y sin salirse del texto.
- En 390 px la fecha cabe en el ancho y la página no se desborda.

## 2026-12-14 — Imágenes XL a todo el ancho

**Commit:** c347871

### Qué se hizo

- Las dos diapositivas usan `hero_1_XL.png` y `hero_2_XL.jpg`, de 3344×1882.
- Se quitó el encogimiento que dejaba franjas a los lados en pantallas grandes. La imagen ocupa todo el ancho.
- Los controles siguen dentro de la ventana, y el texto sigue creciendo con el ancho de la diapositiva.

### Qué se validó

- En una ventana de 2560×1200 las dos diapositivas usan `hero_1_XL.png` y `hero_2_XL.jpg`, arrancan en el borde izquierdo y el único hueco es la barra de desplazamiento.
- Los controles quedan dentro de la ventana. El título de idiomas mide 3.85 % del ancho y el de enero 3.35 %.
- En 390 px la imagen ocupa todo el ancho, el texto queda debajo y la página no se desborda.

## 2026-12-14 — Proporción del hero entre 1080p y 2K

**Commit:** c347871

### Qué se hizo

- El texto del hero ya no se detiene en un máximo en rem. Desde 64 rem, el título, la etiqueta, el párrafo y el botón miden un porcentaje del ancho de la diapositiva, así que crecen con la pantalla.
- Si la ventana es más baja que la imagen, la diapositiva se reduce para caber en la altura. Los controles del carrusel quedan dentro de esa diapositiva.
- El criterio para revisarlo quedó en `spec.md`: anchos de 1280, 1536, 1920 y 2560 px, imagen completa, controles visibles y la misma proporción de título.

### Qué se validó

- Pendiente de revisar en el navegador.

## 2026-12-14 — Iconos de idioma dentro de la imagen

**Commit:** c347871

### Qué se hizo

- Se quitaron las etiquetas de idioma dibujadas sobre la diapositiva de enero.
- El fondo volvió a ser la ilustración que ya incluye inglés, chino, alemán y francés: `public/images/home/hero-enero-2027.webp`.

### Qué se validó

- En escritorio (1580 px) la imagen muestra el megáfono, el calendario y los cuatro iconos, y el texto queda a la izquierda sin taparlos.
- En 390 px la misma imagen se reduce con la pantalla, el texto queda debajo y la página no se desborda.

## 2026-12-14 — Etiquetas de idioma como la referencia

**Commit:** c347871

### Qué se hizo

- Las etiquetas de inglés, chino, alemán y francés quedaron como píldoras de vidrio, con bandera circular y el nombre en Poppins 800.
- El tamaño de la bandera, el texto y la separación cambia con el ancho de la pantalla. En pantallas menores se apilan en una columna.

### Qué se validó

- En escritorio (1580 px) y a 1100 px las píldoras quedan sobre la imagen, con vidrio, bandera circular, nombre en Poppins 800 y la línea punteada entre banderas.
- En 390 px la columna se mueve debajo del botón, las cuatro etiquetas caben sin desbordar y la línea sigue centrada en las banderas.

## 2026-12-14 — Etiquetas de idioma con la letra de «sueños»

**Commit:** c347871

### Qué se hizo

- Se rehicieron las etiquetas de inglés, chino, alemán y francés para acercarlas a la referencia.
- Los nombres usan Caveat, la misma letra de «sueños». El color sigue siendo `#1b1633`.

### Qué se validó

- En escritorio los nombres se leen en Caveat, color `#1b1633`, con la línea punteada entre las banderas.
- A 390 px las cuatro etiquetas caben en dos columnas y la página no se desborda.

## 2026-12-14 — Idiomas en la diapositiva de enero

**Commit:** c347871

### Qué se hizo

- Se cambió el fondo de enero por la imagen del megáfono sin idiomas.
- Se agregaron las etiquetas de inglés, chino, alemán y francés, a la derecha en escritorio y debajo del botón en pantallas angostas.

### Qué se validó

- Las cuatro etiquetas se ven en escritorio, a 1100 px y a 390 px.
- En escritorio quedan a la derecha del megáfono. En teléfono quedan debajo del botón y no tapan el título.
- La página no se desborda en esos anchos.

## 2026-12-14 — Fecha «11 de enero» en azul

**Commit:** c347871

### Qué se hizo

- Se cambió «11 de enero» a azul `#156fc4` y se quitaron los trazos de abajo.
- El azul parte de la muestra enviada y se oscureció para que se lea sobre el fondo claro.

### Qué se validó

- En escritorio y a 390 px, «11 de enero» se ve azul, sin trazos debajo, y la página no se desborda.
- `npx tsc --noEmit` y el lint de los archivos tocados terminaron sin errores.

## 2026-12-14 — Fecha «11 de enero» en cursiva

**Commit:** c347871

### Qué se hizo

- Se cambió «11 de enero» para acercarlo a la referencia: Poppins 800 en cursiva, violeta `#7a3aef` y dos trazos rosas debajo.

### Qué se validó

- «11 de enero» se ve en cursiva, más grande y con dos trazos rosas, en escritorio y a 390 px.
- En teléfono la fecha cabe en el ancho y la página no se desborda.
- `npx tsc --noEmit` y el lint de los archivos tocados terminaron sin errores.

## 2026-12-13 — Segunda diapositiva del hero

**Commit:** c347871

### Qué se hizo

- Se agregó al hero una segunda diapositiva con la apertura de cursos del 11 de enero.
- El texto superior usa `HandwrittenLabel` con «Inscripciones enero 2027».
- Se creó `HeroDate` para destacar «11 de enero».
- El fondo quedó en `public/images/home/cursos-enero-2027.webp`, con el original en `assets-source/home/cursos-enero-2027.jpg`.
- Las diapositivas se cambian con flechas, indicadores, teclado y deslizamiento, y avanzan solas cada 7 segundos.

### Qué se validó

- La diapositiva de enero se revisó en escritorio, cerca de 1580 px, a 1100 px y a 390 px.
- El texto no tapa el megáfono ni las etiquetas de idioma en esos anchos.
- En teléfono la imagen se ve completa y el texto queda debajo, sin desbordar la página.
- Las flechas y los indicadores cambian de diapositiva, y la primera diapositiva sigue mostrando su contenido.
- «Ver cursos» de la diapositiva de enero abre `/cursos`.
- `npx tsc --noEmit` y el lint de los archivos nuevos terminaron sin errores.

## 2026-12-13 — Inicio público con barra, hero, cursos y testimonios

**Commit:** este cambio. El repositorio partía del commit inicial de Create Next App, `f8ea17e`.

#### Qué se hizo

- Se creó el sitio en Next.js y se dejó la barra como base después de retirar la primera propuesta visual.
- Se armó el inicio con hero, cursos y testimonios.
- Se dejó la barra translúcida con logo, menú y «Suscríbete».
- Se crearon las rutas vacías del menú.
- Se organizaron las imágenes en `public/images/home`, `public/images/courses` y `public/images/testimonials`.
- Se documentó el funcionamiento, los requerimientos, las actividades y la guía de diseño, con alcance limitado a `sitio-web`.

#### Qué se validó

- El inicio respondió en `http://localhost:3000`.
- El hero, los cursos y los testimonios se revisaron en escritorio, cerca de 1580 px, y en un ancho de 390 px.
- Las imágenes de cursos y testimonios cargaron.
- En teléfono no hubo desbordamiento horizontal de la página; las tarjetas de cursos se recorren de lado.
- `npx tsc --noEmit` y `npx eslint src scripts/prepare-testimonials.mjs` terminaron sin errores antes de este commit.
- Los testimonios siguen siendo contenido de muestra y no se validaron como opiniones reales.
# 2026-12-14 — Footer compartido y animaciones de cursos

- Footer adaptable a móvil con logo original, Ayuda, Legales, Nosotros y logotipos de Visa, Mastercard, PayPal y OXXO.
- Nuevas rutas del footer creadas; su contenido definitivo sigue pendiente.
- Derechos reservados centrados y año automático según Ciudad de México, con revalidación diaria.
- Regreso suave al inicio y carrusel sin saltos al cambiar la visibilidad de las flechas.
- Zoom del 40 % únicamente sobre las imágenes de cursos, con transición suave y respeto por movimiento reducido.
- Validación: lint, TypeScript y build correctos; navegación, foco, distribución móvil y animaciones revisados en navegador durante la implementación.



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

## Limpieza de recursos sin uso

Se eliminaron los ocho banners hero_1 y hero_2 en sus variantes L, md, sm y XL, las dos im?genes compuestas invite_sm.jpg e invite_web.jpg y future_portrait.webp de public/images/home. Los componentes usan originales importados y fondos CSS. Se conservan los originales de testimonios y scripts/prepare-testimonials.mjs como recursos de mantenimiento. La carpeta public/images/home deja de contener recursos activos.
