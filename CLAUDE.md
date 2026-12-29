# CLAUDE.md

@AGENTS.md
@.specify/memory/constitution.md

## Específico de Claude Code

### Flujo SDD

Todo trabajo pertenece a una feature de `specs/`. Antes de empezar, identifica cuál y en qué paso del ciclo está (`docs/IMPLEMENTATION_PLAN.md` §1).

| Situación | Qué hacer |
|---|---|
| Idea nueva sin carpeta en `specs/` | `/speckit-specify`; deja la spec en "borrador para aprobación" y pide aprobación (nivel C) |
| Spec con `[NECESITA ACLARACIÓN]` | `/speckit-clarify`; si hay valor por defecto en `docs/PROJECT_CONTEXT.md` §7, aplícalo y anótalo |
| Spec aprobada sin plan o sin tareas | `/speckit-plan` y `/speckit-tasks` sin pedir aprobación (nivel B), con la verificación constitucional completa |
| Tareas listas | `/speckit-analyze` y `pnpm validate:spec`; luego `/speckit-implement` tarea por tarea, marcando `[x]` |
| Feature implementada | `/speckit-converge`; si la implementación se apartó de la spec, corrige la spec en el mismo PR |
| Bug | `/speckit-bug-assess` si la extensión está instalada; si no, tarea nueva en la feature afectada con su prueba |

Al abrir el PR: requisitos cubiertos, tareas completadas, pruebas `VAL-*` ejecutadas y nivel de autonomía de cada cambio.

### Herramientas

- Antes de usar una API de Next.js, Tailwind, Content Collections o Plot, revisa la documentación oficial de la versión fijada en `package.json`.
- Vercel MCP: estado de despliegues y logs; acciones solo si el autor las pide (nivel C).
- Navegador: verifica cada cambio de UI en ambos temas a 375 px y 1280 px.
- Subagentes de exploración para búsquedas amplias; trae solo conclusiones.
- Skill `red-team-estrategico`: audita specs nuevas y piezas de contenido antes de pedir aprobación.

### Contenido

- Voz del autor: `docs/CONTENT_STRATEGY.md` §5.
- No inventes cifras, fuentes ni resultados.
- Si una pieza deriva de trabajo para clientes, no la crees en el repo: avisa al autor (constitución, Artículo II).
