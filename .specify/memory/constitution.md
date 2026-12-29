# Constitución del proyecto — sitio personal de Diego Vega

- Versión: 1.0.0 · Ratificada: 2026-12-26 · Última enmienda: 2026-12-26

Principios que gobiernan toda especificación, plan, tarea e implementación. Cada `plan.md` los verifica en su sección "Verificación constitucional". Ante un conflicto, la constitución prevalece sobre cualquier otro documento.

## Artículo I — La especificación precede al código

1. No se escribe código de producción sin una feature en `specs/NNN-nombre/` con `spec.md`, `plan.md` y `tasks.md`.
2. `spec.md` describe **qué** y **por qué** (historias, escenarios de aceptación, criterios de éxito), sin tecnología. `plan.md` describe **cómo**. `tasks.md` descompone el plan en tareas verificables.
3. Una ambigüedad se marca como `[NECESITA ACLARACIÓN: …]` en la spec y se resuelve antes de planificar, salvo que tenga un valor por defecto en `docs/PROJECT_CONTEXT.md` §7.
4. Si la implementación revela que la spec estaba mal, se corrige primero la spec y después el código, en el mismo PR.
5. Los requisitos de producto (`docs/`) son transversales y estables; las features los referencian por ID y no los reescriben.

## Artículo II — Confidencialidad ante todo

1. Al repositorio solo entra material publicable. Lo confidencial no entra ni como borrador.
2. Ningún agente lee ni copia archivos fuera de este repositorio salvo indicación expresa de ruta por el autor.
3. Toda pieza derivada de trabajo para clientes requiere autorización escrita y anonimización sin riesgo de reidentificación.
4. Detalle: `docs/SECURITY_REQUIREMENTS.md` §1.

## Artículo III — Estático, ligero y legible sin JavaScript

1. Todas las rutas se generan en build. El servidor no lee cookies, cabeceras ni parámetros.
2. Server Components por defecto; el JavaScript en el cliente se limita a islas declaradas.
3. Los presupuestos de `docs/TECHNICAL_REQUIREMENTS.md` §4 son criterios de aceptación.

## Artículo IV — Abierto a extensión, cerrado a modificación

1. Casos, artículos, dashboards e interactivos se agregan por contenido o por registro.
2. Agregar una pieza nunca modifica el renderizador de dashboards, el host de interactivos ni los layouts.
3. Si una extensión exige tocar el núcleo, se detiene y se propone un ADR.

## Artículo V — Contratos como fuente única de verdad

1. Los contratos de datos viven en `src/contracts/` (Zod). Los tipos TypeScript y los JSON Schema de Python se derivan de ellos.
2. Un cambio incompatible en un contrato migra todo el contenido en el mismo PR.

## Artículo VI — Verificación objetiva

1. Todo requisito tiene al menos una prueba `VAL-*` (`docs/VALIDATION_PLAN.md`) y una fila en `docs/TRACEABILITY_MATRIX.md`.
2. Toda tarea de implementación cita la prueba que la valida.
3. Una feature está terminada solo cuando sus pruebas pasan y `pnpm validate:spec` confirma la coherencia.
4. Los datos publicados son reproducibles: mismas entradas, mismo código, mismos bytes.

## Artículo VII — Accesibilidad y calidad visual

1. WCAG 2.2 AA en ambos temas, desde la primera pantalla.
2. Ningún componente usa valores fuera de los tokens del sistema de diseño.
3. Las decisiones visuales se validan con contenido real, no con texto de relleno.

## Artículo VIII — Simplicidad

1. Una sola app. Paquetes, servicios o bases de datos nuevos solo con un disparador documentado y un ADR.
2. Una dependencia nueva fuera de la lista aprobada requiere ADR.
3. No se construye para releases futuros: cada feature implementa solo su alcance.

## Artículo IX — Autonomía y gobierno

1. Los agentes actúan con los niveles de autonomía de `AGENTS.md` §4.
2. Las aprobaciones del autor se concentran en: la spec de cada feature (antes de planificar), los cambios de nivel C y el cierre de cada feature que completa un release.
3. Dentro de una feature aprobada, el trabajo de nivel A y B no requiere aprobación.

## Gobernanza

- Las enmiendas se proponen por PR con justificación y requieren aprobación del autor.
- Versionado semántico: *major* si se elimina o invierte un principio; *minor* si se agrega uno; *patch* para redacción.
- Cada enmienda revisa las features en curso y registra el impacto en el PR.
