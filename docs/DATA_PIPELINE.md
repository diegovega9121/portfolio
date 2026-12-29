# DATA_PIPELINE

Cómo se obtiene, transforma, valida y publica cada dataset. Los contratos (manifiesto, filas, especificación de dashboard) están en `BACKGROUND_SCHEMA.md` §4–§5; este documento no los repite.

## 1. Principios

| ID | Requisito |
|---|---|
| **DATA-01** | Solo datos de fuentes públicas, con licencia que permita su redistribución. Nada derivado de trabajo para clientes |
| **DATA-02** | Toda entrada cruda se conserva como instantánea inmutable con SHA-256, fecha de obtención y método |
| **DATA-03** | Linaje completo en `manifest.json`: entradas, hash del código, hash del lockfile, hash de la salida |
| **DATA-04** | Determinismo: mismas entradas y mismo código producen archivos idénticos byte a byte (orden de filas y claves fijo, sin marcas de tiempo, redondeo explícito) |
| **DATA-05** | Validación en tres capas: esquema de fila (JSON Schema exportado de Zod), reglas de consistencia (pytest) y revalidación en TypeScript en `pnpm validate` |
| **DATA-06** | Ninguna publicación automática: toda actualización es un PR con el diff de datos y un resumen de cambios |
| **DATA-07** | La fecha de corte se muestra en cada vista y en el manifiesto |
| **DATA-08** | Sin datos personales de individuos privados. Nombres de autoridades públicas solo cuando la fuente oficial los publica y el análisis lo requiere |
| **DATA-09** | Geometrías con fuente y licencia declaradas; unión por `ubigeo`, nunca por nombre |
| **DATA-10** | Agregar un pipeline no modifica el código común ni el renderizador (registro en `pipelines/registry.toml`) |

## 2. Etapas

```
acquire → snapshot → transform → validate → emit → verify
```

| Etapa | Qué hace | Salida |
|---|---|---|
| `acquire` | Descarga por HTTP desde una URL oficial **o** toma una exportación manual que el autor deja en `pipelines/<slug>/inbox/` | Archivo crudo |
| `snapshot` | Normaliza el nombre (`<fuente>_<corte>_<sha8>.<ext>`), calcula SHA-256, lo mueve a `raw/` y lo agrega a `raw/manifest.toml` | Instantánea inmutable |
| `transform` | Funciones puras con Polars: limpieza, tipado, unión con el catálogo de UBIGEO, cálculos | DataFrame |
| `validate` | JSON Schema de fila + reglas de consistencia + reconciliaciones (totales contra los de la fuente) | Informe; falla si hay error |
| `emit` | Escribe `data.json` (claves ordenadas, filas ordenadas por clave primaria), `data.csv` y `manifest.json` en `public/data/<slug>/` | Archivos publicables |
| `verify` | `pnpm data:check` vuelve a ejecutar `transform → emit` en un directorio temporal y compara hashes con lo versionado | OK o diferencia |

## 3. Fuentes y modo de obtención

| Fuente | Uso | Modo | Riesgo |
|---|---|---|---|
| MEF — Consulta Amigable | Ejecución presupuestal municipal (PIM, devengado) | `manual-export`: el autor exporta y deja el archivo en `inbox/`. No se automatiza la extracción de esa interfaz web | Cambios de formato: el validador de columnas falla con un mensaje claro |
| MEF — datos abiertos, si existe un recurso oficial equivalente | Misma información en descarga directa | `http-download` | Verificar disponibilidad y licencia en la feature 005 antes de adoptarlo |
| INEI — catálogo de UBIGEO | Normalizar códigos y nombres | `http-download` o `manual-export` | Cambios de demarcación entre años |
| `geojson-peru` | Geometrías | Copia fijada por commit | Licencia de la fuente original por confirmar (DATA-09) |
| Defensoría del Pueblo — reportes de conflictos sociales | Dashboard posterior | `manual-export` (PDF → tablas) | Extracción de PDF: requiere verificación manual de muestra |

## 4. Almacenamiento de instantáneas

| Tamaño comprimido | Dónde |
|---|---|
| ≤ 10 MB | `pipelines/<slug>/raw/` versionado (Parquet con zstd o CSV comprimido) |
| > 10 MB | Asset de un release de GitHub `data-<slug>-<corte>`; en el repo solo queda la entrada en `raw/manifest.toml` con URL y SHA-256 |

`inbox/` y `.cache/` están en `.gitignore`.

## 5. Estructura de un pipeline

```
pipelines/
├── pyproject.toml            # proyecto uv único; dependencias comunes
├── uv.lock
├── registry.toml             # slug → módulo, salida, frecuencia
├── schemas/                  # GENERADO desde src/contracts (z.toJSONSchema)
├── common/
│   ├── snapshot.py           # hash, nombre, manifest.toml
│   ├── emit.py               # escritura determinista
│   ├── validate.py           # jsonschema + utilidades de reconciliación
│   └── ubigeo.py
└── municipal_budget/
    ├── pipeline.py           # acquire/transform/emit con firmas fijas
    ├── rules.py              # reglas de consistencia
    ├── raw/manifest.toml
    └── tests/
        ├── test_rules.py
        └── fixtures/         # muestras pequeñas y sintéticas
```

## 6. Reglas de consistencia del primer dataset

1. `executionPct` igual a `devengado / pim × 100` con tolerancia 0,05.
2. `nationalRank` entre 1 y `nationalTotal`; sin rangos repetidos dentro de un año.
3. `nationalTotal` igual al número de municipalidades del año en la fuente.
4. Suma de PIM por departamento igual al total que publica la fuente (reconciliación), con tolerancia de redondeo declarada.
5. Todo `ubigeo` existe en el catálogo del año.
6. Convención de ranking y tercil documentada en el manifiesto y en la metodología (`BACKGROUND_SCHEMA.md` §4.1).

## 7. Actualización

1. El autor deja la nueva exportación en `inbox/` (o se ejecuta la descarga).
2. `pnpm data:build municipal_budget` crea la instantánea, transforma, valida y emite.
3. El script imprime un resumen: filas agregadas, quitadas y cambiadas; variación de totales.
4. PR `data/municipal_budget/<corte>` con el resumen. CI ejecuta `pnpm data:check` y `pnpm validate`.
5. Merge y despliegue.

Recordatorio opcional: una tarea programada de GitHub Actions abre un issue cuando se cumple la frecuencia declarada en `registry.toml`. No descarga ni publica nada.

## 8. Agregar un dashboard

1. Esquema de fila en `src/contracts/datasets/<nombre>.ts` y `pnpm contracts:export`.
2. Pipeline en `pipelines/<slug>/` y entrada en `registry.toml`.
3. `content/dashboards/<slug>/index.mdx` y `spec.json`.
4. Si hace falta una vista no declarativa, componente en `src/features/dashboards/custom/` y su registro.

No se toca `common/` ni el renderizador.

## 9. CI

| Disparador | Trabajo |
|---|---|
| Cambios en `pipelines/**`, `public/data/**` o `src/contracts/**` | `uv sync --locked`, pytest, `pnpm contracts:export` sin diferencias, `pnpm data:check`, `pnpm validate` |
| Programado según `registry.toml` | Abrir un issue recordatorio |
