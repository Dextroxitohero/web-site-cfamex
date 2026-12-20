# Especificación del sitio público

Alcance: solo la carpeta `sitio-web`.

Requerimientos vigentes del sitio en `sitio-web`. Se actualizan cuando cambia lo pedido o lo construido.

## Objetivo

Presentar CFA MEX como un centro de idiomas con un inicio claro: quiénes son los cursos, qué idiomas hay y una sección de confianza visual. El resto de las páginas del menú deben existir para que la navegación no falle.

## Alcance actual

Estos requerimientos cubren solo la carpeta `sitio-web`. No aplican a `client/`, `server/` ni al `SPEC.md` de la raíz.

## Requerimientos funcionales

| ID | Requerimiento | Estado |
|----|----------------|--------|
| F1 | El inicio muestra una barra con logo, menú y botón de suscripción. | Cumplido |
| F2 | El menú lleva a Inicio, Cursos, Quiénes somos, Convenios y Contacto. | Cumplido |
| F3 | Las rutas del menú responden y no dan error 404. | Cumplido. Convenios sigue vacío; Cursos, Quiénes somos y Contacto ya tienen contenido |
| F4 | El logo lleva al inicio. | Cumplido |
| F5 | «Suscríbete» prepara un correo a `controlescolar@cfamex.com` y no envía nada por su cuenta. | Cumplido |
| F6 | El hero presenta los cursos de idiomas y un acceso a `/cursos`. | Cumplido |
| F12 | El segundo slide anuncia el 11 de enero con el recorte del meg?fono y fondos CSS. | Cumplido |
| F13 | Las banderas SVG y etiquetas HTML se animan en secuencia. | Cumplido |
| F7 | La sección de cursos muestra los cinco idiomas y enlaza a `/cursos`. | Cumplido |
| F8 | La sección de testimonios usa las fotos entregadas y el estilo de la referencia violeta. | Cumplido, con contenido de muestra |
| F19 | Invierte en ti usa HTML y CSS, foto independiente y tres beneficios. En teléfono vertical esos beneficios no se muestran. | Cumplido |
| F20 | Entre los planes de pago y el banner «Invierte en ti», el inicio muestra «Aprende. Practica. Impulsa tu futuro.» con acceso a `/cursos`, el retrato, tres datos y cuatro ayudas. | Cumplido |
| F23 | Entre los testimonios y «Impulsa tu futuro», el inicio compara los planes de pago con y sin beca. | Cumplido |
| F21 | `/cursos` presenta los cinco idiomas en un carrusel, con foto, tarjeta y un correo para pedir información, y después el equipo docente, la plataforma y las inscripciones. | Cumplido |
| F22 | `/contacto` muestra canales de contacto, los métodos de pago de inscripciones y colegiaturas, un formulario que prepara un correo y las preguntas frecuentes. | Cumplido |
| F9 | Las páginas internas tendrán su propio contenido. | Pendiente |
| F10 | Los testimonios publicados serán reales. | Pendiente |
| F11 | La suscripción tendrá un destino definitivo cuando exista el flujo real. | Pendiente |
| F14 | Todas las páginas muestran el footer con logo, Ayuda, Legales, Nosotros y Aceptamos. | Cumplido |
| F15 | El footer enlaza a Preguntas frecuentes, el teléfono, el correo, Términos y condiciones, Aviso de privacidad, Quiénes somos, Misión y visión y Contacto. También muestra las redes. | Cumplido; las páginas legales siguen sin contenido propio |
| F16 | Aceptamos muestra los logotipos de Visa, Mastercard, PayPal y OXXO. | Cumplido |
| F17 | «Volver al inicio» regresa al principio de la página actual con desplazamiento suave, respetando la preferencia de movimiento reducido. | Cumplido |
| F18 | El footer muestra el logo original y los derechos reservados centrados, con año automático según Ciudad de México y revalidación diaria. | Cumplido |

## Requerimientos de contenido

| ID | Requerimiento | Estado |
|----|----------------|--------|
| C1 | El texto visible está en español. | Cumplido |
| C2 | No se inventan precios, fechas ni cupos. Los planes de pago usan los montos publicados en el inicio. | Cumplido |
| C3 | Los testimonios de muestra quedan identificados como tales y se reemplazan antes de publicar. | Cumplido en código; el reemplazo sigue pendiente |
| C4 | No se agregan datos de contacto distintos de los ya conocidos. El footer muestra `444 193 7398` y `controlescolar@cfamex.com`. | Cumplido |

## Requerimientos visuales

| ID | Requerimiento | Estado |
|----|----------------|--------|
| V1 | La dirección visual sigue las referencias pastel de educación que se entregaron. | Cumplido |
| V2 | El cuerpo usa Plus Jakarta Sans variable, peso 400. | Cumplido |
| V11 | El men? usa Jakarta 700, 16?17 px, con ray?n SVG para hover, foco y ruta activa. | Cumplido |
| V3 | Los títulos y las marcas especiales pueden usar un peso o una familia distinta. | Cumplido |
| V4 | La composici?n del hero adapta los recortes a cada resoluci?n. | Cumplido |
| V9 | Los fondos llenan el ancho y los controles quedan accesibles. | Cumplido |
| V10 | Los tama?os del hero se adaptan a escritorio y tablet seg?n orientaci?n. | Cumplido |
| V13 | M?vil, tablet vertical y escritorio tienen distribuciones independientes mediante CSS. | Cumplido |
| V5 | La barra es translúcida y se integra con el hero. Al hacer scroll se acopla al borde superior sin perder la transparencia. | Cumplido |
| V6 | Las imágenes quedan organizadas por sección. | Cumplido |
| V12 | El footer usa fondo oscuro y columnas en escritorio, con una distribución adaptada a tablet y móvil desde 320 px. | Cumplido |
| V7 | La paleta, las letras y los tamaños se documentan en `design.md` y se reutilizan. | Cumplido |
| V8 | Las secciones nuevas respetan esa guía. | Vigente |

## Requerimientos de interacción

| ID | Requerimiento | Estado |
|----|----------------|--------|
| I1 | Las entradas al hacer scroll usan Motion y respetan `prefers-reduced-motion`. | Cumplido |
| I2 | En pantallas angostas el menú se abre y se cierra con el botón, Escape, un clic fuera o un cambio a escritorio. | Cumplido |
| I3 | Cuando no caben las cinco tarjetas, la fila se recorre con el dedo, el cursor o las flechas. La barra de scroll no se muestra. Si todas las tarjetas caben, las flechas no aparecen. | Cumplido |
| I4 | Hay un enlace para saltar al contenido principal. | Cumplido |
| I5 | Las diapositivas del hero se pueden cambiar con controles visibles, teclado y el dedo. En el teléfono el deslizamiento horizontal cambia la diapositiva y el vertical sigue bajando la página. | Cumplido |
| I6 | Al abrir o recargar el sitio, la página empieza arriba aunque se haya cerrado más abajo. Si la dirección trae un ancla, se respeta. | Cumplido |

## Requerimientos técnicos

| ID | Requerimiento | Estado |
|----|----------------|--------|
| T1 | Next.js App Router, React y TypeScript estricto. | Cumplido |
| T2 | Estilos con Tailwind CSS 4 y CSS propio donde el componente lo necesita. | Cumplido |
| T3 | El sitio se puede levantar con `npm run dev`. | Cumplido |
| T4 | `npm run lint` y `npm run typecheck` deben pasar antes de dar un cambio por terminado. | Cumplido en el estado actual |
| T5 | Los cambios de interfaz se revisan en el navegador, en escritorio y en un ancho de teléfono. | Vigente |

## Criterios de aceptación del hero

Se revisan en el navegador, con la ventana en lo alto de la página, en estos anchos: 1280, 1536, 1920 y 2560 px. En cada uno se prueba al menos una altura de 900 px y la altura 16:9 de ese ancho.

1. Los fondos CSS ocupan todo el ancho. Los recortes se posicionan por resoluci?n sin invadir el texto.
2. Los controles del carrusel quedan dentro de la ventana. Su borde inferior es menor que la altura visible.
3. El título mide cerca del 3.85 % del ancho de la diapositiva. En la diapositiva de enero, cerca del 3.35 %. La diferencia entre anchos no pasa de 0.15 puntos porcentuales.
4. Validar las composiciones de 390?844, 1024?1365 y 1920?1024 y los tama?os intermedios.

## Fuera de alcance por ahora

- Contenido de Convenios, Facturación y las páginas legales.
- Formulario real de suscripción.
- Publicación de testimonios como si fueran reales.

## Mantenimiento

Si un requerimiento cambia, se actualiza esta tabla y se anota el efecto en `task.md`, `design.md` cuando toque el estilo, y `history.md` cuando el cambio entre en un commit.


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
