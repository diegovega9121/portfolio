# Plan — 006 Búsqueda global

## Resumen

Índice generado en build (`docs/BACKGROUND_SCHEMA.md` §8) servido como `/search-index.json`; `CommandMenu` con cmdk y MiniSearch cargados al abrir (`docs/ARCHITECTURE.md` §7).

## Verificación constitucional

| Artículo | Cumple | Cómo |
|---|---|---|
| III | Sí | Carga diferida; índice estático |
| IV | Sí | El índice se deriva de las colecciones; una pieza nueva aparece sin cambios |
| VII | Sí | Navegación por teclado y lector de pantalla |

## Riesgos

| Riesgo | Mitigación |
|---|---|
| El índice crece | Revisión con ADR al superar 100 KB gzip |
