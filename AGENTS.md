# AGENTS.md

Single source of truth for humans and AI agents working on this repo. Moved here from CLAUDE.md on 2026-10-10 by `project-init`'s adopt mode - if this file and the code disagree, the code wins, fix this file.

## Documentation map (read this instead of the code)

1. `AGENTS.md` (this file) - map, how we work, workflow contract.
2. `.agents/CONTEXT.md` - current stack/architecture snapshot and repo facts.
3. `docs/plans/HANDOFF.md` - current state and how to resume, read first if work is mid-flight.
4. `docs/decisions/` - ADRs: why a non-trivial trade-off was decided the way it was.

# Contexto del proyecto

Portfolio personal de Lorenzo Graizzaro. **Sitio 100% estático**, exportado
con Next.js (`output: "export"`) y deployado en GitHub Pages.

- **URL en vivo:** https://lorengrz.github.io/
- **Repo remoto real:** `LorenGrz/lorengrz.github.io` (el nombre de la carpeta
  local, `portfolio`, no coincide con el nombre del repo en GitHub — no
  confundir al buscarlo).
- **Deploy:** automático vía GitHub Actions al pushear a `master`
  (`.github/workflows/deploy-pages.yml`): `pnpm lint` → `pnpm typecheck` →
  `pnpm build` → publica `./out`.

## Stack

Next.js 16 (App Router) · React 19 · TypeScript 5 · Tailwind CSS 4 · pnpm 11.
Fuentes (Mona Sans, JetBrains Mono) self-host vía `next/font`. Iconos: Material
Symbols cargados por `<link>` con `icon_names=` para subsetear glifos (un glifo
nuevo hay que sumarlo a `MATERIAL_SYMBOLS` en `layout.tsx` o se ve su nombre
como texto). Animación: `motion` (ADR 0002).

## Arquitectura — ojo con esto

El proyecto **empezó** como una app dinámica con backend (`src/lib/projects/
repository.ts` con `pg`, `src/components/AdminProjectForm.tsx`, un
`ADMIN_TOKEN` para proteger `POST /api/projects`, pensado para desplegar con
SAM + un adapter de Next.js). **Pivotó a export estático puro** (ver README):
hoy no hay server components ni API routes activas en producción, todo corre
client-side sobre HTML/JS estáticos.

- Ese código de la etapa "dinámica" (`repository.ts`, `AdminProjectForm.tsx`,
  `zod`, `pg` como dependencia, `aws/template.yaml` si existe) sigue en el
  repo pero **no se ejecuta en producción** — es código muerto o a medio
  migrar, no asumir que el admin flow funciona.
- Los proyectos que se muestran hoy salen de un array hardcodeado:
  `src/lib/projects/seed-projects.ts`. Para agregar uno: sumar una entrada ahí
  y pushear a `master`. No hay carga dinámica ni base de datos real en runtime.
- Imágenes: `ContentCreator` y `HumanDetector` usan capturas reales en
  `public/` y Disfrazate su portada (`public/disfrazate-cover.jpg`); los 3
  juegos (Anotador de truco, ImpostorGame, MecanografiaGame) y CuboTimer
  usan una captura real compuesta a 1200x800 en `public/<id>-cover.jpg` (los de
  celular, en un marco inclinado sobre la misma captura desenfocada; las
  capturas salen de sus landings). Prioria y StudyQuest (2026-12-16) usan
  una captura real de su app en un celular inclinado, 1600x1000 sobre un
  degradado con su color (`public/<id>-cover.jpg`). El resto usa
  Unsplash (dominio permitido en `next.config.ts`).
  `images: []` en un proyecto cae a un placeholder con el nombre.

## CV / Resume

- Fuente de verdad: `public/resume.json` / `public/resume.en.json` (formato
  JSON Resume).
- Los PDFs (`public/Lorenzo-Graizzaro-CV-ES.pdf` / `-EN.pdf`) se generan con
  `pnpm cv` (usa `puppeteer-core`, de ahí esa dependencia) a partir de esos
  JSON. Si se tocan proyectos o skills del resume, hay que regenerarlos.
- `scripts/generate-cv.mjs` sigue reglas ATS (basadas en
  `msdanyg/ats-resume-skill`): una sola columna, sin tablas, skills como líneas
  `Categoría: a, b, c`, experiencia apilada Título / Empresa / Fechas, fechas
  `Mon YYYY`, bullets `•` como texto. No reintroducir columnas ni tablas.
  Cada proyecto lleva `demo` (su landing, va como link principal) y `url`
  (el repo, línea "Código:"; Prioria no la tiene porque el repo es
  privado); `moreProjects` cierra Proyectos con una línea de nombres y el
  link al portfolio. En Windows: `CHROME_PATH=<chrome.exe> pnpm cv`.
  Verificar con `pdftotext public/Lorenzo-Graizzaro-CV-ES.pdf -` que el texto
  salga en orden. `description` de cada proyecto no se imprime (solo stack +
  highlights) para no pasar de 2 páginas.
- Orden de secciones del CV (2026-10-15, pedido de Loren): Perfil → Educación →
  Proyectos → Experiencia → Habilidades → Info adicional. La página 1 tiene que
  mostrar Educación y Proyectos completos. El CV lleva 4 proyectos:
  Prioria, StudyQuest, OpenRuleta, FraudDetector (BookLibre se sacó solo del
  CV, no del sitio). FraudDetector se reincorporó para que Experiencia no
  quede cortada entre páginas; además la sección Experiencia lleva
  `keep-together` (`break-inside: avoid`) en `generate-cv.mjs`. Sin emojis en el texto (no se extraen bien
  en ATS).
- Redacción orientada a valor (CV y `summary` de `seed-projects.ts`): las
  tecnologías van solo en la línea "Stack:" / chips; los bullets y resúmenes
  dicen problema → solución → resultado, con verbo de acción. No inventar
  métricas: las únicas confirmadas son ~300 inscripciones de OpenRuleta (solo
  en Data Saturday LATAM 2026), ~35% menos falsos positivos y 40–150 ms de
  FraudDetector. Los eventos (KCD, Ekoparty, Data Saturday — presentó y operó
  OpenRuleta —, Nerdearla, charlas AWS/Codex/Microsoft, hackatones) van en el
  perfil profesional, no en una sección propia (decisión de Loren).

## Comandos

```bash
pnpm dev · pnpm build (→ ./out) · pnpm lint · pnpm typecheck
pnpm cv   # regenera los dos PDFs desde resume.json/resume.en.json
```

## Notas

- `src/app/robots.ts` y `src/app/sitemap.ts` generan `robots.txt`/`sitemap.xml`
  en el build.
- Scroll-reveal solo oculta contenido cuando hay JS (`html.js`); sin JS se ve
  todo igual (progressive enhancement, no rompe accesibilidad).
- `.agents/` está en `.gitignore`: `.agents/CONTEXT.md`, si existe, es solo
  local. Este AGENTS.md es la versión al día.

## Diseño

Rediseño "premium" (2026-09-30, rama `feature/premium-redesign`), aplicado
siguiendo la skill `frontend-design` (`anthropics/skills`, instalada en el hub
de skills en `~/.agents/skills/development/frontend-design/`). Mockup previo
en Claude Design: https://claude.ai/artifact/1FMhf2NTbVFmeYEANoR8Tj (privado).

- Tipografía: `Mona Sans` (variable, eje `wdth`) vía `next/font/google` en vez
  de Geist. JetBrains Mono se mantiene para código/tags.
- Navbar (`site-header.tsx`): ya no muestra el nombre ni ningún monograma —
  solo la píldora de links (izquierda, visible desde `lg`) con indicador que
  se desliza según la sección visible (scrollspy recalculado en cada scroll:
  la última sección cuyo tope pasó el 40% del viewport, o la última al fondo
  de la página; tras un click gana el link clickeado hasta `scrollend`. Antes
  era un `IntersectionObserver` que se desincronizaba al volver de Contacto),
  y el botón "CV" a la derecha (`ml-auto`, sin `justify-between`: con un solo
  hijo visible en mobile ese `justify-between` lo mandaba a la izquierda).
  El toggle mobile/pill es a `lg` (1024px), no `md` — a 768-1024 la píldora
  con 5 links + CV quedaba apretada. Menú mobile a pantalla completa con el
  mismo `open`/Escape de antes; los links de redes del menú mobile reusan la
  clase `.contact-link` (vía `src/lib/contact-links.ts`, compartido con la
  sección Contacto) en vez de texto plano. El menú mobile y el modal del CV
  bloquean el scroll de fondo (`html:has(...)` en `globals.css`).
- Modal del CV (`cv-download-modal.tsx`, 2026-12-15): `<dialog>` nativo con
  `showModal()` (foco atrapado, Escape y foco de vuelta al botón los da el
  navegador); entrada y salida en CSS (`.cv-dialog`, `@starting-style`). Cada
  idioma tiene "Abrir" (pestaña nueva) y descargar (`download`).
- Hero: sin imagen de fondo. Desde 2026-10-30 (refinamiento con
  `frontend-design`) el fondo es un SVG `HeroGraph` (`hero-graph.tsx`):
  un grafo de ramas git (feat/fix/refactor que vuelven a master con merges
  `--no-ff`), con la clase `.hero-graph` en `globals.css`, enmascarado hacia
  el texto y oculto en < 640px. Se quitaron la aurora, la grilla, el grano y
  la píldora "Disponible para nuevas oportunidades". La terminal del hero es
  el único elemento llamativo; sus colores de agente son tokens
  `--agent-scout/-reasoner/-worker`. Sin rótulos `section-kicker` sobre los
  títulos. Los `h2` son cortos ("Sobre mí", "Habilidades", "Proyectos
  destacados", "Experiencia", "Contacto"), alineados a la izquierda y sin
  punto final. Mono solo para código/datos (terminal, stack de proyectos,
  fechas).
- Motion (2026-12-15, ADR 0002, rama `feat/taste-redesign`): librería
  `motion` + skill `design-taste-frontend` (`Leonxlnx/taste-skill`, instalada
  en el hub vía `skills/external/`) usada **como referencia**, no su proceso
  completo (se mantienen estructura, copy y paleta). Qué se mueve:
  - Hero: el `HeroGraph` (`hero-graph.tsx`) se dibuja al cargar
    (`pathLength="1"` + `stroke-dashoffset`), el h1 sube línea por línea
    desde una máscara (`.hero-line`) y la terminal (`hero-terminal.tsx`)
    tipea el prompt y los agentes en loop, sin botón de pausa (Loren pidió
    sacarlo el 2026-12-16; con `prefers-reduced-motion` queda quieta).
    Las entradas del hero son CSS condicionado a `html.js`.
  - Reveal por sección (`components/motion/reveal.tsx`): cada bloque sube
    16px una sola vez al entrar; nunca card por card.
  - Dos "momentos": capítulos de proyectos destacados y timeline de
    Experiencia (`experience-timeline.tsx`, línea naranja que crece con el
    scroll y enciende cada puesto).
  - Capa hover/press con los tokens de taste (`--ease`, `--ease-enter`,
    `--ease-io` en `:root`): botones suben 1px y se hunden al click,
    imágenes `.zoom-img` 1.03, `.link-draw` dibuja el subrayado. Solo con
    `(hover: hover) and (pointer: fine)`.
  - Nav: el indicador de la píldora es un `layoutId` de motion (dentro de
    `MotionConfig reducedMotion="user"`), y el header suma un fondo
    degradado con blur al scrollear (`data-scrolled`).
  - Regla: el HTML estático nunca trae `opacity:0` en línea (no usar
    `initial` de motion en contenido); sin JS todo se ve, y bajo
    `prefers-reduced-motion` todo queda quieto y visible.
- Proyectos (`projects-section.tsx` + `featured-chapters.tsx`): los destacados
  son los 5 que aparecen en el CV (`public/resume.json`), en ese mismo
  orden — Prioria, StudyQuest, OpenRuleta, FraudDetector, BookLibre (desde
  2026-10-15 el CV tiene los 4 primeros; el sitio sigue con 5) — como
  capítulos fijados (2026-12-15, reemplazan al carrusel): desde `lg` con JS
  un marco sticky (`.chapter-frame`) muestra la imagen del capítulo que está
  a mitad de pantalla (`useScroll`), con barra de progreso, mientras los
  textos scrollean nativo; el resto se atenúa. El cambio de imagen es CSS
  (`.chapter-frame-item[data-active]`), sin `opacity:0` en línea. En mobile
  los capítulos son cards con su propia imagen en un carrusel horizontal
  (2026-12-16, pedido de Loren: scroll-snap CSS, la card siguiente asoma,
  borde a borde de la pantalla; bajo `lg`: foto 3:2 en celular y 2:1 en
  tablet, links de 44px). Otros proyectos usa el mismo carrusel bajo `lg`,
  cada fila como card con su miniatura arriba;
  en desktop sin JS o con `prefers-reduced-motion`, cards partidas imagen |
  texto. El modo fijado vive en CSS bajo `html.js` + `(prefers-reduced-motion:
  no-preference)` (no en utilities `lg:`) para que los fallbacks no hereden
  esos estilos. `Project.featured` refleja "está en el CV".
- Otros proyectos (`project-index.tsx`, 2026-12-15, reemplaza a la grilla de
  cards con "ver más"): una lista índice con todos los no destacados, del más
  nuevo al más viejo, una fila por proyecto (título, resumen de una línea
  cortado, hasta 3 chips de stack con los links siempre a su derecha en la
  misma línea (el chip que no entra se cae entero, `.pindex-chips`), año y `StatusPill` si está en progreso). Desde
  `lg` con JS, un panel sticky a la derecha (`.pindex-frame`) muestra la
  imagen de la fila bajo el mouse o el foco del teclado, con crossfade CSS
  (`.pindex-frame-item[data-active]`), arranca en la primera; esa fila
  revela sus links (la `repositoryNote` solo aparece en la hoja), y un único
  fondo detrás de toda la lista (`.pindex-indicator` dentro de `.pindex-rows`)
  viaja a la fila activa; si viviera dentro de cada fila, al deslizarse
  taparía la fila de arriba y sus chips parpadearían. El hover solo cuenta con puntero fino (`pointerType`
  mouse). Bajo `lg`, cada fila lleva una miniatura y al tocarla se abre una
  hoja inferior (`.project-sheet`, `<dialog>` nativo con `showModal()` como
  el del CV: foto grande, título, resumen completo, stack, nota y links); se
  cierra deslizando hacia abajo (drag de motion sobre la foto), con Escape,
  tocando el fondo o con el botón, y bloquea el scroll con `html:has(...)`.
  En desktop, click en una fila abre la misma hoja como panel centrado. Sin
  JS no hay panel ni hoja y cada fila muestra sus links y nota; con
  `prefers-reduced-motion`, crossfade, hoja e indicador quedan quietos.
  Ninguna fila entra por scroll: solo el bloque entero usa `Reveal`.
- Grafo de scroll (`scroll-graph.tsx`, 2026-12-16): un solo grafo git
  continuo por el margen derecho de toda la página, del hero (`#inicio`,
  dos ramas sin nombre) hasta Contacto; desde 1280px con JS reemplaza al
  `HeroGraph`, que queda solo para pantallas más chicas o sin JS. Cada
  sección es una rama `feat/...` que sale de master y vuelve con un merge. HEAD (el punto naranja) baja con el scroll (línea al 55% del
  viewport, con `useSpring`) siguiendo la rama de la sección en pantalla.
  Al abrir la página, HEAD baja una vez desde arriba del grafo hasta la
  posición actual, cuando termina de cargar y el navegador ya restauró el
  scroll o siguió el `#ancla` (1.2–2.4s según la distancia; un scroll en
  medio redirige el recorrido sin frenarlo; quieto con `prefers-reduced-motion`).
  La línea de Experiencia crece hasta la misma altura (`HEAD_LINE`, 55%), así
  que su punta y HEAD quedan alineados.
  El recorrido detrás de HEAD se pinta de naranja, los commits que pasó se
  llenan y solo la rama activa muestra su nombre, en vertical. Mide las
  secciones reales con `ResizeObserver`, así que se arma después de montar
  y es decorativo (`aria-hidden`). Se ve solo desde 1280px, donde el margen
  tiene lugar. El grafo llega hasta el fondo de la página: la última rama
  (`feat/contacto`) se mergea ahí y su nombre sigue visible al final. En el
  último tramo de scroll (`END_RAMP`, 0.7 viewport) HEAD se adelanta a la
  línea del 55% para llegar a ese merge justo cuando la página no baja más.
- Texto: siempre menos texto (regla de Loren, 2026-12-16). Nada de
  descripciones, leyendas ni notas decorativas: solo texto útil.
- Skills: mantiene la organización en categorías (no bento); cada tecnología
  es un tile `.skill-tile` con su logo real a color (SVG CC0 locales en
  `public/icons/`, bajados con `icons.mjs` de taste-skill; procedencia en
  `public/icons/icons-credits.json`). El mapa nombre → archivo es
  `skillIcons` en `page.tsx`; los conceptos (RAG, LLMs, Spec-Driven…) quedan
  como tile de texto. Las marcas negras llevan `filter: "ink"` (invert) y las
  de texto oscuro con color (AWS, pnpm) `"tone"` (invert + hue-rotate).
- Siempre "Node.js/NestJS", nunca "NestJS" solo, en todo texto visible del
  sitio.
- CSS: las clases propias (`.nav-mark`, `.button-primary`, `.card-outline`,
  etc.) viven dentro de `@layer components` en `globals.css` — si quedan
  fuera de ese layer, ganan por orden de cascada sobre utilities de Tailwind
  con el mismo selector (ej. `md:hidden` dejaba de aplicar). Si se agregan
  clases nuevas ahí, van dentro del mismo `@layer components`.
- About: la foto (`me.jpg`) lleva solo un borde fino (el halo con
  gradiente/blur se quitó el 2026-10-30) y es más grande en mobile (`w-64`).
- Título "Software Developer & AI Engineer" (no solo "Software Developer") en
  `<title>`, OpenGraph, Twitter card y JSON-LD (`layout.tsx`), y "Software
  developer y AI Engineer" en el hero/About. Siempre "React/Next.js" en texto
  genérico sobre el stack propio (hero, About, categoría Frontend de Skills);
  en el stack de un proyecto puntual solo si ese proyecto usa Next.js de
  verdad (ver OpenRuleta) — no se fuerza en proyectos que son Vite/CRA.
- Proyectos: el heading de la sección dice "Proyectos destacados" (no "Los
  que están en mi CV.").
- Experiencia (`page.tsx` + `public/resume.json`/`resume.en.json`): las 5
  entradas (Reino Homecenter, UNSAM, Freelance, FABRIC SRL, Banco Nación)
  están sincronizadas con el LinkedIn de Loren en títulos y fechas (última
  sincronización 2026-11-03; el puesto de Vendedor en Panda Distribuidora no
  se muestra a propósito); los bullets se reescribieron
  orientados a resultados (2026-10-15) y `page.tsx` usa la misma redacción.
  Reino Homecenter (2026-12-16, contado por Loren): Full Stack Developer y
  AI Engineer; chatbot de la empresa, aplicaciones internas y skills, MCP y
  RAG para sus agentes de desarrollo y comerciales. LinkedIn todavía no lo
  tiene: pasarlo a mano.
  Contacto: son 3 links (Email, GitHub, LinkedIn; se sacó LeetCode el
  2026-11-03) y las grillas de Contacto y del menú mobile se adaptan a
  cualquier cantidad (el último botón impar ocupa el ancho completo).
  Si cambia el LinkedIn, hay que volver a pasarlo a mano (no hay scraping
  automático) y correr `pnpm cv` de nuevo para regenerar los PDFs.
  Excepción (2026-10-30, pedido de Loren): el puesto de UNSAM se muestra como
  "Instructor Universitario" / "University Instructor" en sitio y CV, no
  "Ayudante de Cátedra". About cierra con un párrafo personal (básquet y
  videojuegos).

## Última revisión

2026-09-07 — se borró el stack de AWS `lorenzo-portfolio` (S3 + CloudFront +
OAC), un duplicado estático sin dominio propio que servía una copia vieja del
sitio. El único deploy vivo es GitHub Pages. No queda nada de AWS: el repo ya
no tenía `template.yaml` (el `.aws-sam/` local era cruft de agosto) y se quitó
`/.aws-sam/` del `.gitignore`. Sigue pendiente el código muerto de la etapa
"dinámica" (`pg`, `zod`, `repository.ts`, `AdminProjectForm.tsx`).

2026-09-04 — primera vez que se documenta en CLAUDE.md (antes solo existía
`.agents/CONTEXT.md`, parcialmente desactualizado).

## Workflow contract

These rules describe this repo's CURRENT reality, detected by `project-init`'s `adopt.sh` on 2026-10-10 - not an aspiration. If a row says "nothing (convention only)", that rule is not mechanically enforced today.

| Rule | Documented | Enforced by |
|---|---|---|
| Single branch flow - `master` is both base and release branch | this section | nothing (convention only) |
| Branch names observed: feature/ (15),fix/ (4),refactor/ (2) | this section | nothing (convention only) |
| PRs merged into `master` via merge commit (21 of last 30 commits are merges) | this section | nothing (convention only) |
| ~98% of the last 50 commit subjects on `master` are Conventional Commits | this section | nothing (convention only) |
| CI: Deploy to GitHub Pages (deploy-pages.yml): push,workflow_dispatch | this section | nothing requires it to pass before merge |
| Repo allows: squash=true, merge-commit=true, rebase=true; delete-branch-on-merge=false | this section | GitHub repo settings (`gh repo view`) |

Changing any rule above: update this table and every enforcement point in the same change, and record it in `docs/decisions/`.

### Recommended (not enforced yet)
- Branch protection on `master` (required status checks, no force-push).


## Documentation rules

- Any decision with a real trade-off (architecture, a hard-to-reverse library/service choice, data model, security trade-off) gets a new ADR under the ADR directory above.
- When work pauses mid-flight, update `docs/plans/HANDOFF.md` before stopping, not after.
- A change that alters architecture, env vars, commands, or deploy updates `AGENTS.md` and `.agents/CONTEXT.md` in the same change.
- Changing any "Workflow contract" rule updates every enforcement point in the same change, per that section above.
