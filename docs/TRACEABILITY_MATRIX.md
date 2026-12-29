# TRACEABILITY_MATRIX

Cada requisito con su documento dueño, release, feature que lo implementa (`specs/NNN-*/`) y pruebas que lo verifican. Se mantiene en el mismo PR que cambia un requisito (nivel B, `AGENTS.md` §4). `scripts/check-traceability.py` verifica que todo ID definido aparezca aquí, que la feature indicada lo declare en su `spec.md` y que sus pruebas aparezcan en el `tasks.md` de esa feature.

## Objetivos y funcionales

| ID | Requisito | Dueño | Release | Spec | Validación |
|---|---|---|---|---|---|
| G-01 | Trabajo verificable | PRD | MVP | 004 | VAL-52 |
| G-02 | Canal propio | PRD | MVP | 004 | VAL-52, VAL-26 |
| G-03 | Análisis con datos públicos | PRD | V1.1 | 005 | VAL-52, VAL-48 |
| G-04 | Calidad técnica visible | PRD | MVP | 004 | VAL-08, VAL-13, VAL-18 |
| FR-01 | Inicio | PRD | MVP | 003 | VAL-07 |
| FR-02 | Navegación condicional | PRD | MVP | 003 | VAL-37 |
| FR-03 | Filtros de proyectos en URL | PRD | MVP | 003 | VAL-38 |
| FR-04 | Ficha de caso e indicador de procedencia | PRD | MVP | 002 | VAL-04, VAL-07 |
| FR-05 | Artículo | PRD | MVP | 002 | VAL-04, VAL-07 |
| FR-06 | RSS | PRD | MVP | 004 | VAL-36 |
| FR-07 | Sobre mí | PRD | MVP | 003 | VAL-07, VAL-46 |
| FR-08 | OG automática | PRD | MVP | 004 | VAL-27 |
| FR-09 | Enlace al código | PRD | MVP | 002 | VAL-07 |
| FR-10 | Tema claro y oscuro | PRD | MVP | 003 | VAL-45 |
| FR-11 | Dashboard declarativo | PRD | V1.1 | 005 | VAL-31, VAL-07 |
| FR-12 | Descarga de datasets | PRD | V1.1 | 005 | VAL-48 |
| FR-13 | Alternativa tabular | PRD | V1.1 | 005 | VAL-16, VAL-08 |
| FR-14 | Búsqueda global | PRD | V1.1 | 006 | VAL-44 |
| FR-15 | Interactivos | PRD | V1 | 007 | VAL-32, VAL-39 |
| FR-16 | Interactivos embebidos | PRD | V1 | 007 | VAL-32 |
| FR-17 | Inglés | PRD | V2 | BACKLOG | Por definir en su ADR |
| FR-18 | Comentarios | PRD | V2 | BACKLOG | Por definir en su ADR |
| FR-19 | Boletín | PRD | V2 | BACKLOG | Por definir en su ADR |
| UX-01 | Flujo lector desde LinkedIn | APP_FLOW | MVP | 002 | VAL-07 |
| UX-02 | Flujo evaluación analítica | APP_FLOW | V1.1 | 005 | VAL-07 |
| UX-03 | Flujo revisión técnica | APP_FLOW | MVP | 002 | VAL-07 |
| UX-04 | Flujo laboratorio | APP_FLOW | V1 | 007 | VAL-07 |
| UX-05 | Flujo búsqueda | APP_FLOW | V1.1 | 006 | VAL-07, VAL-44 |

## No funcionales y diseño

| ID | Requisito | Dueño | Release | Spec | Validación |
|---|---|---|---|---|---|
| NFR-PERF-01 | Métricas de experiencia | TECHNICAL_REQUIREMENTS | MVP | 003 | VAL-13 |
| NFR-PERF-02 | Presupuestos de JS | TECHNICAL_REQUIREMENTS | MVP | 001 | VAL-14 |
| NFR-PERF-03 | Imágenes y fuentes | TECHNICAL_REQUIREMENTS | MVP | 003 | VAL-15 |
| NFR-PERF-04 | Datasets y mapas | TECHNICAL_REQUIREMENTS | V1.1 | 005 | VAL-15 |
| NFR-COMP-01 | Navegadores y anchos | TECHNICAL_REQUIREMENTS | MVP | 003 | VAL-17 |
| NFR-COMP-02 | Legible sin JS | TECHNICAL_REQUIREMENTS | MVP | 003 | VAL-16 |
| NFR-A11Y-01 | WCAG 2.2 AA | TECHNICAL_REQUIREMENTS | MVP | 003 | VAL-06, VAL-08, VAL-34 |
| NFR-A11Y-02 | Reduced motion | TECHNICAL_REQUIREMENTS | MVP | 003 | VAL-09 |
| NFR-A11Y-03 | Gráficos accesibles | TECHNICAL_REQUIREMENTS | V1.1 | 005 | VAL-08, VAL-16 |
| NFR-A11Y-04 | Interactivos accesibles | TECHNICAL_REQUIREMENTS | V1 | 007 | VAL-32, VAL-34 |
| NFR-I18N-01 | Formatos es-PE | TECHNICAL_REQUIREMENTS | MVP | 002 | VAL-05 |
| NFR-MAINT-01 | Límites entre módulos | TECHNICAL_REQUIREMENTS | MVP | 001 | VAL-01, VAL-02, VAL-03 |
| NFR-MAINT-02 | Extensión por registro | TECHNICAL_REQUIREMENTS | V1.1 | 005 | VAL-33 |
| NFR-MAINT-03 | Adaptador de contenido aislado | TECHNICAL_REQUIREMENTS | MVP | 002 | VAL-03 |
| NFR-COST-01 | Costo anual | TECHNICAL_REQUIREMENTS | MVP | 004 | VAL-40 |
| DS-01 | Solo tokens | DESIGN_SYSTEM | MVP | 003 | VAL-12 |
| DS-02 | Contraste en ambos temas | DESIGN_SYSTEM | MVP | 003 | VAL-11, VAL-08 |
| DS-03 | Paleta apta para daltonismo | DESIGN_SYSTEM | MVP | 003 | VAL-11 |
| DS-04 | Catálogo `/dev/design` | DESIGN_SYSTEM | MVP | 003 | VAL-10 |
| DS-05 | Tokens en gráficos e interactivos | DESIGN_SYSTEM | V1 | 007 | VAL-32, VAL-12 |
| DS-06 | Diferenciación del empleador | DESIGN_SYSTEM | MVP | 003 | VAL-11, VAL-24 |

## Seguridad, confidencialidad y propiedad intelectual

| ID | Requisito | Dueño | Release | Spec | Validación |
|---|---|---|---|---|---|
| CONF-01 | Contenido prohibido | SECURITY_REQUIREMENTS | MVP | 002 | VAL-20, VAL-24 |
| CONF-02 | Solo material publicable en el repo | SECURITY_REQUIREMENTS | MVP | 002 | VAL-23, VAL-24 |
| CONF-03 | Agentes no copian de otros repos | SECURITY_REQUIREMENTS | MVP | 001 | VAL-24 |
| CONF-04 | Anonimización sin reidentificación | SECURITY_REQUIREMENTS | MVP | 002 | VAL-24 |
| CONF-05 | Imágenes sin metadatos | SECURITY_REQUIREMENTS | MVP | 002 | VAL-21 |
| CONF-06 | Lista de bloqueo externa | SECURITY_REQUIREMENTS | MVP | 002 | VAL-20 |
| CONF-07 | Historial de git limpio | SECURITY_REQUIREMENTS | MVP | 002 | VAL-20 |
| CONF-08 | Artefactos de producción limpios | SECURITY_REQUIREMENTS | MVP | 001 | VAL-22 |
| IP-01 | Assets propios o con licencia | SECURITY_REQUIREMENTS | V1 | 007 | VAL-43 |
| IP-02 | Presentación del motor VGC | SECURITY_REQUIREMENTS | MVP | 002 | VAL-24 |
| IP-03 | Licencias de datos y fuentes | SECURITY_REQUIREMENTS | MVP | 003 | VAL-42 |
| SEC-01 | Cabeceras | SECURITY_REQUIREMENTS | MVP | 001 | VAL-18 |
| SEC-02 | CSP | SECURITY_REQUIREMENTS | MVP | 001 | VAL-18 |
| SEC-03 | Sin `unsafe-eval` | SECURITY_REQUIREMENTS | MVP | 001 | VAL-18 |
| SEC-04 | Lockfile e instalación segura | SECURITY_REQUIREMENTS | MVP | 001 | VAL-19 |
| SEC-05 | Actualizaciones y auditoría | SECURITY_REQUIREMENTS | MVP | 001 | VAL-19, VAL-51 |
| SEC-06 | Sin scripts de terceros | SECURITY_REQUIREMENTS | MVP | 003 | VAL-46 |
| SEC-07 | JSON-LD seguro | SECURITY_REQUIREMENTS | MVP | 004 | VAL-50 |
| SEC-08 | Validación de URL y almacenamiento | SECURITY_REQUIREMENTS | MVP | 003 | VAL-38, VAL-45 |
| SEC-09 | Sin secretos | SECURITY_REQUIREMENTS | MVP | 001 | VAL-19 |
| SEC-10 | Enlaces externos | SECURITY_REQUIREMENTS | MVP | 004 | VAL-47 |
| PRIV-01 | Analítica sin cookies | SECURITY_REQUIREMENTS | MVP | 003 | VAL-46 |
| PRIV-02 | Correo ofuscado | SECURITY_REQUIREMENTS | MVP | 003 | VAL-46 |
| PRIV-03 | Nota de privacidad | SECURITY_REQUIREMENTS | MVP | 003 | VAL-46 |

## SEO, contenido, datos y operación

| ID | Requisito | Dueño | Release | Spec | Validación |
|---|---|---|---|---|---|
| SEO-01 | Metadatos | SEO_REQUIREMENTS | MVP | 004 | VAL-26 |
| SEO-02 | Canonical | SEO_REQUIREMENTS | MVP | 004 | VAL-26 |
| SEO-03 | Imagen OG | SEO_REQUIREMENTS | MVP | 004 | VAL-27 |
| SEO-04 | JSON-LD | SEO_REQUIREMENTS | MVP | 004 | VAL-26 |
| SEO-05 | Sitemap | SEO_REQUIREMENTS | MVP | 004 | VAL-26, VAL-22 |
| SEO-06 | Robots, previews y `llms.txt` | SEO_REQUIREMENTS | MVP | 004 | VAL-26 |
| SEO-07 | URL estables | SEO_REQUIREMENTS | MVP | 004 | VAL-26 |
| SEO-08 | Estructura de encabezados y `alt` | SEO_REQUIREMENTS | MVP | 002 | VAL-04 |
| SEO-09 | Dashboards indexables | SEO_REQUIREMENTS | V1.1 | 005 | VAL-16 |
| SEO-10 | RSS completo | SEO_REQUIREMENTS | MVP | 004 | VAL-36 |
| SEO-11 | Enlazado interno | SEO_REQUIREMENTS | MVP | 002 | VAL-04 |
| SEO-12 | Consolas de buscadores | SEO_REQUIREMENTS | MVP | 004 | VAL-51 |
| CNT-01 | Fuentes y tipo de afirmación | CONTENT_STRATEGY | MVP | 002 | VAL-35 |
| CNT-02 | Ficha con validación | CONTENT_STRATEGY | MVP | 002 | VAL-04, VAL-35 |
| CNT-03 | Clasificación y checklist | CONTENT_STRATEGY | MVP | 002 | VAL-35 |
| CNT-04 | Registro de correcciones | CONTENT_STRATEGY | MVP | 004 | VAL-35 |
| CNT-05 | Pieza enlazada | CONTENT_STRATEGY | MVP | 002 | VAL-04 |
| CNT-06 | Revisión red team | CONTENT_STRATEGY | MVP | 002 | VAL-35 |
| DATA-01 | Solo datos públicos | DATA_PIPELINE | V1.1 | 005 | VAL-42 |
| DATA-02 | Instantáneas con hash | DATA_PIPELINE | V1.1 | 005 | VAL-29 |
| DATA-03 | Linaje | DATA_PIPELINE | V1.1 | 005 | VAL-29 |
| DATA-04 | Determinismo | DATA_PIPELINE | V1.1 | 005 | VAL-29 |
| DATA-05 | Validación en tres capas | DATA_PIPELINE | V1.1 | 005 | VAL-28, VAL-30 |
| DATA-06 | Sin publicación automática | DATA_PIPELINE | V1.1 | 005 | VAL-51 |
| DATA-07 | Fecha de corte visible | DATA_PIPELINE | V1.1 | 005 | VAL-48 |
| DATA-08 | Sin datos personales | DATA_PIPELINE | V1.1 | 005 | VAL-42 |
| DATA-09 | Geometrías con licencia y unión por UBIGEO | DATA_PIPELINE | V1.1 | 005 | VAL-42 |
| DATA-10 | Pipelines por registro | DATA_PIPELINE | V1.1 | 005 | VAL-33 |
| OPS-01 | Despliegue y rama protegida | DEPLOYMENT_OPERATIONS | MVP | 001 | VAL-51 |
| OPS-02 | Condiciones del plan | DEPLOYMENT_OPERATIONS | MVP | 004 | VAL-40 |
| OPS-03 | Previews protegidas | DEPLOYMENT_OPERATIONS | MVP | 001 | VAL-25 |
| OPS-04 | Pruebas contra build local | DEPLOYMENT_OPERATIONS | MVP | 001 | VAL-13 |
| OPS-05 | Variables de entorno mínimas | DEPLOYMENT_OPERATIONS | MVP | 001 | VAL-19, VAL-51 |
| OPS-06 | Reversión rápida | DEPLOYMENT_OPERATIONS | MVP | 004 | VAL-41 |
| OPS-07 | Revisiones periódicas | DEPLOYMENT_OPERATIONS | MVP | 004 | VAL-40, VAL-51 |
| OPS-08 | DNSSEC y HSTS | DEPLOYMENT_OPERATIONS | MVP | 004 | VAL-51 |
