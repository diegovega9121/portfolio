# ADR-0004 — Datasets deterministas y versionados

- Estado: aceptada (2026-12-24)

## Decisión

Cada dataset se genera con un pipeline Python a partir de instantáneas crudas con hash SHA-256. Las salidas (`data.json`, `data.csv`, `manifest.json`) se versionan en git y no contienen marcas de tiempo de generación. El build web nunca contacta fuentes externas.

## Por qué

- Reproducibilidad: cualquiera puede verificar que el dataset publicado corresponde a las entradas declaradas.
- Trazabilidad: cada cambio de datos queda en el historial con su diff.
- Robustez: la caída o el cambio de formato de una fuente no rompe el sitio.

## Consecuencias

- Las instantáneas crudas pequeñas se versionan; las grandes se publican como assets de un release de GitHub con su hash en el manifiesto (`DATA_PIPELINE.md` §4).
- Una actualización de datos es un PR revisable, nunca una publicación automática.
