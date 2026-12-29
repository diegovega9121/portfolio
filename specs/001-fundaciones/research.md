# Investigación — 001 Fundaciones

Prueba técnica del 24/12/2026 (detalle completo en `docs/audit/RED_TEAM_AUDIT.md` §1).

| Pregunta | Resultado | Decisión |
|---|---|---|
| ¿El stack compila en estático con React Compiler y Content Collections? | Sí (Next 16.5.3, React 19.3.1, Tailwind 4.3.5, Content Collections 0.15.6) | ADR-0001, ADR-0003 |
| ¿Cuánto JS carga una página sin componentes cliente? | 134 KB gzip, más 38,6 KB de polyfill `nomodule` no descargado por navegadores modernos | Presupuestos como delta (NFR-PERF-02) |
| ¿Funciona una CSP estática sin `'unsafe-inline'` usando SRI? | No: la página no hidrata por los scripts inline del payload RSC | ADR-0006 |
| ¿Se pueden validar contratos en Python sin duplicarlos? | Sí: `z.toJSONSchema()` disponible en Zod 4.6 | Artículo V de la constitución |

## Por confirmar durante la feature

- Orígenes reales de Vercel Web Analytics y Speed Insights para `connect-src`.
- Estado por defecto de la protección de previews en el proyecto de Vercel.
