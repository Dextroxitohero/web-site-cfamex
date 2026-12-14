# Historial de cambios

Alcance: solo la carpeta `sitio-web`.

Cada commit de esta carpeta agrega una entrada con lo que se hizo y lo que se validó.

Antes de crear el commit se revisan `README.md`, `spec.md`, `task.md`, `design.md` y este archivo, y se actualizan si el cambio los afecta.

## Cómo anotar un commit

```md
## AAAA-MM-DD — mensaje del commit

**Commit:** hash corto, o «pendiente» si todavía no existe.

### Qué se hizo

- Cambio principal y por qué.

### Qué se validó

- Comprobación hecha y resultado.
```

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
