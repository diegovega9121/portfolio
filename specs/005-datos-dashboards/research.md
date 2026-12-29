# Investigación — 005 Datos y dashboards

| Pregunta | Estado | Resultado o próximo paso |
|---|---|---|
| ¿Plot puede renderizar en servidor? | Resuelta | Sí, con linkedom: 1 891 puntos en 34 ms (ADR-0005) |
| ¿Qué pesa en el cliente? | Resuelta | Plot 129 KB gzip (solo al filtrar), d3-geo 14 KB (solo en build); MapLibre descartado |
| Fuente MEF | Abierta | Consulta Amigable es una interfaz web; verificar si existe un recurso de descarga oficial con licencia de datos abiertos. Mientras tanto, `manual-export` |
| Catálogo de UBIGEO por año | Abierta | Identificar la fuente oficial del INEI y su formato |
| Licencia de `geojson-peru` | Abierta | Identificar la fuente original de las geometrías y su licencia |
| Tamaño del mapa distrital | Abierta | Medir el SVG simplificado; umbral de NFR-PERF-04 |
