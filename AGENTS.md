# AGENTS.md

Instrucciones para cualquier agente de código (Claude Code, Codex, Cursor u otro). Es la fuente canónica; `CLAUDE.md` la importa.

## 1. Qué es este repo

Sitio personal de Diego Vega, portafolio de ciencia de datos e IA: casos de proyecto, artículos, dashboards con datos públicos e interactivos (juegos y herramientas). Una sola app Next.js 16 en la raíz, pipelines de datos en Python en `pipelines/`. Contexto: `docs/PROJECT_CONTEXT.md`.

## 2. Método: Spec-Driven Development

El proyecto se desarrolla con SDD usando Spec Kit. Tres niveles de especificación, de más estable a más concreto:

| Nivel | Dónde | Qué contiene |
|---|---|---|
| Constitución | `.specify/memory/constitution.md` | Principios no negociables; prevalece sobre todo lo demás |
| Producto (transversal) | `docs/` | Requisitos con ID, contratos, arquitectura, diseño, seguridad, operación |
| Feature | `specs/NNN-nombre/` | `spec.md` (qué y por qué), `plan.md` (cómo), `tasks.md` (pasos verificables) |

Ningún código de producción se escribe fuera de una feature con spec, plan y tareas. El ciclo y los comandos están en `docs/IMPLEMENTATION_PLAN.md` §1.

## 3. Mapa de especificaciones de producto

Cada tema tiene un único documento dueño. Si dos documentos parecen contradecirse, manda el dueño del tema.

| Tema | Dueño |
|---|---|
| Principios | `.specify/memory/constitution.md` |
| Objetivos, alcance y releases (MVP, V1, V1.1, V2) | `docs/PRD.md` |
| Versiones, presupuestos y requisitos no funcionales | `docs/TECHNICAL_REQUIREMENTS.md` |
| Rutas, navegación y estados | `docs/APP_FLOW.md` |
| Contratos de datos (contenido, datasets, dashboards, interactivos) | `docs/BACKGROUND_SCHEMA.md` |
| Arquitectura, módulos y ADR | `docs/ARCHITECTURE.md`, `docs/adr/` |
| Proceso de datos | `docs/DATA_PIPELINE.md` |
| Dirección visual | `docs/DESIGN_BRIEF.md` |
| Tokens y componentes | `docs/DESIGN_SYSTEM.md` |
| Carpetas | `docs/REPOSITORY_STRUCTURE.md` |
| Seguridad, confidencialidad, propiedad intelectual | `docs/SECURITY_REQUIREMENTS.md` |
| SEO | `docs/SEO_REQUIREMENTS.md` |
| Línea editorial y publicación | `docs/CONTENT_STRATEGY.md` |
| Entornos, despliegue, costos y operación | `docs/DEPLOYMENT_OPERATIONS.md` |
| Hoja de ruta de features | `docs/IMPLEMENTATION_PLAN.md` |
| Features | `specs/NNN-nombre/` |
| Pruebas y criterios de aceptación | `docs/VALIDATION_PLAN.md` |
| Requisito → feature → prueba | `docs/TRACEABILITY_MATRIX.md` |

## 4. Autonomía

El objetivo es avanzar sin pedir permiso para lo que ya está especificado. Las aprobaciones se reservan para decisiones difíciles de revertir.

| Nivel | Qué cubre | Cómo actuar |
|---|---|---|
| **A — Autónomo** | Implementar las tareas de la feature aprobada en curso; componentes con tokens existentes; tests; refactors dentro de un módulo; corrección de bugs; dependencias de la lista aprobada (`TECHNICAL_REQUIREMENTS.md` §2); actualizaciones *patch* y *minor* con CI verde; correcciones menores a docs | Hacer, commitear y abrir PR. Resumir en el PR |
| **B — Autónomo con registro** | Redactar `plan.md` y `tasks.md` de una spec aprobada; nuevas rutas ya previstas en `APP_FLOW.md`; nuevos dashboards o interactivos por registro; nuevos campos **opcionales** en contratos; fixtures; nuevos requisitos derivados | Hacer y actualizar en el mismo PR la spec, el documento dueño y `TRACEABILITY_MATRIX.md` |
| **C — Requiere aprobación del autor** | Aprobar una `spec.md` nueva o un cambio de alcance; enmiendas a la constitución; cambios incompatibles en contratos; dependencias fuera de la lista; volver dinámica una ruta; cambios en cabeceras o CSP; cualquier cambio en reglas de confidencialidad; publicar contenido `anonymized`; borrar contenido publicado o cambiar slugs; reescribir historial de git; acciones con costo (plan de Vercel, dominios, servicios); actualizaciones *major* | Proponer en un issue o PR en borrador con alternativas y esperar respuesta. Mientras tanto, continuar con otro trabajo de nivel A o B |

Las aprobaciones se concentran en tres momentos (constitución, Artículo IX): la spec de cada feature, los cambios de nivel C y el cierre de las features que completan un release. Dentro de una feature aprobada no se pide aprobación para trabajo A o B.

## 5. Comandos

```bash
pnpm install                 # Node 24 LTS, pnpm 10 (corepack)
pnpm dev                     # http://localhost:3000
pnpm build                   # next build → .next/
pnpm build:test              # build con rutas internas (/dev/*) → .next-test/
pnpm check                   # Biome: lint + formato
pnpm typecheck
pnpm test                    # Vitest. Uno solo: pnpm test check-budget -t tolerance
pnpm test:e2e                # Playwright; requiere antes build y build:test. Uno solo: pnpm test:e2e --project=webkit -g hydrates
pnpm validate                # límites de módulos (contratos, contenido y confidencialidad se suman en 002)
pnpm budget                  # presupuestos de JS por ruta sobre el build
pnpm data:build <slug>       # pipeline Python (uv) → public/data/<slug>/
pnpm data:check              # reproduce y verifica hashes de todos los datasets
pnpm contracts:export        # Zod → pipelines/schemas/*.schema.json
pnpm validate:spec           # coherencia de docs/ (IDs, matriz, pruebas, ADR, enlaces)
```

`data:build`, `data:check` y `contracts:export` no existen hasta la feature 005. En Windows, si `corepack enable` pide permisos de administrador, use `corepack pnpm <comando>`. `pnpm validate:spec` necesita Python.

Definición de terminado: `pnpm check && pnpm typecheck && pnpm test && pnpm validate && pnpm build && pnpm budget` en verde, y las pruebas `VAL-*` aplicables del área. Si el PR cambia `docs/`, también `pnpm validate:spec`.

## 6. Principios

Los principios no negociables están en `.specify/memory/constitution.md` y no se repiten aquí. Recordatorio operativo de los que más se aplican al programar:

- No leas ni copies archivos fuera de este repositorio, ni de `.private/`, salvo que el autor indique la ruta exacta (CONF-03).
- Ante cualquier duda de confidencialidad, no escribas nada y pregunta (Artículo II).
- `"use client"` solo en las islas de `docs/ARCHITECTURE.md` §4 (Artículo III).
- Una pieza nueva no toca el renderizador ni el host (Artículo IV).

## 7. Convenciones

- TypeScript `strict` y `noUncheckedIndexedAccess`; sin `any`.
- Contratos en `src/contracts/` (Zod) como fuente única; los tipos se derivan con `z.infer`; Python valida contra el JSON Schema exportado.
- Estilos solo con Tailwind y tokens de `src/ui/tokens.css`.
- Componentes `PascalCase.tsx`; utilidades `kebab-case.ts`; un componente exportado por archivo.
- UI en español; código, commits y nombres de archivo en inglés.
- Conventional Commits con alcance por módulo: `feat(dashboards): …`, `fix(interactives/orbita): …`.
- Python: uv, 3.12+, Polars, `jsonschema`; funciones puras para transformaciones.

## 8. Prohibido

- Desactivar reglas, tests o presupuestos para que algo pase.
- `dangerouslySetInnerHTML`, salvo JSON-LD serializado (`SECURITY_REQUIREMENTS.md` SEC-07).
- Scripts de terceros en el cliente.
- Editar archivos generados (`.content-collections/`, `public/data/`, `public/geo/`, `pipelines/schemas/`).

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
