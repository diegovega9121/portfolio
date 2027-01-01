# ARCHITECTURE

## 1. Vista general

Sitio estático generado en build y servido por el CDN de Vercel. Contenido, datos y código viven en un solo repositorio. Sin servidor de aplicación ni base de datos hasta V2.

```mermaid
flowchart LR
  subgraph Repo
    C[content/ MDX + spec.json] --> CC[src/content\nContent Collections]
    K[src/contracts\nZod] --> CC
    K -->|z.toJSONSchema| JS[pipelines/schemas]
    R[pipelines/&lt;slug&gt;/raw\ninstantáneas + sha256] --> P[pipelines Python]
    JS --> P
    P --> D[public/data/&lt;slug&gt;\ndata.json · data.csv · manifest.json]
    D --> V[src/viz\nPlot + d3-geo en build]
    CC --> APP[src/app\nNext.js 16]
    V --> APP
    I[interactives/&lt;slug&gt;] -. import dinámico .-> APP
  end
  APP -->|next build| S[HTML + SVG + RSC + JS por ruta]
  S --> CDN[Vercel CDN] --> U[Navegador]
  U -. primer filtro .-> PL[chunk de Plot]
  U -. "Jugar" / "Abrir" .-> IX[chunk del interactivo]
```

## 2. Decisiones (ADR)

| ADR | Decisión | Alternativas descartadas |
|---|---|---|
| [0001](adr/0001-nextjs.md) | Next.js 16 | SPA con Vite (sin SSG ni metadatos por ruta); Astro (muy adecuado, pero el autor ya trabaja con Next.js y Next permite crecer a funciones de servidor sin migrar) |
| [0002](adr/0002-single-app.md) | Una sola app con módulos internos; workspaces solo por disparador | Monorepo con Turborepo desde el inicio: siete paquetes para un autor, sin beneficio porque la separación de código ya la da el import dinámico |
| [0003](adr/0003-content-collections.md) | MDX con Content Collections, aislado tras `src/content/` | Velite (su integración con Next es un fragmento de código, no un paquete); CMS |
| [0004](adr/0004-deterministic-datasets.md) | Datasets deterministas y versionados con instantáneas crudas con hash | Extraer en cada build; base de datos |
| [0005](adr/0005-build-time-viz.md) | Gráficos y mapas a SVG en build; Plot en el cliente solo al filtrar | MapLibre (269 KB gzip); Plot en cliente desde el inicio (129 KB gzip en cada dashboard) |
| [0006](adr/0006-csp.md) | CSP estática con `'unsafe-inline'` en `script-src` + SRI | Nonces (obligan a renderizado dinámico); `script-src 'self'` con SRI (probado: impide la hidratación) |
| [0007](adr/0007-interactive-contract.md) | Contrato único `InteractiveModule` | Un contrato por tipo; iframes para todo |

## 3. Módulos y límites

Una app, carpetas con reglas de dependencia verificadas por dependency-cruiser (NFR-MAINT-01).

| Módulo | Responsabilidad | Puede importar |
|---|---|---|
| `src/app` | Rutas, layouts, metadatos | todos |
| `src/features/*` | Composición por dominio: `projects`, `articles`, `dashboards`, `interactives`, `home`, `search` | `ui`, `viz`, `content`, `contracts`, `lib` |
| `src/content` | Único consumidor de Content Collections; expone `getProjects()`, `getArticle(slug)`, etc. | `contracts`, `lib` |
| `src/contracts` | Esquemas Zod y tipos | `zod` |
| `src/viz` | Render de gráficos y mapas a SVG (servidor) e islas de interacción | `ui`, `contracts`, `lib` |
| `src/ui` | Tokens, primitivas, componentes de presentación | `lib` |
| `src/lib` | Formato, SEO, utilidades puras | — |
| `interactives/<slug>` | Un interactivo | `src/contracts` (tipos), su motor. Nunca `src/app`, `src/features` ni otro interactivo |
| `pipelines/` | Datos (Python) | Su propio entorno uv |

**Disparadores para convertir en workspace** (ADR-0002): un interactivo necesita su propio build (WASM, pipeline de assets) o un módulo se reutiliza en otro sitio (por ejemplo, `ui`).

## 4. Renderizado y JavaScript en el cliente

- Todo es Server Component salvo estas islas: `ThemeToggle`, `MobileNav`, `ProjectFilters`, `DashboardControls`, `ChartIsland`, `TableSort`, `CommandMenu` (V1.1), `InteractiveHost` (V1), `CopyButton`, `MarginNote` (solo móvil).
- React Compiler activo: no se escriben `useMemo` ni `useCallback` manuales salvo medición.
- El tema se aplica antes de pintar mediante un script inline mínimo en `<head>` (cubierto por ADR-0006) para evitar parpadeo.

## 5. Contenido

1. El autor escribe en `content/`.
2. Content Collections valida con los esquemas de `src/contracts` en `dev` y `build`. Content Collections solo avisa y descarta la pieza inválida, así que `scripts/validate.ts` corre antes de `next build` y detiene el build indicando archivo y causa.
3. Transformaciones en build: tiempo de lectura, índice, Shiki y anclas en encabezados. El orden de secciones, los encabezados, el `alt` y las referencias cruzadas se verifican en `src/content/rules.ts`. Una pieza publicada no puede enlazar a un borrador.
4. `draft: true` se renderiza en desarrollo y previews, y se excluye de producción, sitemap, RSS y búsqueda.

## 6. Extensión por registro

### 6.1 Dashboards

`src/features/dashboards/Renderer.tsx` recibe `Dashboard`, `DashboardSpec` y los datasets, y produce:

- En build: lecturas, cada vista como SVG (Plot con `document` de linkedom; mapas con d3-geo) y la tabla equivalente.
- En el cliente: `DashboardControls` lee y escribe los parámetros de la URL; al primer cambio, `ChartIsland` importa Plot y vuelve a dibujar las vistas afectadas con los mismos datos y tokens.

Una vista que el lenguaje declarativo no cubre se implementa como `custom` registrada en `src/features/dashboards/custom/index.ts`. El renderizador no se modifica.

Medición de viabilidad (prueba técnica del 24/12/2026, `specs/001-fundaciones/research.md`): Plot generó en servidor un gráfico de 1 891 puntos en 34 ms.

### 6.2 Mapas

TopoJSON simplificado por nivel en `public/geo/` (generado desde `geojson-peru`). d3-geo proyecta en build con proyección cónica conforme centrada en el área visible. Unión siempre por `ubigeo`. Interacción (tooltip por teclado y puntero) con una isla ligera que lee atributos `data-*` del SVG; no necesita d3 en el cliente.

### 6.3 Interactivos

- `src/features/interactives/registry.ts` mapea `slug → { meta, load: () => import("@/interactives/<slug>") }`.
- `InteractiveHost` crea el contenedor con su relación de aspecto, construye `InteractiveContext`, llama a `mount` y ejecuta la limpieza al desmontar.
- Los índices y las páginas solo importan `meta.ts`. El módulo se descarga al pulsar "Jugar" o "Abrir".
- En artículos: `<Interactive slug="..." />` solo si `meta.embeddable`.

## 7. Búsqueda (V1.1)

`/search-index.json` generado en build. `CommandMenu` lo descarga al abrirse y busca con MiniSearch. Si el índice supera 100 KB gzip, se revisa con ADR.

## 8. Datos

Proceso completo en `DATA_PIPELINE.md`. Punto de integración: el build web solo lee `public/data/` y `public/geo/` ya versionados; nunca contacta fuentes externas.

## 9. Despliegue

Detalle en `DEPLOYMENT_OPERATIONS.md`. Integración Git de Vercel: preview por PR (protegida) y producción desde `main`.
