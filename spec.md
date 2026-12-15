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
| F2 | El menú lleva a Cursos, Quiénes somos, Convenios y Contacto. | Cumplido |
| F3 | Esas cuatro rutas responden y no dan error 404. | Cumplido, sin contenido propio |
| F4 | El logo lleva al inicio. | Cumplido |
| F5 | «Suscríbete» prepara un correo a `controlescolar@cfamex.com` y no envía nada por su cuenta. | Cumplido |
| F6 | El hero presenta los cursos de idiomas y un acceso a `/cursos`. | Cumplido |
| F12 | El hero tiene una segunda diapositiva con la apertura de cursos del 11 de enero y la imagen de fondo entregada. | Cumplido |
| F13 | La diapositiva de enero muestra inglés, chino, alemán y francés dentro de la imagen de fondo. | Cumplido |
| F7 | La sección de cursos muestra los cinco idiomas y enlaza a `/cursos`. | Cumplido |
| F8 | La sección de testimonios usa las fotos entregadas y el estilo de la referencia violeta. | Cumplido, con contenido de muestra |
| F9 | Las páginas internas tendrán su propio contenido. | Pendiente |
| F10 | Los testimonios publicados serán reales. | Pendiente |
| F11 | La suscripción tendrá un destino definitivo cuando exista el flujo real. | Pendiente |
| F14 | Todas las páginas muestran el footer con logo, Ayuda, Legales, Nosotros y Aceptamos. | Cumplido |
| F15 | El footer enlaza a Preguntas frecuentes, Contacto, Facturación, Términos y condiciones, Aviso de privacidad, Quiénes somos y Misión y visión. | Cumplido; las rutas internas siguen sin contenido propio |
| F16 | Aceptamos muestra los logotipos de Visa, Mastercard, PayPal y OXXO. | Cumplido |
| F17 | «Volver al inicio» regresa al principio de la página actual con desplazamiento suave, respetando la preferencia de movimiento reducido. | Cumplido |
| F18 | El footer muestra el logo original y los derechos reservados centrados, con año automático según Ciudad de México y revalidación diaria. | Cumplido |

## Requerimientos de contenido

| ID | Requerimiento | Estado |
|----|----------------|--------|
| C1 | El texto visible está en español. | Cumplido |
| C2 | No se inventan precios, fechas ni cupos. | Cumplido |
| C3 | Los testimonios de muestra quedan identificados como tales y se reemplazan antes de publicar. | Cumplido en código; el reemplazo sigue pendiente |
| C4 | No se agregan datos de contacto distintos de los ya conocidos. | Cumplido |

## Requerimientos visuales

| ID | Requerimiento | Estado |
|----|----------------|--------|
| V1 | La dirección visual sigue las referencias pastel de educación que se entregaron. | Cumplido |
| V2 | El texto de cuerpo, las descripciones y el menú usan Poppins Medium, peso 500. | Cumplido |
| V11 | El menú usa Poppins 500 y `clamp(0.875rem, 1.05vw, 1rem)`. | Cumplido |
| V3 | Los títulos y las marcas especiales pueden usar un peso o una familia distinta. | Cumplido |
| V4 | El hero muestra la imagen completa, sin recortar las orillas. | Cumplido |
| V9 | Desde 90 rem, la imagen XL ocupa todo el ancho, sin franjas a los lados, y los controles del carrusel quedan dentro de la ventana. | Cumplido |
| V10 | Desde 64 rem, el texto del hero crece con la diapositiva y conserva la proporción de la web. | Cumplido |
| V13 | En teléfono vertical el hero usa las imágenes sm dentro del marco 390×844. En horizontal, y en tableta vertical desde 48 rem, usa las L con la proporción web. Desde 64 rem la tableta usa las md completas. | Cumplido |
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

1. La imagen ocupa todo el ancho de la ventana. No quedan franjas a los lados. No se recorta con `object-fit`.
2. Los controles del carrusel quedan dentro de la ventana. Su borde inferior es menor que la altura visible.
3. El título mide cerca del 3.85 % del ancho de la diapositiva. En la diapositiva de enero, cerca del 3.35 %. La diferencia entre anchos no pasa de 0.15 puntos porcentuales.
4. Al agrandar la ventana, el título, la etiqueta, el párrafo y el botón crecen en la misma proporción que la diapositiva.

## Fuera de alcance por ahora

- Contenido de las páginas internas.
- Precios, inscripción y pagos.
- Formulario real de suscripción.
- Publicación de testimonios como si fueran reales.

## Mantenimiento

Si un requerimiento cambia, se actualiza esta tabla y se anota el efecto en `task.md`, `design.md` cuando toque el estilo, y `history.md` cuando el cambio entre en un commit.
