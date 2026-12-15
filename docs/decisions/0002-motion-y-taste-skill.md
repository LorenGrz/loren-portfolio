# 0002. Motion con la librería `motion` y la skill taste como referencia

## Status

Accepted

## Date

2026-12-15

## Context

El refinamiento del 2026-10-30 dejó el sitio casi quieto: solo la entrada del hero se movía, sin
scroll-reveal ni librería de animación (se evaluó `motion` y se descartó). Loren lo sentía tosco y
con pocas animaciones, y pidió un sitio más moderno con la misma información y la misma paleta. La
guía elegida fue `Leonxlnx/taste-skill` (`design-taste-frontend`), una skill pensada para sitios de
empresas con reglas estrictas: una sección por pantalla, copy reescrito, paleta repartida por la
skill, sin carruseles, sin fade-in al scrollear y sin violeta.

## Decision

- Se adopta **`motion`** para lo que va atado al scroll o al layout: los capítulos de proyectos
  (`useScroll`), el timeline de Experiencia, el indicador del nav (`layoutId`) y el reveal por sección
  (`useAnimate` + `useInView`).
- La skill taste se usa **como referencia**, no como proceso: se toman su capa de hover y press
  (tokens `--ease`, lift 2px, zoom 1.03, step y press de botones), la entrada del hero, los dos
  "momentos" y los logos reales (CC0, `icons.mjs`, archivos locales en `public/icons`). Se
  mantienen la estructura de secciones, el copy, la paleta (incluido el violeta `--agent-reasoner`)
  y un reveal suave **por sección** (una vez, 16px; nunca card por card). Su gate se corrió como
  chequeo informativo, no bloqueante.
- El carrusel de destacados se reemplaza por **capítulos fijados**: en desktop con JS un marco
  sticky muestra el proyecto que está a mitad de pantalla mientras los textos scrollean de forma
  nativa (sin scroll-jacking). Con reduced motion o sin JS, cards partidas imagen | texto.
- La regla de progressive enhancement sigue vigente: el HTML estático nunca trae `opacity:0` en
  línea. Las entradas del hero son CSS condicionado a `html.js`, el reveal oculta solo después de
  hidratar y solo lo que está debajo del pliegue, y bajo `prefers-reduced-motion` todo queda quieto
  y visible.

## Alternatives considered

- **Seguir la skill taste completa con su gate en PASS**: reescribía el layout (una sección por
  pantalla) y el copy, y cambiaba la paleta. Contradecía el pedido de mantener info y paleta.
- **Solo CSS + IntersectionObserver, sin librería**: cero dependencias, pero los capítulos sticky,
  el timeline atado al scroll y el indicador con `layoutId` llevaban mucho más código propio. Loren
  eligió `motion`.
- **Mantener el carrusel con transiciones de motion**: la skill prohíbe carruseles, y los capítulos
  fijados aprovechan el scroll que el visitante ya está haciendo.

## Consequences

- El JS total del export pasa de ~197 KB a ~270 KB gzip (sumando todos los chunks); el costo viene
  de `motion`. Si pesa, el siguiente paso es `LazyMotion` con componentes `m`.
- El carrusel y sus reglas (`TRACK_GAP`, scroll-snap, dots y flechas) desaparecen; los destacados
  viven en `featured-chapters.tsx`.
- Los logos de terceros son marcas de sus dueños; la procedencia y la licencia de cada archivo
  están en `public/icons/icons-credits.json`. Un logo nuevo se baja con
  `node <taste-skill>/scripts/icons.mjs fetch <id> --out public/icons`.
