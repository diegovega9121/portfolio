# Plan — 002 Casos y artículos

## Resumen

Contratos Zod de proyecto, artículo y taxonomías; adaptador de Content Collections aislado; validaciones de contenido y confidencialidad; páginas de detalle con estilos mínimos sobre tokens provisionales.

## Contexto técnico

| Aspecto | Referencia |
|---|---|
| Contratos | `docs/BACKGROUND_SCHEMA.md` §1–§3, §7 |
| Contenido | `docs/ARCHITECTURE.md` §5, ADR-0003 |
| Confidencialidad | `docs/SECURITY_REQUIREMENTS.md` §1 |
| Línea editorial | `docs/CONTENT_STRATEGY.md` |

## Verificación constitucional

| Artículo | Cumple | Cómo |
|---|---|---|
| I | Sí | El contenido real valida la plantilla antes del diseño |
| II | Sí | Lista de bloqueo, EXIF, esquema sin estados intermedios |
| III | Sí | Páginas estáticas, sin islas salvo `CopyButton` |
| IV | Sí | Nueva pieza = nuevo archivo MDX |
| V | Sí | Esquemas en `src/contracts/` usados por Content Collections |
| VI | Sí | Fixtures positivos y negativos |
| VII | Parcial | Tokens provisionales; definitivos en 003 |
| VIII | Sí | Sin dependencias fuera de la lista |
| IX | Sí | Publicación de contenido real con checklist editorial |

## Enfoque

1. `src/contracts/`: `common.ts`, `project.ts`, `article.ts`, `taxonomy.ts`, con tests.
2. `content-collections.ts` consume los esquemas; `src/content/` expone consultas propias.
3. Plugin de build que verifica el orden de secciones H2 de los casos y la jerarquía de encabezados.
4. `scripts/validate.ts`: referencias cruzadas, taxonomías, `alt`, enlazado mínimo.
5. `check-confidentiality.ts` (lista externa) y `check-exif.ts`, en pre-commit y CI.
6. Rutas `/proyectos/[slug]` y `/articulos/[slug]` con `CaseSheet`, `ProvenanceBadge`, `Reading`, `Toc`, `CodeBlock`, `MarginNote` en versión mínima.
7. Formato `es-PE` en `src/lib/format.ts`.

## Riesgos

| Riesgo | Mitigación |
|---|---|
| Content Collections 0.x cambia su API | Solo `src/content/` lo importa (VAL-03) |
| La lista de bloqueo no está disponible en CI de un fork | El job falla cerrado si falta el secreto |
