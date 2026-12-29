# Plan — 004 Lanzamiento del MVP

## Resumen

Metadatos centralizados, OG generadas en build, JSON-LD, sitemap, robots, `llms.txt`, RSS; segundo caso y segundo artículo; dominio y operación.

## Contexto técnico

| Aspecto | Referencia |
|---|---|
| SEO | `docs/SEO_REQUIREMENTS.md` |
| Operación y costos | `docs/DEPLOYMENT_OPERATIONS.md` |
| Contenido | `docs/CONTENT_STRATEGY.md` §9 |

## Verificación constitucional

| Artículo | Cumple | Cómo |
|---|---|---|
| II | Sí | Revisión manual de confidencialidad en el PR de release |
| III | Sí | OG, RSS, sitemap y robots estáticos |
| VI | Sí | Validación de JSON-LD y feeds en CI |
| IX | Sí | Checkpoint de publicación |

## Enfoque

1. `src/lib/seo.ts` y `generateMetadata` por ruta; `src/lib/jsonld.ts` con serializador seguro.
2. `opengraph-image.tsx` por segmento con la plantilla visual.
3. `sitemap.ts`, `robots.ts`, `llms.txt`, `rss.xml`.
4. Segundo caso (validación del ranking de Torata) y segundo artículo.
5. Dominio, DNSSEC, consolas de buscadores; simulacro de reversión.
