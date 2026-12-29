# Tareas — 005 Datos y dashboards

## Fase 1 — Investigación pendiente

- [ ] T001 Resolver fuente MEF, catálogo UBIGEO y licencia de geometrías; actualizar `research.md` → VAL-42

## Fase 2 — Fundamentos de datos

- [ ] T002 Contratos de manifiesto, fila y `DashboardSpec` con tests → `src/contracts/` · VAL-31
- [ ] T003 Exportación a JSON Schema y verificación de deriva → `scripts/`, `pipelines/schemas/` · VAL-30
- [ ] T004 Proyecto uv, `common/` (instantánea, emisión determinista, validación) y registro → `pipelines/` · VAL-29

## Fase 3 — HU3: actualización segura

- [ ] T005 [HU3] Pipeline `municipal_budget` con reglas y reconciliaciones → `pipelines/municipal_budget/` · VAL-28
- [ ] T006 [HU3] Resumen de cambios y verificación de hashes → `pnpm data:build`, `pnpm data:check` · VAL-29
- [ ] T007 [HU3] Workflow de datos sin permisos de publicación; recordatorio programado → `.github/workflows/data.yml` · VAL-51

## Fase 4 — HU1: exploración

- [ ] T008 [P] [HU1] Geometrías simplificadas por nivel → `scripts/build-geo.ts` · VAL-15
- [ ] T009 [P] [HU1] Componentes de visualización en servidor e isla → `src/viz/` · VAL-16, VAL-14
- [ ] T010 [HU1] Renderizador y controles con filtros en URL → `src/features/dashboards/` · VAL-31, VAL-38
- [ ] T011 [HU1] Rutas `/datos` y `/datos/[slug]` con metodología y JSON-LD `Dataset` → `src/app/datos/` · VAL-26
- [ ] T012 [HU1] Dashboard de ejecución presupuestal → `content/dashboards/` · VAL-35
- [ ] T013 [HU1] E2E del flujo UX-02 y accesibilidad de vistas → `tests/e2e/` · VAL-07, VAL-08

## Fase 5 — HU2: descarga y verificación

- [ ] T014 [HU2] Descargas CSV, JSON y manifiesto; fecha de corte en el HTML inicial → `src/features/dashboards/` · VAL-48

## Fase 6 — HU4: extensión

- [ ] T015 [HU4] Fixture de dashboard con vista `custom` registrada → `tests/fixtures/` · VAL-33

## Fase 7 — Cierre del release V1.1

- [ ] T016 Actualizar el caso de análisis con enlace al dashboard → `content/projects/` · VAL-04
- [ ] T017 Lighthouse, presupuestos y recursos sobre la ruta del dashboard → VAL-13, VAL-14, VAL-15
- [ ] T018 Verificar contenido mínimo de V1.1 y publicar → VAL-52
