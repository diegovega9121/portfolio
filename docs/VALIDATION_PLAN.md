# VALIDATION_PLAN

Cada prueba tiene un ID `VAL-*`. La relación con los requisitos está en `TRACEABILITY_MATRIX.md`; las features que las ejecutan, en el `tasks.md` de cada una (`specs/`).

Tipos: **auto** (CI, bloquea el merge), **auto-aviso** (CI, no bloquea), **manual** (checklist firmado en el PR de release o en la revisión periódica).

## 1. Calidad de código

| ID | Prueba | Herramienta | Tipo |
|---|---|---|---|
| **VAL-01** | Lint y formato | Biome | auto |
| **VAL-02** | Tipos | `tsc --noEmit` | auto |
| **VAL-03** | Límites entre módulos (`ARCHITECTURE.md` §3), incluido que solo `src/content/` importe Content Collections | dependency-cruiser | auto |
| **VAL-50** | Uso de `dangerouslySetInnerHTML` solo en el serializador de JSON-LD | regla de lint con lista permitida | auto |

## 2. Contenido y contratos

| ID | Prueba | Herramienta | Tipo |
|---|---|---|---|
| **VAL-04** | Frontmatter contra contratos; orden de secciones de casos; referencias cruzadas (`related`, `links`); taxonomías; jerarquía de encabezados; `alt` en imágenes; cada pieza enlaza al menos a otra y es enlazada desde un índice | `pnpm validate` | auto |
| **VAL-23** | Un caso `anonymized` sin `authorization` hace fallar el build (fixture negativo) | Vitest sobre el esquema | auto |
| **VAL-35** | Checklist editorial de `CONTENT_STRATEGY.md` §8 | PR de contenido | manual |
| **VAL-52** | Contenido mínimo del release (`PRD.md` §6) publicado | PR de release | manual |

## 3. Funcionales

| ID | Prueba | Herramienta | Tipo |
|---|---|---|---|
| **VAL-05** | Utilidades: formato `es-PE` (`1234567.8` → `1 234 567,8`; `S/`), tiempo de lectura, slugs, serializador JSON-LD | Vitest | auto |
| **VAL-06** | Islas: teclado, estados, sin violaciones axe | Vitest + Testing Library + axe | auto |
| **VAL-07** | Flujos UX-01 a UX-05 de punta a punta, incluido el contenido mínimo de cada página (FR-01, FR-05, FR-07, FR-09) | Playwright | auto |
| **VAL-36** | RSS válido y con contenido completo | validador de feeds en CI | auto |
| **VAL-37** | La navegación omite secciones sin contenido (fixture con y sin dashboards) | Playwright | auto |
| **VAL-38** | Filtros de proyectos y dashboards se reflejan en la URL, se restauran al recargar e ignoran valores inválidos | Playwright | auto |
| **VAL-44** | La búsqueda encuentra piezas publicadas y nunca borradores | Playwright | auto |
| **VAL-45** | Tema por defecto del sistema, alternador persistente, sin parpadeo al cargar | Playwright | auto |
| **VAL-48** | Cada dashboard ofrece CSV y JSON, y muestra la fecha de corte y las fuentes del manifiesto en el HTML inicial | Playwright | auto |

## 4. Accesibilidad y diseño

| ID | Prueba | Herramienta | Tipo |
|---|---|---|---|
| **VAL-08** | axe en rutas plantilla, en ambos temas: 0 violaciones serias o críticas | @axe-core/playwright | auto |
| **VAL-09** | Con `prefers-reduced-motion`, ninguna animación salvo opacidad ≤ 120 ms | Playwright (emulación) | auto |
| **VAL-10** | Regresión visual de `/dev/design` y rutas plantilla, ambos temas, 375/768/1280 px, umbral 0,1 % | Playwright en imagen Docker | auto |
| **VAL-11** | Contraste de todos los pares de tokens sobre su superficie real; distancia entre series de datos con simulación de daltonismo (DS-03); distancia ≥ ΔE 20 frente a la paleta de la lista de bloqueo externa (DS-06) | `check-tokens` | auto |
| **VAL-12** | Sin colores arbitrarios fuera de tokens | regla de lint | auto |
| **VAL-34** | Cinco sesiones cortas con usuarios sobre el prototipo (`DESIGN_BRIEF.md` §10); teclado completo; VoiceOver (Safari, iOS) y NVDA (Firefox) en artículo, dashboard, búsqueda e interactivo; zoom al 200 % | manual | manual |

## 5. Rendimiento y compatibilidad

| ID | Prueba | Herramienta | Tipo |
|---|---|---|---|
| **VAL-13** | Lighthouse móvil en rutas plantilla con los umbrales de NFR-PERF-01, contra `next start` local | Lighthouse CI | auto |
| **VAL-14** | JS de primera carga por ruta y código bajo demanda contra `budgets.json` | `pnpm budget` | auto |
| **VAL-15** | Peso de imágenes, fuentes, datasets y SVG de mapas | script sobre el build | auto |
| **VAL-16** | Con JavaScript desactivado, contenido, SVG iniciales y tablas presentes | Playwright | auto |
| **VAL-17** | E2E en Chromium, Firefox, WebKit y perfiles móviles | Playwright | auto |
| **VAL-39** | Interactivo ≥ 55 fps sostenidos con CPU ralentizada 4× | Playwright + trazas | auto-aviso |

## 6. Seguridad y confidencialidad

| ID | Prueba | Herramienta | Tipo |
|---|---|---|---|
| **VAL-18** | Cabeceras de SEC-01 y CSP de ADR-0006 presentes; la página hidrata con la CSP aplicada; sin violaciones de CSP en consola | Playwright | auto |
| **VAL-19** | Secretos, vulnerabilidades y análisis estático | gitleaks, `pnpm audit`, `pip-audit`, CodeQL | auto |
| **VAL-20** | Lista de bloqueo sobre contenido, código, assets y mensajes de commit en cada PR, y sobre el historial completo del repo cada semana | `check-confidentiality` | auto |
| **VAL-21** | Imágenes sin EXIF, IPTC ni XMP | `check-exif` | auto |
| **VAL-22** | Artefacto de producción sin mapas de fuente, fixtures, `/dev/design` ni borradores (también ausentes de sitemap, RSS y búsqueda) | script sobre `.next` y Playwright | auto |
| **VAL-24** | Revisión manual de confidencialidad de todas las piezas nuevas, incluido el riesgo de reidentificación | PR de release | manual |
| **VAL-25** | Una petición sin autenticación a una preview no recibe contenido | script en CI o revisión | manual |
| **VAL-46** | Ninguna petición a terceros salvo Vercel Analytics y Speed Insights; correo ofuscado; nota de privacidad presente | Playwright (registro de red) | auto |
| **VAL-47** | Enlaces externos con `rel` correcto | Playwright | auto |

## 7. SEO

| ID | Prueba | Herramienta | Tipo |
|---|---|---|---|
| **VAL-26** | Título, descripción, canonical, OG, JSON-LD válido, sitemap, robots y `llms.txt` por ruta plantilla | Playwright + validador de schema.org | auto |
| **VAL-27** | Imagen OG generada por pieza; revisión en el inspector de LinkedIn antes de difundir | build + manual | manual |

## 8. Datos

| ID | Prueba | Herramienta | Tipo |
|---|---|---|---|
| **VAL-28** | Reglas de consistencia y reconciliación de cada pipeline | pytest | auto |
| **VAL-29** | Reproducibilidad: `pnpm data:check` produce los mismos hashes que el manifiesto versionado | script | auto |
| **VAL-30** | `pnpm contracts:export` no genera diferencias | script | auto |
| **VAL-31** | Cada `spec.json` valida contra `DashboardSpec` y sus campos existen en el dataset | `pnpm validate` | auto |
| **VAL-42** | Fuentes y licencias declaradas en cada manifiesto, geometría y fuente tipográfica; revisión de ausencia de datos personales | `pnpm validate` + manual | manual |

## 9. Extensibilidad e interactivos

| ID | Prueba | Herramienta | Tipo |
|---|---|---|---|
| **VAL-32** | Interactivo: montar y desmontar 20 veces sin listeners ni `requestAnimationFrame` residuales; pausa al perder foco; `storage` corrupto restablece el estado; recibe tokens y reduced-motion; embebido en artículo cuando `embeddable` | Vitest + Playwright | auto |
| **VAL-33** | Un dashboard y un interactivo de prueba en `tests/fixtures/` se registran y renderizan sin cambios en el renderizador ni el host | Playwright | auto |
| **VAL-43** | Cada interactivo tiene `LICENSE-ASSETS.md` y sus assets cumplen IP-01 | script + manual | manual |

## 10. Operación

| ID | Prueba | Herramienta | Tipo |
|---|---|---|---|
| **VAL-40** | Revisión de uso y costos frente a límites del plan | Vercel y GitHub | manual |
| **VAL-41** | Simulacro de reversión con Instant Rollback | Vercel | manual |
| **VAL-51** | Configuración del repo y del dominio: rama protegida, Dependabot activo, ningún workflow con permiso de escritura que publique datos, solo las variables de OPS-05 en Vercel, DNSSEC y HSTS según OPS-08, Search Console y Bing verificados | revisión | manual |

## 11. Rutas plantilla y fixtures

Rutas: `/`, `/proyectos`, `/proyectos/<fixture>`, `/articulos`, `/articulos/<fixture>`, `/datos/<fixture>`, `/laboratorio`, `/laboratorio/<fixture>`, `/sobre-mi`, `/404`.

Los fixtures en `tests/fixtures/content/` cubren: título largo, sin portada, muchas etiquetas, tabla ancha, bloque de código largo, caso `anonymized` válido y no válido, dashboard con vista `custom`, interactivo mínimo. Solo existen en el build de pruebas.

## 12. Revisiones periódicas

| Frecuencia | Pruebas |
|---|---|
| Cada PR de contenido | VAL-35 |
| Cada release | VAL-24, VAL-27, VAL-34, VAL-52 |
| Mensual | VAL-40 |
| Trimestral | VAL-25, VAL-34, VAL-51 |
| Una vez antes del MVP | VAL-41 |
