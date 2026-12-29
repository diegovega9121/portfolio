# ADR-0007 — Contrato único para interactivos

- Estado: aceptada (2026-12-24)

## Decisión

Juegos y herramientas cumplen `InteractiveModule` (`BACKGROUND_SCHEMA.md` §6): `mount(container, ctx) → cleanup`, independiente del framework. Los metadatos (`meta.ts`) están separados del código para que los índices no lo descarguen. Las herramientas en React usan el adaptador `mountReact`.

## Por qué

- Un solo host, una sola página de detalle y un solo índice para ambos tipos.
- Libertad de motor por interactivo (Canvas 2D, DOM, WebGL) sin afectar al sitio.
- La versión anterior importaba el módulo completo para leer `meta`, lo que anulaba la carga bajo demanda.

## Alternativas

- **Iframe por interactivo**: aislamiento máximo, pero duplica la carga del framework y complica tema, tamaño y accesibilidad. Se reserva para código de terceros.
- **Contratos distintos para juegos y herramientas**: duplicación sin beneficio.
