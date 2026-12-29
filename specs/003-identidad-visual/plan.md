# Plan — 003 Identidad visual

## Resumen

Tokens de la propuesta Hidrografía en ambos temas (propuesta de prototipo hasta D-08), tres familias tipográficas, curvas de nivel generadas en build, componentes del sistema, catálogo `/dev/design`, layout con navegación condicional, inicio, índices y Sobre mí.

## Contexto técnico

| Aspecto | Referencia |
|---|---|
| Dirección | `docs/DESIGN_BRIEF.md` |
| Tokens y componentes | `docs/DESIGN_SYSTEM.md` |
| Rutas y estados | `docs/APP_FLOW.md` §1–§6 |

## Verificación constitucional

| Artículo | Cumple | Cómo |
|---|---|---|
| III | Sí | Islas limitadas a tema, menú móvil y filtros; curvas como SVG estático |
| IV | Sí | La navegación se deriva del contenido existente |
| VII | Sí | Validador de contraste, daltonismo y diferenciación (DS-06); catálogo con estados; contenido real; cinco sesiones con usuarios |
| VIII | Sí | Primitivas copiadas de shadcn/ui; sin librería de componentes externa |

## Enfoque

1. `src/ui/tokens.css` con ambos temas y `@theme`; script de validación de contraste y simulación de daltonismo.
2. Fuentes con `next/font` y subconjunto latino.
3. `scripts/build-contours.ts`: relieve del sur del Perú → curvas simplificadas → SVG ≤ 40 KB gzip.
4. Componentes de `DESIGN_SYSTEM.md` §5.1–5.2 y `/dev/design` (excluido de producción).
5. Script inline mínimo de tema en `<head>` (cubierto por ADR-0006).
6. Inicio, `/proyectos` con `ProjectFilters` (Zod sobre la URL), `/articulos`, `/articulos/tema/[tag]`, `/sobre-mi`, 404.
7. Regresión visual en la imagen Docker de Playwright.

## Notas de adopción del prototipo del sistema de diseño

- Las fuentes se sirven con `next/font`; el prototipo usa Google Fonts por `@import`, que la CSP bloquea.
- Los puntos de quiebre van en `@theme`: una variable CSS no sirve dentro de `@media`.
- Los tamaños del prototipo son de escritorio; los móviles salen de `docs/DESIGN_SYSTEM.md` §6.

## Riesgos

| Riesgo | Mitigación |
|---|---|
| Fuente de relieve con licencia restrictiva | Usar un modelo de elevación de dominio público y declarar licencia (IP-03) |
| Tres familias superan el presupuesto | Subconjunto y ejes limitados; si no alcanza, Newsreader solo en artículos |
