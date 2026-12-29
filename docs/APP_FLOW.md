# APP_FLOW

## 1. Mapa del sitio

| Ruta | Página | Release |
|---|---|---|
| `/` | Inicio | MVP |
| `/proyectos` | Índice de casos (filtros `tipo`, `tec`) | MVP |
| `/proyectos/[slug]` | Caso | MVP |
| `/articulos` | Índice de artículos | MVP |
| `/articulos/[slug]` | Artículo | MVP |
| `/articulos/tema/[tag]` | Artículos por tema | MVP |
| `/sobre-mi` | Perfil, enfoque, contacto, privacidad | MVP |
| `/datos` | Índice de dashboards | V1.1 |
| `/datos/[slug]` | Dashboard | V1.1 |
| `/laboratorio` | Índice de interactivos | V1 |
| `/laboratorio/[slug]` | Interactivo | V1 |
| `/rss.xml`, `/sitemap.xml`, `/robots.txt`, `/llms.txt` | Archivos para máquinas | MVP |
| `/dev/design` | Catálogo del sistema de diseño | Solo builds con `INTERNAL_ROUTES=1` |

"Laboratorio" agrupa juegos y herramientas interactivas bajo un mismo contrato. Slugs en minúsculas, con guiones y sin tildes.

## 2. Navegación global

- **Cabecera**: nombre (enlace a inicio); Proyectos, Artículos, Datos, Laboratorio, Sobre mí. Solo aparecen las secciones con contenido publicado (FR-02). Desde V1.1, botón de búsqueda (⌘K / Ctrl+K). Alternador de tema.
- **Móvil**: hoja inferior con los mismos enlaces.
- **Pie**: GitHub, LinkedIn, correo, RSS; licencias; fecha del último despliegue.

## 3. Inicio

```
Hero           nombre · posicionamiento · 2 CTA ("Ver proyectos", "Leer artículos")
               fondo: curvas de nivel del sur del Perú (SVG estático)
Secciones      una ficha por sección con contenido:
               Proyectos → caso destacado con 1 KPI
               Artículos → último artículo
               Datos     → mapa o gráfico del dashboard destacado (SVG de build)   [V1.1]
               Laboratorio → póster del interactivo destacado (imagen; animación solo si el usuario la activa) [V1]
Recientes      últimas 6 piezas de cualquier tipo, con su tipo y fecha
Contacto       una línea y enlaces
```

El inicio no carga librerías de gráficos ni interactivos.

## 4. Flujos

| ID | Flujo | Camino | Salida esperada |
|---|---|---|---|
| **UX-01** | Lector desde LinkedIn | `/articulos/[slug]` → lectura → "Relacionados" (mismo tema) y pieza vinculada | Segundo artículo o caso |
| **UX-02** | Evaluación de capacidad analítica | Inicio → `/proyectos?tipo=analisis` → caso → `/datos/[slug]` → filtros → metodología → descarga | `/sobre-mi` |
| **UX-03** | Revisión técnica | `/proyectos?tipo=sistemas` → caso con arquitectura → repositorio o artículo | Repositorio |
| **UX-04** | Laboratorio | `/laboratorio` → ficha → `/laboratorio/[slug]` → "Jugar" o "Abrir" → descarga del módulo → sesión → resultado local | Otro interactivo o nota relacionada |
| **UX-05** | Búsqueda | ⌘K desde cualquier página → resultados por tipo → navegación | Pieza buscada |

## 5. Estados

| Estado | Comportamiento |
|---|---|
| Dashboard sin JS o antes de interactuar | SVG inicial y tabla renderizados en build; filtros visibles pero inactivos, con aviso "requiere JavaScript" si no hay JS |
| Primer filtro | Se carga el código de gráficos; el SVG actual permanece hasta que el nuevo está listo (sin parpadeo ni CLS) |
| Error al cargar el código de un gráfico | Se mantiene el SVG inicial y la tabla; mensaje breve |
| Filtro sin resultados | Mensaje y botón "Limpiar filtros" |
| Interactivo en dispositivo sin la entrada requerida | Aviso antes de descargar el módulo |
| Interactivo sin WebGL (si lo usa) | Póster y mensaje |
| 404 | Página propia con enlaces a las secciones y, desde V1.1, la búsqueda |

## 6. Parámetros de URL

| Ruta | Parámetro | Valores |
|---|---|---|
| `/proyectos` | `tipo` | `analisis`, `sistemas`, `producto`, `laboratorio` |
| `/proyectos` | `tec` | slugs de `content/taxonomies/tech.yaml`, separados por comas |
| `/datos/[slug]` | los declarados en `spec.json` del dashboard | Validados con Zod en el cliente; los inválidos se ignoran |

La página se genera sin parámetros. El cliente lee la URL, aplica los filtros sobre datos estáticos y actualiza la URL con `history.replaceState`.

## 7. Transiciones

View Transitions nativas del navegador entre índice y detalle cuando estén disponibles; sin ellas, navegación instantánea. Duración ≤ 250 ms; desactivadas con reduced-motion.
