# TECHNICAL_REQUIREMENTS

## 1. Versiones base

Verificadas con un build de prueba el 24 de diciembre de 2026. Se fijan versiones exactas en `package.json` y en el lockfile.

| Componente | Versión | Nota |
|---|---|---|
| Node.js | 24 LTS | `.nvmrc`, `engines` |
| pnpm | 10.x | `packageManager`; los scripts de instalación de dependencias están bloqueados por defecto |
| Next.js | 16.5.x | App Router, Turbopack, `reactCompiler: true` |
| React / React DOM | 19.3.x | |
| TypeScript | 5.x | `strict` |
| Tailwind CSS | 4.3.x | `@tailwindcss/postcss`, tokens con `@theme` |
| Content Collections | core 0.15.x, next 0.2.x | Su adaptador declara compatibilidad con Next 16 |
| Zod | 4.6.x | `z.toJSONSchema()` nativo |
| Python | 3.12+ | Solo `pipelines/` |
| uv | 0.11.x o superior | |

## 2. Dependencias aprobadas

Agregar una dependencia fuera de esta tabla es nivel C (`AGENTS.md` §4).

| Uso | Librería | Dónde se ejecuta |
|---|---|---|
| Primitivas accesibles | Radix (vía componentes shadcn/ui copiados al repo) | Cliente, solo en islas |
| Animación | Motion | Cliente, solo en islas |
| Iconos | lucide-react | Servidor |
| Fuentes | `next/font` (Geist, Geist Mono, Newsreader) | Build |
| Contenido (ADR-0003) | `@content-collections/core`, `/next` y `/mdx` | Build |
| Código | Shiki vía rehype-pretty-code | Build |
| Gráficos | Observable Plot + linkedom | Build (SVG); cliente bajo demanda al filtrar |
| Mapas | d3-geo + topojson-client | Build (SVG) |
| Tablas | Renderizado propio en servidor; ordenamiento con isla mínima | Servidor + isla |
| Búsqueda | MiniSearch + cmdk | Cliente, al abrir la paleta |
| Interactivos | Canvas 2D nativo; Phaser o react-three-fiber solo por ADR | Cliente, bajo demanda |
| Calidad | Biome, Vitest, Testing Library, Playwright, @axe-core/playwright, Lighthouse CI, dependency-cruiser, gitleaks | Desarrollo y CI |
| Compilación | `babel-plugin-react-compiler` (lo exige `reactCompiler`), `@tailwindcss/postcss`, `@types/*` | Build |
| Analítica sin cookies | `@vercel/analytics`, `@vercel/speed-insights` (aprobadas el 29/12/2026) | Cliente, solo en despliegues de Vercel |
| Datos | Polars, jsonschema, httpx | Pipelines |

MapLibre GL no está aprobado: pesa 269 KB gzip y el sitio no necesita mapas con desplazamiento ni zoom continuo. Su incorporación requiere ADR.

## 3. Renderizado

| Ruta | Modo |
|---|---|
| Todas las páginas | Estáticas en build (`generateStaticParams`) |
| Imágenes OG, RSS, sitemap, robots, `llms.txt` | Estáticas en build |
| API y Proxy | Ninguno hasta V2 |

## 4. Presupuestos

### 4.1 JavaScript

La línea base **B** es el JS de primera carga (gzip, sin el polyfill `nomodule`) de una página sin componentes cliente, medida en la feature 001 con las versiones fijadas. Referencia medida: **133,3 KB** (1 KB = 1 024 bytes) con Next 16.5.3 y React 19.3.1. B se registra en `budgets.json` y solo cambia al actualizar Next o React, con el valor nuevo en el PR.

| ID | Ruta | Presupuesto (gzip) |
|---|---|---|
| **NFR-PERF-02** | Artículo, caso, Sobre mí, índices | B + 15 KB |
| | Inicio | B + 35 KB |
| | Dashboard, carga inicial | B + 30 KB |
| | Dashboard, código cargado al primer filtro | ≤ 150 KB adicionales |
| | Interactivo, código cargado al pulsar "Jugar" o "Abrir" | ≤ 500 KB adicionales |
| | Paleta de búsqueda, al abrir | ≤ 40 KB adicionales, índice incluido |

### 4.2 Métricas de experiencia

| ID | Métrica | Laboratorio (Lighthouse móvil) | Campo (p75) |
|---|---|---|---|
| **NFR-PERF-01** | LCP | ≤ 2,0 s | ≤ 2,5 s |
| | INP | — | ≤ 200 ms |
| | CLS | ≤ 0,05 | ≤ 0,1 |
| | TBT | ≤ 150 ms | — |
| | Puntuación de rendimiento | ≥ 95 en todas las rutas plantilla | — |

### 4.3 Recursos

| ID | Recurso | Presupuesto |
|---|---|---|
| **NFR-PERF-03** | Imagen principal de una página | ≤ 120 KB, AVIF o WebP |
| | Fuentes | 3 familias variables, subconjunto latino, ≤ 150 KB en total |
| | Imágenes optimizadas por Vercel | Ver `DEPLOYMENT_OPERATIONS.md` §5 |
| **NFR-PERF-04** | Dataset servido por vista | ≤ 300 KB sin comprimir |
| | SVG de mapa en línea | ≤ 250 KB gzip; si se excede, se usa un nivel geográfico más agregado |

## 5. Compatibilidad

| ID | Requisito |
|---|---|
| **NFR-COMP-01** | Últimas 2 versiones de Chrome, Edge, Firefox, Safari (macOS e iOS) y Samsung Internet; anchos de 320 a 2560 px |
| **NFR-COMP-02** | Sin JavaScript, todo el contenido es legible: casos, artículos, metodología, gráficos en su estado inicial (SVG) y tablas. Solo los filtros y los interactivos requieren JS |

## 6. Accesibilidad

| ID | Requisito |
|---|---|
| **NFR-A11Y-01** | WCAG 2.2 AA en ambos temas: contraste ≥ 4,5:1 en texto y ≥ 3:1 en gráficos y controles; foco visible; navegación completa por teclado |
| **NFR-A11Y-02** | `prefers-reduced-motion`: sin desplazamientos ni animaciones decorativas; solo opacidad ≤ 120 ms |
| **NFR-A11Y-03** | Gráficos con título, descripción (`aria-label` y texto), tabla equivalente y codificación que no depende solo del color |
| **NFR-A11Y-04** | Interactivos: pausa con `Esc` y `P`, entradas declaradas, sin destellos de más de 3 por segundo |

## 7. Internacionalización

| ID | Requisito |
|---|---|
| **NFR-I18N-01** | `lang="es"`; formatos con `Intl` en `es-PE` (miles con espacio fino, decimales con coma, moneda `S/`); fechas absolutas; textos de UI en `src/i18n/es.ts` |

## 8. Mantenibilidad

| ID | Requisito |
|---|---|
| **NFR-MAINT-01** | Límites entre módulos (`ARCHITECTURE.md` §3) verificados con dependency-cruiser en CI |
| **NFR-MAINT-02** | Un dashboard o interactivo nuevo se agrega sin modificar el renderizador ni el host (extensión por registro) |
| **NFR-MAINT-03** | El adaptador de Content Collections queda aislado en `src/content/`; el resto del código consume funciones propias, para poder reemplazarlo si su versión 0.x cambia |

## 9. Costos

| ID | Requisito |
|---|---|
| **NFR-COST-01** | Costo operativo anual ≤ USD 25 (dominio) mientras se cumplan las condiciones del plan Hobby; el detalle está en `DEPLOYMENT_OPERATIONS.md` §5 |
