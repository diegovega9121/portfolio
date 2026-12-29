# Plan — 005 Datos y dashboards

## Resumen

Pipelines Python deterministas con instantáneas y linaje; contratos de dataset y `DashboardSpec`; renderizador genérico que produce SVG y tablas en build y redibuja con Plot en el cliente al filtrar.

## Contexto técnico

| Aspecto | Referencia |
|---|---|
| Proceso de datos | `docs/DATA_PIPELINE.md` |
| Contratos | `docs/BACKGROUND_SCHEMA.md` §4–§5 (modelo de datos de esta feature) |
| Visualización | `docs/ARCHITECTURE.md` §6.1–6.2, ADR-0004, ADR-0005 |
| Componentes | `docs/DESIGN_SYSTEM.md` §5.3 |
| Investigación | `research.md` |

## Verificación constitucional

| Artículo | Cumple | Cómo |
|---|---|---|
| III | Sí | SVG y tablas en build; Plot solo al primer filtro |
| IV | Sí | Dashboards por `spec.json`; vistas `custom` por registro |
| V | Sí | Esquemas de fila en Zod exportados a JSON Schema |
| VI | Sí | Reproducibilidad por hash; reconciliaciones |
| VIII | Sí | Sin MapLibre ni base de datos |

## Enfoque

1. `pipelines/` con uv, `common/` y `registry.toml`; `pnpm contracts:export`.
2. Pipeline `municipal_budget` con reglas y reconciliaciones; fixtures sintéticos.
3. `scripts/build-geo.ts`: geometrías → TopoJSON simplificado por nivel.
4. `src/viz`: `PlotSvg`, `ChoroplethSvg`, `DataTable`, `ChartFrame`, `ChartIsland`.
5. `src/features/dashboards/Renderer.tsx` + `DashboardControls` + registro `custom`.
6. Rutas `/datos` y `/datos/[slug]` con descargas y JSON-LD `Dataset`.
7. Fixture de dashboard para probar la extensión sin tocar el núcleo.
