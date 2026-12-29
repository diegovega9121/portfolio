# PRD — Sitio personal

## 1. Problema

Quien evalúa al autor (cliente, par, empleador, lector) no puede verificar cómo piensa, qué construye ni con qué rigor valida.

## 2. Objetivos

Las metas se fijan sobre lo que el autor controla (publicar con calidad). Las métricas de audiencia se observan y se usan para decidir, pero no son metas en el primer año porque no hay línea base.

| ID | Objetivo | Métrica | Meta |
|---|---|---|---|
| **G-01** | Hacer verificable el trabajo | Casos publicados con evidencia enlazada (repo, demo o dashboard) | MVP: 2 · V1.1: 4 |
| **G-02** | Tener un canal propio | Artículos publicados con el sitio como URL canónica | MVP: 2 · luego la cadencia de `CONTENT_STRATEGY.md` §4 |
| **G-03** | Demostrar análisis con datos públicos | Dashboards con fuente, fecha de corte y dataset descargable | V1.1: 1 · V1.1 + 6 meses: 3 |
| **G-04** | Mostrar calidad técnica | Todas las pruebas bloqueantes de `VALIDATION_PLAN.md` en verde en producción | Desde el MVP |

Métricas observadas (sin meta): visitas, visitantes recurrentes, referentes (en especial LinkedIn), páginas por visita, menciones o contactos recibidos.

## 3. Audiencias

1. **Pares y profesionales del sector** (análisis territorial, sector público, industria, academia): leen casos y dashboards. Necesitan método y credibilidad. El sitio es personal: no ofrece servicios mientras D-03 no cambie.
2. **Comunidad técnica**: lee artículos de ingeniería y revisa repos. Necesita código y decisiones.
3. **Lectores que llegan desde LinkedIn**: un artículo concreto en móvil. Necesitan carga rápida y un siguiente paso claro.
4. **Visitantes del laboratorio**: un interactivo. Necesitan que funcione en móvil sin instrucciones largas.

## 4. Releases

Un release se publica cuando cumple su alcance y sus pruebas. Lo que no tiene contenido no se muestra: no hay secciones "próximamente".

| Release | Alcance | Features |
|---|---|---|
| **MVP** | Inicio, Proyectos, Artículos, Sobre mí; RSS, OG automáticas, sitemap; temas claro y oscuro; seguridad y confidencialidad completas | 001, 002, 003, 004 |
| **V1** | MVP + Laboratorio (1 juego original) + interactivos embebidos en artículos | 007 |
| **V1.1** | V1 + Datos (1 dashboard) + búsqueda global | 005, 006 |
| **V2** | Inglés, comentarios, boletín (requiere backend, ADR) | `specs/BACKLOG.md` |

## 5. Requisitos funcionales

| ID | Requisito | Release |
|---|---|---|
| **FR-01** | Inicio con posicionamiento en una frase, accesos a las secciones con contenido y piezas recientes | MVP |
| **FR-02** | La navegación solo muestra secciones con al menos una pieza publicada | MVP |
| **FR-03** | Índice de proyectos filtrable por tipo y tecnología; filtros reflejados en la URL | MVP |
| **FR-04** | Caso de proyecto con estructura fija (pregunta, fuentes, método y validación, hallazgo, implicancia) e indicador de procedencia visible (datos públicos o anonimizado con autorización) | MVP |
| **FR-05** | Artículo con índice de contenidos, tiempo de lectura, código resaltado y notas | MVP |
| **FR-06** | Feed RSS de artículos | MVP |
| **FR-07** | Página Sobre mí con contacto por enlaces y correo, sin formulario | MVP |
| **FR-08** | Imagen Open Graph automática por pieza | MVP |
| **FR-09** | Enlace al código fuente cuando el repositorio es público | MVP |
| **FR-10** | Tema claro y oscuro; por defecto, el del sistema | MVP |
| **FR-11** | Dashboard declarativo: pregunta, KPIs, vistas, filtros, metodología, limitaciones, fuente y fecha de corte | V1.1 |
| **FR-12** | Descarga del dataset en CSV y JSON con su manifiesto | V1.1 |
| **FR-13** | Cada gráfico tiene una alternativa tabular accesible | V1.1 |
| **FR-14** | Búsqueda global (⌘K / Ctrl+K) sobre todo el contenido publicado | V1.1 |
| **FR-15** | Interactivos (juegos y herramientas) que cargan bajo demanda, se pausan al perder el foco y guardan progreso local | V1 |
| **FR-16** | Interactivos embebibles dentro de artículos | V1 |
| **FR-17** | Versión en inglés de artículos seleccionados | V2 |
| **FR-18** | Comentarios en artículos | V2 |
| **FR-19** | Boletín por correo con doble confirmación | V2 |

Los requisitos no funcionales están en `TECHNICAL_REQUIREMENTS.md`, `SECURITY_REQUIREMENTS.md` y `SEO_REQUIREMENTS.md`. La correspondencia con fases y pruebas está en `TRACEABILITY_MATRIX.md`.

## 6. Contenido mínimo por release

| Release | Piezas |
|---|---|
| MVP | Casos: motor VGC (sistemas) y validación del ranking presupuestal de Torata (análisis). Artículos: SDD y OCP con agentes de código; cómo validar una lectura de ranking con datos públicos |
| V1 | Un juego original y su nota "cómo lo hice" |
| V1.1 | Dashboard: ejecución presupuestal municipal en el sur del Perú. Caso de análisis actualizado con enlace al dashboard |

## 7. Fuera de alcance hasta V2

CMS, cuentas de usuario, formulario de contacto, tablas de puntajes globales, monetización, y cualquier contenido o dato no público.

## 8. Riesgos

| Riesgo | Mitigación |
|---|---|
| Se invierte en diseño antes que en contenido | La feature 002 construye con contenido real; el sistema de diseño se ajusta a él en la 003 |
| Fuga de información confidencial | Controles CONF-* y pruebas VAL-20 a VAL-24 |
| Los interactivos degradan el sitio | Carga bajo demanda y presupuesto propio (NFR-PERF-02) |
| Datos desactualizados o irreproducibles | Fecha de corte visible y verificación de hashes (DATA-03, DATA-04) |
| Abandono por alcance | Releases pequeños; extensión por registro |
