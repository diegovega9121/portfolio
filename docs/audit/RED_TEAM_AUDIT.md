# Auditoría Red Team de la especificación — 24/12/2026

Alcance: los 16 documentos de la versión 1 de la especificación. Método: revisión cruzada de coherencia, contraste con documentación oficial (Next.js, Vercel, Tailwind, Content Collections) y prueba técnica con un build real (Next 16.5.3, React 19.3.1, Tailwind 4.3.5, Content Collections 0.15.6, Zod 4.6.7, Chrome headless).

Severidad: **Crítica** (invalida una decisión o expone información), **Alta** (contradicción o riesgo con impacto en el plan), **Media**, **Baja**.

## 1. Evidencia técnica

| Prueba | Resultado |
|---|---|
| Build con React Compiler, Content Collections y `generateStaticParams` | Correcto |
| JS de primera carga de una página sin componentes cliente | 134 KB gzip (+38,6 KB de polyfill `nomodule`, no descargado por navegadores modernos) |
| Scripts inline en una página estática mínima | 6 (payload RSC) |
| CSP `script-src 'self'` + `experimental.sri` | **La página no hidrata** |
| CSP `script-src 'self' 'unsafe-inline'` + SRI | Hidrata |
| Observable Plot en servidor con linkedom, 1 891 puntos | 34 ms |
| Tamaño gzip minificado | Plot 129 KB · MapLibre GL 269 KB · d3-geo 14 KB |
| `z.toJSONSchema()` en Zod 4.6 | Disponible |
| Vercel Hobby | Solo uso personal o no comercial; 5 000 transformaciones de imagen al mes; 10 000 eventos de Speed Insights en 30 días; 50 000 de Web Analytics al mes; protección de previews disponible |

## 2. Hallazgos

| # | Sev. | Hallazgo | Resolución | Dónde |
|---|---|---|---|---|
| 1 | Crítica | La estrategia de CSP quedó abierta y la alternativa sugerida (SRI con `script-src 'self'`) rompe la hidratación en páginas estáticas | `'unsafe-inline'` + SRI + cero scripts de terceros, con controles compensatorios | ADR-0006, SEC-02 |
| 2 | Crítica | Presupuesto de 90 KB de JS por artículo inalcanzable: la base del framework ya es 134 KB | Presupuestos como delta sobre la línea base medida y registrada | NFR-PERF-02, `budgets.json` |
| 3 | Crítica | Fugas de confidencialidad no cubiertas: borradores y estados "pendiente de autorización" en un repo potencialmente público, historial de git, previews, reidentificación en territorios pequeños, agentes que copian desde otros repos locales | Contenido confidencial nunca entra al repo; sin estados intermedios en el esquema; escaneo del historial; protección de previews; regla de reidentificación; regla para agentes; procedimiento de incidente | CONF-01…08, OPS-03, `DEPLOYMENT_OPERATIONS.md` §7 |
| 4 | Crítica | No se consideró que Vercel Hobby es solo para uso personal o no comercial | Condición explícita y decisión del autor | OPS-02, D-03 |
| 5 | Alta | Alcance incoherente: "v1" incluía juegos y búsqueda, el plan lanzaba sin juegos con una sección "próximamente", y los umbrales de Lighthouse diferían entre PRD y validación | Releases MVP, V1, V1.1, V2 en una sola tabla; navegación solo con secciones con contenido; umbral único | `PRD.md` §4, FR-02, NFR-PERF-01 |
| 6 | Alta | Sobreingeniería: monorepo de siete paquetes con Turborepo para un autor; el aislamiento ya lo da el import dinámico | Una app con módulos y límites verificados; workspaces solo por disparador | ADR-0002, NFR-MAINT-01 |
| 7 | Alta | Visualización incompatible con el presupuesto (MapLibre 269 KB, Plot 129 KB) y afirmación sin sustento de "hidratar sobre SVG del servidor" | SVG en build con Plot y d3-geo; Plot en cliente solo al filtrar; MapLibre fuera de la lista aprobada | ADR-0005 |
| 8 | Alta | Pipeline no reproducible: sin instantáneas crudas ni hashes; `generatedAt` rompía el determinismo; extracción automatizada de una interfaz web del MEF; esquemas duplicados en Zod y Pydantic | Instantáneas con SHA-256, linaje, salidas deterministas, exportación manual cuando no hay descarga oficial, JSON Schema exportado de Zod como fuente única | `DATA_PIPELINE.md`, ADR-0004 |
| 9 | Alta | Autonomía de agentes baja: aprobación para cambios de más de tres archivos y plan aprobado por tarea | Tres niveles de autonomía; aprobación solo para decisiones difíciles de revertir y al cierre de fase | `AGENTS.md` §3 |
| 10 | Alta | Sin trazabilidad: requisitos sin prueba (filtros, pausa de juegos) y pruebas sin requisito | IDs únicos, matriz completa y verificador automático | `TRACEABILITY_MATRIX.md`, `pnpm validate:spec` |
| 11 | Alta | Dirección visual genérica (oscuro, verde azulado, Geist, bento): la más común en portafolios técnicos y coincidente con la marca de Vercel | Concepto "cartografía de campo" ligado al dominio del autor | `DESIGN_BRIEF.md` |
| 12 | Alta | Lighthouse CI apuntaba a previews que, protegidas, no son accesibles desde CI | Pruebas contra `next start` local; datos de campo en Speed Insights | OPS-04 |
| 13 | Media | Contrato de juegos importaba el módulo completo para leer metadatos; no cubría herramientas interactivas | `InteractiveMeta` separado e `InteractiveModule` único para juegos y herramientas | ADR-0007 |
| 14 | Media | Dashboards requerían código por dashboard (contrario al principio abierto/cerrado) | `DashboardSpec` declarativo con vía `custom` registrada | `BACKGROUND_SCHEMA.md` §5 |
| 15 | Media | Reglas de esquema contradictorias para casos anonimizados (`clearance` con dos `refine` superpuestos) | `classification` + `authorization` obligatoria si es anonimizado | `BACKGROUND_SCHEMA.md` §2 |
| 16 | Media | Costos no evaluados: cuota de optimización de imágenes, CodeQL solo gratis en repos públicos, minutos de CI en repos privados | Tabla de costos y límites; D-01 | `DEPLOYMENT_OPERATIONS.md` §5 |
| 17 | Media | HSTS con `preload` antes de fijar el dominio (difícil de revertir) | `preload` tres meses después de fijar el dominio | SEC-01, OPS-08 |
| 18 | Media | Regresión visual sin entorno fijo (diferencias de renderizado entre sistemas) | Imagen Docker de Playwright | `DEPLOYMENT_OPERATIONS.md` §4 |
| 19 | Media | Búsqueda y paleta de comandos en el lanzamiento con menos de 10 piezas | Pasan a V1 | FR-14 |
| 20 | Media | Content Collections está en 0.x | Acceso aislado en `src/content/` | NFR-MAINT-03, ADR-0003 |
| 21 | Media | Convención de ranking no documentada (origen del error de lectura en el caso Torata) | Convención y tercil definidos en el contrato y en la metodología | `BACKGROUND_SCHEMA.md` §4.1 |
| 22 | Baja | Información duplicada (presupuestos en dos documentos, checklist editorial en validación, operación dispersa) | Un dueño por tema; cuatro documentos nuevos sin duplicación | `AGENTS.md` §2 |
| 23 | Baja | Metas del PRD sin línea base (porcentaje de recurrentes, contactos sin formulario) | Metas sobre lo controlable; audiencia como métrica observada | `PRD.md` §2 |
| 24 | Baja | Campo `canonical` externo en artículos, contrario al objetivo de canonicidad del sitio | Eliminado | `BACKGROUND_SCHEMA.md` §3 |

## 3. Documentos agregados

| Documento | Por qué | Qué absorbe |
|---|---|---|
| `DATA_PIPELINE.md` | El proceso de datos no tenía dueño | Flujo de datos de ARCHITECTURE y procedimiento de actualización |
| `CONTENT_STRATEGY.md` | Sin línea editorial ni proceso de publicación | Checklist editorial (antes en VALIDATION) y distribución (antes en SEO) |
| `DEPLOYMENT_OPERATIONS.md` | Entornos, costos y operación dispersos | Entornos (antes en TECHNICAL), proceso de publicación y monitoreo (antes en VALIDATION) |
| `TRACEABILITY_MATRIX.md` | Sin relación requisito → fase → prueba | — |
| `docs/adr/0001…0007` | Decisiones sin registro | Tabla de ADR de ARCHITECTURE |

## 4. Riesgos residuales aceptados

- `'unsafe-inline'` en `script-src` (mitigado por ADR-0006; revisar si cambia Next.js o si entra contenido de terceros).
- Dependencia de exportación manual de la fuente MEF hasta confirmar un recurso de descarga oficial (P4).
- Licencia de las geometrías de `geojson-peru` pendiente de verificar (P4).
- Next.js `experimental.sri` es experimental; si se elimina, la CSP sigue siendo válida sin él.

## 5. Addendum 26/12/2026 — Reestructuración a Spec-Driven Development

- Se agrega la constitución (`.specify/memory/constitution.md`) con nueve artículos; los principios no negociables salen de `AGENTS.md` para no duplicarse.
- Las fases P0–P6 se convierten en las features `specs/001` a `specs/007` (más `specs/BACKLOG.md`), cada una con `spec.md`, `plan.md` y `tasks.md` en formato compatible con Spec Kit.
- La matriz de trazabilidad pasa de "fase" a "feature". El verificador comprueba además que cada requisito esté declarado en la spec de su feature y que sus pruebas aparezcan en las tareas.
- El verificador detectó y se corrigieron 11 huecos de cobertura entre requisitos, pruebas y tareas (por ejemplo, la revisión manual de accesibilidad sin tarea en la feature 003).

## 6. Addendum 26/12/2026 — Identidad visual v3 y diferenciación

- Se auditó la propuesta de identidad v3. Se adoptan sus tokens de interfaz (cuatro superficies, borde funcional, roles separados de azul e interacción, texto oscuro sobre botones en modo oscuro).
- Se corrigen: paleta categórica (series indistinguibles con deuteranopia, ΔE 1,3), "sin datos" igual a "valor bajo" (1,05:1, ahora con trama), serie de datos casi igual al acento, foco sin desplazamiento.
- Se descartan: sección de servicios (plan Hobby, D-03), la tipografía y el acento anteriores, por cercanía con la identidad del empleador. El acento pasa a cobre.
- Nuevo requisito DS-06 (diferenciación del empleador), verificado contra una paleta guardada fuera del repo.
- Toda la dirección visual queda como **propuesta de prototipo** hasta el checkpoint D-08.
- 26/12/2026: a pedido del autor, el acento cambia de cobre a verde agua (`#0F766E` / `#2DD4BF`); el verde de éxito se mueve a verde hoja para no confundirse con él.
- 26/12/2026: el autor adopta de forma provisional la paleta 344 adaptada (negro neutro, azul `#1C4286`, violeta `#7E4C80`, canela como fondo puntual). La categórica se reduce a 4 series para no chocar con el violeta.

## 7. Addendum 29/12/2026 — Adopción en el repositorio

- Posicionamiento: ciencia de datos e IA primero; territorio como especialidad. El pilar `territorio-datos` pasa a `ciencia-datos` (sin contenido que migrar).
- Orden de releases: V1 = laboratorio (007); V1.1 = dashboards y búsqueda (005, 006). Las secciones anteriores de esta auditoría conservan la numeración original.
- Las rutas internas pasan de `/_design` y `/_probe` a `/dev/design` y `/dev/probe`: App Router no genera rutas para carpetas que empiezan con guion bajo.
- `upgrade-insecure-requests` solo en Vercel; SRI por reconfirmar en la primera preview (ADR-0006).
- Documentos depurados para el repositorio público.
