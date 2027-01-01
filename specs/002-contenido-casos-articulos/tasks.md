# Tareas — 002 Casos y artículos

## Fase 1 — Fundamentos (bloquean todas las historias)

- [x] T001 [P] Contratos comunes, proyecto, artículo y taxonomías con tests → `src/contracts/` · VAL-04, VAL-23
- [x] T002 [P] Formato es-PE y tiempo de lectura → `src/lib/format.ts` · VAL-05
- [x] T003 Adaptador de Content Collections y consultas → `content-collections.ts`, `src/content/` · VAL-03
- [x] T004 Taxonomías iniciales → `content/taxonomies/` · VAL-04

## Fase 2 — HU3: protección contra publicación accidental

- [x] T005 [P] [HU3] Escaneo con lista de bloqueo externa (archivos y mensajes de commit) → `scripts/check-confidentiality.ts` · VAL-20
- [x] T006 [P] [HU3] Verificación de metadatos de imágenes → `scripts/check-exif.ts` · VAL-21
- [x] T007 [HU3] Validación de orden de secciones, referencias, `alt` y enlazado → `scripts/validate.ts` · VAL-04
- [x] T008 [HU3] Fixtures positivos y negativos (anonimizado sin autorización, secciones fuera de orden) → `tests/fixtures/content/` · VAL-23, VAL-04
- [x] T009 [HU3] Exclusión de borradores en producción → `src/content/` · VAL-22

## Fase 3 — HU1: caso técnico

- [x] T010 [HU1] Página de caso con secciones numeradas, indicador de procedencia y lecturas (estilo mínimo) → `src/app/proyectos/[slug]/` · VAL-07
- [ ] T011 [HU1] Limpiar y publicar el repositorio del motor VGC (IP-02) → repositorio externo · VAL-24
- [ ] T012 [HU1] Caso del motor VGC → `content/projects/motor-vgc.mdx` · VAL-04, VAL-35
- [x] T013 [HU1] E2E del flujo UX-03 → `tests/e2e/` · VAL-07

## Fase 4 — HU2: artículo

- [x] T014 [HU2] Página de artículo con índice, notas y código → `src/app/articulos/[slug]/` · VAL-07
- [ ] T015 [HU2] Artículo SDD y OCP con agentes → `content/articles/` · VAL-04, VAL-35
- [x] T016 [HU2] E2E del flujo UX-01 → `tests/e2e/` · VAL-07

## Fase 5 — Cierre

- [ ] T017 (Pendiente previo: comprobar que la skill `red-team-estrategico` esté instalada; si no, acordar con el autor la revisión de CNT-06.) Revisión con `red-team-estrategico` y checklist editorial de ambas piezas → VAL-35
- [ ] T018 Ejecutar pruebas de salida → VAL-04, VAL-05, VAL-07, VAL-20, VAL-21, VAL-22, VAL-23, VAL-35

> 01/01/2027. El caso (T012) y el artículo (T015) están redactados con `draft: true`: no se publican hasta la revisión del autor.
> T011: `vgc-engine` es público desde el 29/12/2026 (533 pruebas pasan, 1 omitida; gitleaks sin hallazgos). Falta la decisión del autor sobre los catálogos de datos del juego que incluye (IP-02).
> T017: el autor autorizó publicar esta vez sin la skill `red-team-estrategico`; se mantiene el checklist editorial.
