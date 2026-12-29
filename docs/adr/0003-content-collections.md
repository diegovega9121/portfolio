# ADR-0003 — Contenido en MDX con Content Collections

- Estado: aceptada (2026-12-24)

## Decisión

MDX versionado en `content/`, validado con Content Collections usando los esquemas de `src/contracts`. Verificado en la prueba técnica del 24/12/2026: build estático correcto con Next 16.5.3; el adaptador declara compatibilidad con Next `^16`.

## Alternativas

- **Velite**: su integración con Next.js todavía es un fragmento de código, no un paquete mantenido.
- **`@next/mdx` sin capa de contenido**: obliga a reimplementar validación, índices y derivados.
- **CMS headless**: un servicio más para un solo autor que ya trabaja en git.

## Riesgos y mitigación

Content Collections está en versión 0.x. Todo acceso pasa por `src/content/` (NFR-MAINT-03); reemplazarlo afecta un módulo, no el sitio.
