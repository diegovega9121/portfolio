# PROJECT_CONTEXT

## 1. Autor

El sitio es **personal de Diego Vega** y no representa a ningún empleador ni debe parecerlo (`DESIGN_BRIEF.md` §4).

Diego Vega trabaja en ciencia de datos e IA. Combina producción analítica con desarrollo de sistemas: automatización con agentes (skills y servidores MCP), pipelines de datos y productos web. Su especialidad de dominio es el análisis territorial.

## 2. Problema

- Buena parte de su trabajo no es verificable públicamente.
- Publica en LinkedIn desde diciembre de 2026 sin un lugar propio donde queden los artículos y los datos.

## 3. Posicionamiento

> Ciencia de datos e IA para entender el territorio, con sistemas que construyo yo mismo.

Decidido el 29/12/2026: ciencia de datos e IA va primero; lo territorial es la especialidad que distingue. La redacción final se afina en la feature 003. Los juegos muestran la misma capacidad de construcción en clave lúdica.

El diferencial es la combinación de método analítico (pregunta de decisión, triangulación, validación) con capacidad de ingeniería. El sitio debe demostrarlo con piezas que funcionan, no describirlo.

## 4. Inventario de activos

| Activo | Ubicación | Uso | Restricción |
|---|---|---|---|
| Motor VGC (servidor MCP de cálculo de daño, velocidad y turnos; scrapers; base de datos por regulación) | Git local | Caso de ingeniería (MVP) | Nintendo: sin sprites ni demo jugable; datos de terceros scrapeados no se redistribuyen |
| Boletín presupuestal de Torata y detección del error de lectura del ranking | Trabajo previo con datos públicos | Caso de análisis (MVP) y base del primer dashboard (V1.1) | Solo datos públicos del MEF |
| Refactor SDD/OCP de un proyecto Claude Code | Git local | Artículo técnico (MVP) | Ninguna |
| `geojson-peru` | GitHub público | Geometrías de mapas | Verificar licencia de la fuente original (DATA-09) |
| Repos MLOps/MLflow | GitHub público | Archivo, no destacados | Bajo valor diferencial |

## 5. Restricciones

| Restricción | Efecto |
|---|---|
| Sin presupuesto para servicios adicionales | Sin base de datos hasta V2 |
| Vercel Hobby: uso personal o no comercial | El sitio no ofrece servicios pagados mientras esté en Hobby (D-03) |
| Desarrollo en git local con push posterior | CI idéntico en local y en GitHub Actions |
| Proyecto personal con tiempo limitado | Publicar con poco y extender por registro |

## 6. Decisiones tomadas

| # | Decisión | Registro |
|---|---|---|
| D1 | Next.js 16 + React 19 + Tailwind 4, una sola app en la raíz | ADR-0001, ADR-0002 |
| D2 | Contenido en MDX versionado (Content Collections) | ADR-0003 |
| D3 | Datos pre-calculados, deterministas y versionados | ADR-0004 |
| D4 | Gráficos y mapas renderizados a SVG en build; JS solo al interactuar | ADR-0005 |
| D5 | CSP con `'unsafe-inline'` en `script-src` + SRI + cero scripts de terceros | ADR-0006 |
| D6 | Contrato único `InteractiveModule` para juegos y herramientas | ADR-0007 |
| D7 | Dirección visual "Hidrografía" con paleta 344 adaptada (negro, azul, violeta, canela), como propuesta de prototipo hasta D-08 | `DESIGN_BRIEF.md` |
| D8 | Contenido confidencial nunca entra al repo, ni como borrador | `SECURITY_REQUIREMENTS.md` CONF-02 |

## 7. Decisiones del autor

Cada una tiene un valor por defecto que los agentes aplican mientras no haya respuesta.

| # | Decisión | Por defecto | Bloquea |
|---|---|---|---|
| D-01 | Visibilidad del repo del sitio | **Resuelta (26/12/2026): público** | — |
| D-02 | Dominio | Ninguno; se usa `*.vercel.app` | Feature 004 (lanzamiento del MVP) |
| D-03 | ¿El sitio ofrecerá servicios profesionales pagados? | No (Vercel Hobby) | Feature 004 |
| D-06 | Versión en inglés | V2, solo artículos seleccionados | Nada |
| D-07 | Rastreadores de IA | Permitidos; `llms.txt` publicado | Feature 004 |
| D-08 | Aprobación de la dirección visual | Concepto "Hidrografía" con paleta 344 adaptada, elegida de forma provisional (26/12/2026); propuesta de prototipo hasta validarla con contenido real y usuarios | Feature 003 (checkpoint) |
