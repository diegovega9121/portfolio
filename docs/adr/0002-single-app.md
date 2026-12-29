# ADR-0002 — Una sola app con módulos internos

- Estado: aceptada (2026-12-24). Reemplaza la propuesta de monorepo pnpm + Turborepo.

## Contexto

La versión anterior proponía siete paquetes (`web`, `ui`, `viz`, `data-contracts`, `game-kit`, `games/*`, `config`) y Turborepo. Un solo autor, un solo sitio desplegado.

## Decisión

Una app Next.js en la raíz. Separación por carpetas (`src/*`, `interactives/*`, `pipelines/`) con reglas de dependencia verificadas por dependency-cruiser.

## Por qué

- El aislamiento de bundles de los interactivos lo da el import dinámico, no el paquete.
- Menos configuración (un `tsconfig`, un `package.json`, sin caché de Turborepo) y menos superficie para los agentes.
- Los límites siguen siendo verificables.

## Disparadores para revisar

1. Un interactivo requiere su propio build (WASM, empaquetado de assets, otro bundler).
2. Un módulo se reutiliza en otro proyecto (por ejemplo, `src/ui`).

Cuando ocurra, se crea `pnpm-workspace.yaml` y se mueve solo ese módulo a `packages/`.
