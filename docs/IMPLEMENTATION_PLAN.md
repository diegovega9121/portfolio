# IMPLEMENTATION_PLAN — Hoja de ruta de features

El trabajo se organiza con Spec-Driven Development (`.specify/memory/constitution.md`, Artículo I). Este documento solo ordena las features; el detalle de cada una vive en `specs/NNN-nombre/` (`spec.md`, `plan.md`, `tasks.md` y, cuando aplica, `research.md`).

## 1. Ciclo de cada feature

| Paso | Comando (Spec Kit en Claude Code) | Resultado | Aprobación |
|---|---|---|---|
| 1. Especificar | `/speckit-specify` | `spec.md`: historias, escenarios, criterios de éxito, IDs cubiertos | **Sí**: el autor aprueba la spec |
| 2. Aclarar | `/speckit-clarify` | Resuelve `[NECESITA ACLARACIÓN]` o aplica el valor por defecto | Solo si no hay valor por defecto |
| 3. Planificar | `/speckit-plan` | `plan.md` con verificación constitucional | No (nivel B), salvo decisiones de nivel C |
| 4. Descomponer | `/speckit-tasks` | `tasks.md` con tareas trazadas a pruebas `VAL-*` | No |
| 5. Analizar | `/speckit-analyze` y `pnpm validate:spec` | Coherencia entre spec, plan, tareas y matriz | No |
| 6. Implementar | `/speckit-implement` | Código y pruebas, tarea por tarea | No (niveles A y B) |
| 7. Converger | `/speckit-converge` | Implementación contrastada con spec, plan y tareas; se corrige la spec si cambió | **Sí** al cerrar una feature que completa un release |

Las specs de las features 001 a 007 ya están redactadas en estado "borrador para aprobación". Las tareas de las features 005 a 007 se regeneran con `/speckit-tasks` al iniciarlas, porque dependen de lo aprendido antes.

## 2. Features

| # | Feature | Release | Depende de | Sesiones (~3 h) | Cierre |
|---|---|---|---|---|---|
| 001 | [Fundaciones verificadas](../specs/001-fundaciones/spec.md) — spec aprobada, plan listo | MVP (habilitante) | — | 2 | — |
| 002 | [Casos y artículos de punta a punta](../specs/002-contenido-casos-articulos/spec.md) | MVP | 001 | 3 | — |
| 003 | [Identidad visual y navegación](../specs/003-identidad-visual/spec.md) | MVP | 002 | 4 | Checkpoint D-08 |
| 004 | [Lanzamiento del MVP](../specs/004-lanzamiento-mvp/spec.md) | MVP | 003 | 3 | **Release MVP** |
| 005 | [Datos públicos y dashboards](../specs/005-datos-dashboards/spec.md) | V1.1 | 007 | 5 | — |
| 006 | [Búsqueda global](../specs/006-busqueda/spec.md) | V1.1 | 007 | 1 | **Release V1.1** (con 005) |
| 007 | [Laboratorio de interactivos](../specs/007-laboratorio/spec.md) | V1 | 004 (puede empezar en rama tras 003) | 4 | **Release V1** |
| — | [Backlog](../specs/BACKLOG.md) | V2 | ADR | — | — |

```
001 ─▶ 002 ─▶ 003 ─▶ 004 (MVP) ─▶ 007 (V1) ─┬▶ 005 ─┐
                                            └▶ 006 ─┴▶ V1.1
```

El orden de publicación no sigue el número de feature: por decisión del autor (29/12/2026), el primer juego se publica justo después del MVP. Los números se conservan para no romper la trazabilidad.

## 3. Reglas

- Una feature por rama (`NNN-nombre`). No se mezclan alcances.
- Ninguna feature implementa trabajo de otra (constitución, Artículo VIII.3).
- Si una feature descubre un requisito nuevo, se agrega al documento dueño y a la matriz en el mismo PR (nivel B).
- Una feature nueva toma el siguiente número libre y se registra aquí.
