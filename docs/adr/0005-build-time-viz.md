# ADR-0005 — Visualización renderizada en build

- Estado: aceptada (2026-12-24)

## Contexto

Mediciones de la prueba técnica del 24/12/2026 (gzip, minificado): Observable Plot 129 KB, MapLibre GL 269 KB, d3-geo 14 KB. El presupuesto del dashboard es B + 30 KB en la carga inicial.

## Decisión

- Gráficos: Observable Plot ejecutado en el servidor con `document` de linkedom; se envía SVG. Plot se descarga en el cliente solo cuando el usuario cambia un filtro.
- Mapas: d3-geo en build sobre TopoJSON simplificado; SVG con atributos `data-*` para la interacción.
- Tablas: HTML renderizado en servidor; ordenamiento con una isla mínima.

## Consecuencias

- Carga inicial sin librerías de gráficos, legible sin JS, indexable y sin CLS.
- Prueba de viabilidad: 1 891 puntos renderizados en servidor en 34 ms.
- Sin desplazamiento ni zoom continuo en mapas. Si un dashboard lo necesita, se evalúa MapLibre en un ADR nuevo, cargado bajo demanda.
