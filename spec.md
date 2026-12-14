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
| F2 | El menú lleva a Cursos, Quiénes somos, Alianzas y convenios, y Contacto. | Cumplido |
| F3 | Esas cuatro rutas responden y no dan error 404. | Cumplido, sin contenido propio |
| F4 | El logo lleva al inicio. | Cumplido |
| F5 | «Suscríbete» prepara un correo a `controlescolar@cfamex.com` y no envía nada por su cuenta. | Cumplido |
| F6 | El hero presenta los cursos de idiomas y un acceso a `/cursos`. | Cumplido |
| F7 | La sección de cursos muestra los cinco idiomas y enlaza a `/cursos`. | Cumplido |
| F8 | La sección de testimonios usa las fotos entregadas y el estilo de la referencia violeta. | Cumplido, con contenido de muestra |
| F9 | Las páginas internas tendrán su propio contenido. | Pendiente |
| F10 | Los testimonios publicados serán reales. | Pendiente |
| F11 | La suscripción tendrá un destino definitivo cuando exista el flujo real. | Pendiente |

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
| V2 | El texto de cuerpo y de interfaz usa Poppins Medium, peso 500. | Cumplido |
| V3 | Los títulos y las marcas especiales pueden usar un peso o una familia distinta. | Cumplido |
| V4 | El hero muestra la foto al 100 % del ancho, sin recortar las orillas. | Cumplido |
| V5 | La barra es translúcida y se integra con el hero. | Cumplido |
| V6 | Las imágenes quedan organizadas por sección. | Cumplido |
| V7 | La paleta, las letras y los tamaños se documentan en `design.md` y se reutilizan. | Cumplido |
| V8 | Las secciones nuevas respetan esa guía. | Vigente |

## Requerimientos de interacción

| ID | Requerimiento | Estado |
|----|----------------|--------|
| I1 | Las entradas al hacer scroll usan Motion y respetan `prefers-reduced-motion`. | Cumplido |
| I2 | En pantallas angostas el menú se abre y se cierra con el botón, Escape, un clic fuera o un cambio a escritorio. | Cumplido |
| I3 | El menú de cursos se puede recorrer de lado cuando no caben las cinco tarjetas. | Cumplido |
| I4 | Hay un enlace para saltar al contenido principal. | Cumplido |

## Requerimientos técnicos

| ID | Requerimiento | Estado |
|----|----------------|--------|
| T1 | Next.js App Router, React y TypeScript estricto. | Cumplido |
| T2 | Estilos con Tailwind CSS 4 y CSS propio donde el componente lo necesita. | Cumplido |
| T3 | El sitio se puede levantar con `npm run dev`. | Cumplido |
| T4 | `npm run lint` y `npm run typecheck` deben pasar antes de dar un cambio por terminado. | Cumplido en el estado actual |
| T5 | Los cambios de interfaz se revisan en el navegador, en escritorio y en un ancho de teléfono. | Vigente |

## Fuera de alcance por ahora

- Contenido de las páginas internas.
- Precios, inscripción y pagos.
- Formulario real de suscripción.
- Publicación de testimonios como si fueran reales.

## Mantenimiento

Si un requerimiento cambia, se actualiza esta tabla y se anota el efecto en `task.md`, `design.md` cuando toque el estilo, y `history.md` cuando el cambio entre en un commit.
