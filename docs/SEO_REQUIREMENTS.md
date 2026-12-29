# SEO_REQUIREMENTS

## 1. Objetivos

1. El sitio es la URL canónica de cada artículo, aunque se difunda por LinkedIn.
2. Posicionar en búsquedas de nicho con poca competencia: ciencia de datos aplicada al territorio, análisis presupuestal municipal, inteligencia territorial con datos, sur del Perú, ingeniería con agentes de IA en español.
3. Vista previa correcta en LinkedIn, WhatsApp, X y Slack.

## 2. Requisitos

| ID | Requisito |
|---|---|
| **SEO-01** | Metadatos con la Metadata API (`generateMetadata`), centralizados en `src/lib/seo.ts`: título `%s — Diego Vega` (≤ 60 caracteres antes del sufijo); descripción de 70–160 caracteres desde el frontmatter; `openGraph` (`type`, `url`, `title`, `description`, imagen 1200×630, `locale: es_PE`, `siteName`); `twitter: summary_large_image`; en artículos, autor y fechas |
| **SEO-02** | URL canónica absoluta en cada página. Los índices con filtros apuntan a su versión sin parámetros |
| **SEO-03** | Imagen OG generada en build por pieza con `next/og`, con la plantilla visual del sitio (fondo de la paleta, curvas de nivel, tipo de pieza, título, fecha y "Diego Vega"). Si existe `cover`, se usa la portada |
| **SEO-04** | JSON-LD: `WebSite` y `Person` (con `sameAs` a GitHub y LinkedIn) en todas las páginas; `Article` en artículos; `SoftwareSourceCode` en casos de sistemas con repo público y `CreativeWork` en el resto; `Dataset` en dashboards (`temporalCoverage`, `spatialCoverage`, `license`, `distribution` con CSV y JSON, `isBasedOn` con las fuentes); `VideoGame` o `SoftwareApplication` en interactivos; `BreadcrumbList` en páginas de detalle |
| **SEO-05** | `sitemap.ts` con todas las rutas publicadas y `lastModified` igual a `updatedAt` o `publishedAt`; sin borradores ni `/dev/design` |
| **SEO-06** | `robots.ts`: producción indexable; previews con `noindex` (cabecera `X-Robots-Tag` y metadatos); política de rastreadores de IA según D-07; `llms.txt` con resumen y enlaces principales |
| **SEO-07** | URL en español, estables y sin barra final. Un slug publicado no cambia; si es imprescindible, redirección 308 en `next.config.ts` registrada en `docs/redirects.md` |
| **SEO-08** | Un `h1` por página; jerarquía sin saltos; `alt` obligatorio en imágenes de contenido (verificado en `pnpm validate`) |
| **SEO-09** | Gráficos con SVG y tabla en el HTML inicial: el contenido de los dashboards es indexable |
| **SEO-10** | RSS con los últimos 20 artículos y su contenido completo |
| **SEO-11** | Enlazado interno: cada artículo enlaza al menos a otra pieza del sitio; cada caso enlaza a su artículo o dashboard si existe |
| **SEO-12** | Google Search Console y Bing Webmaster Tools verificados por DNS cuando exista dominio (D-02) |

## 3. Multilenguaje (V2)

Rutas `/en/...` para traducciones completas, con `alternates.languages` (`es-PE`, `en`, `x-default` → español). Nunca páginas mezcladas.

## 4. Relación con otros documentos

- Distribución en LinkedIn y cadencia: `CONTENT_STRATEGY.md` §6.
- Rendimiento (también factor SEO): `TECHNICAL_REQUIREMENTS.md` §4.
