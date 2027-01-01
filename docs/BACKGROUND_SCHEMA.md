# BACKGROUND_SCHEMA — Contratos de datos

Esquema de datos y "backend" del sitio. En MVP, V1 y V1.1 no hay base de datos: los datos viven en el repositorio y se validan en build. El §9 describe el backend opcional de V2.

**Fuente única**: `src/contracts/` (Zod 4). Los tipos TypeScript se derivan con `z.infer`. Para Python se exporta JSON Schema con `z.toJSONSchema()` (`pnpm contracts:export` → `pipelines/schemas/*.schema.json`) y los pipelines validan con la librería `jsonschema`. No existen modelos paralelos escritos a mano en Python.

**Versionado**: cada contrato tiene `CONTRACT_VERSION`. Un campo nuevo opcional es nivel B. Quitar, renombrar o volver obligatorio un campo es nivel C y requiere migrar todo el contenido en el mismo PR.

## 1. Tipos comunes

```ts
export const Slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
export const IsoDate = z.iso.date();
export const Url = z.url({ protocol: /^https$/ });

export const Source = z.object({
  name: z.string(),                      // "MEF – Consulta Amigable"
  url: Url,
  accessedAt: IsoDate,
  license: z.string(),                   // "Datos abiertos – Estado peruano", "CC BY 4.0"
});

export const Classification = z.enum([
  "public",      // propio o de fuentes públicas
  "anonymized",  // derivado de trabajo confidencial, con autorización escrita concedida
]);
```

No existe un valor `private` ni un estado de autorización `pending`: el contenido confidencial o sin autorización no entra al repositorio (CONF-02). Así, ningún estado intermedio queda expuesto en un repositorio público.

## 2. Caso de proyecto — `content/projects/<slug>.mdx`

```ts
export const Project = z.object({
  title: z.string().max(80),
  slug: Slug,
  summary: z.string().min(70).max(160),
  type: z.enum(["analisis", "sistemas", "producto", "laboratorio"]),
  status: z.enum(["activo", "terminado", "archivado"]),
  period: z.object({ start: IsoDate, end: IsoDate.optional() }),
  role: z.string(),
  stack: z.array(Slug).min(1),           // slugs de content/taxonomies/tech.yaml
  readings: z.array(z.object({           // KPIs mostrados como "lecturas"
    label: z.string(),
    value: z.string(),
    unit: z.string().optional(),
    sourceRef: z.number().int().nonnegative().optional(), // índice en sources
  })).max(4),
  classification: Classification,
  authorization: z.object({              // obligatorio si classification = anonymized
    grantedBy: z.string(),               // rol, no nombre de persona: "Gerencia del empleador"
    grantedAt: IsoDate,
    reference: z.string(),               // identificador del correo o documento, guardado fuera del repo
  }).optional(),
  sources: z.array(Source).default([]),
  links: z.object({
    repo: Url.optional(),
    demo: Url.optional(),
    dashboard: Slug.optional(),
    article: Slug.optional(),
  }).default({}),
  cover: z.string(),
  coverAlt: z.string().min(10),
  featured: z.boolean().default(false),
  publishedAt: IsoDate,
  updatedAt: IsoDate.optional(),
  draft: z.boolean().default(false),
}).refine(
  p => p.classification === "public" || p.authorization !== undefined,
  { message: "Un caso anonimizado requiere authorization", path: ["authorization"] },
);
```

**Cuerpo obligatorio**, verificado en build por encabezados H2 y en este orden: `Pregunta`, `Fuentes`, `Método y validación`, `Hallazgo`, `Implicancia`. Los casos de tipo `sistemas` pueden agregar `Arquitectura` después de `Método y validación`. Ninguna sección puede estar vacía, y `Método y validación` incluye un H3 `Validación` con la comprobación concreta (CNT-02).

## 3. Artículo — `content/articles/<slug>.mdx`

```ts
export const Article = z.object({
  title: z.string().max(90),
  slug: Slug,
  description: z.string().min(70).max(160),
  tags: z.array(Slug).min(1).max(4),     // slugs de content/taxonomies/tags.yaml
  pillar: z.enum(["ciencia-datos", "sistemas-ia", "laboratorio"]),
  publishedAt: IsoDate,
  updatedAt: IsoDate.optional(),
  lang: z.enum(["es", "en"]).default("es"),
  translationOf: Slug.optional(),
  linkedinUrl: Url.optional(),
  related: z.array(z.object({
    kind: z.enum(["project", "article", "dashboard", "interactive"]),
    slug: Slug,
  })).max(3).default([]),
  sources: z.array(Source).default([]),
  cover: z.string().optional(),          // si falta, OG generada
  draft: z.boolean().default(false),
});
// Derivados en build: readingMinutes, toc (H2/H3), wordCount.
```

El artículo es siempre canónico en el sitio. No existe campo `canonical` externo.

## 4. Dataset publicado — `public/data/<slug>/`

Cada dataset publicado tiene tres archivos generados por su pipeline:

| Archivo | Contenido |
|---|---|
| `data.json` | Filas validadas |
| `data.csv` | Las mismas filas, UTF-8, separador coma, para descarga |
| `manifest.json` | Metadatos y linaje (abajo) |

```ts
export const DatasetManifest = z.object({
  contractVersion: z.literal(1),
  slug: Slug,
  title: z.string(),
  rowSchema: z.string(),                 // nombre del esquema de fila en src/contracts/datasets/
  cutoffDate: IsoDate,                   // fecha de corte de los datos
  sources: z.array(Source).min(1),
  inputs: z.array(z.object({             // instantáneas crudas usadas
    file: z.string(),                    // ruta relativa en pipelines/<slug>/raw/
    sha256: z.string().length(64),
    retrievedAt: IsoDate,
    method: z.enum(["manual-export", "http-download"]),
  })).min(1),
  pipeline: z.object({
    name: z.string(),
    codeSha256: z.string().length(64),   // hash del código del pipeline
    lockSha256: z.string().length(64),   // hash de uv.lock
  }),
  outputs: z.object({
    dataSha256: z.string().length(64),
    rowCount: z.number().int().nonnegative(),
  }),
  fields: z.array(z.object({
    name: z.string(),
    type: z.enum(["string", "number", "integer", "date", "boolean", "ubigeo"]),
    unit: z.string().optional(),
    description: z.string(),
  })),
});
```

No hay marca de tiempo de generación en las salidas: con las mismas entradas y el mismo código, los archivos son idénticos byte a byte (DATA-04).

### 4.1 Ejemplo de fila: ejecución presupuestal municipal

```ts
export const MunicipalBudgetRow = z.object({
  ubigeo: z.string().regex(/^\d{6}$/),
  department: z.string(),
  province: z.string(),
  district: z.string(),
  year: z.number().int().min(2010),
  pim: z.number().nonnegative(),         // Presupuesto Institucional Modificado, PEN
  devengado: z.number().nonnegative(),   // PEN
  executionPct: z.number().min(0).max(100),
  nationalRank: z.number().int().positive(),
  nationalTotal: z.number().int().positive(),
}).superRefine((r, ctx) => {
  const expected = r.pim === 0 ? 0 : (r.devengado / r.pim) * 100;
  if (Math.abs(expected - r.executionPct) > 0.05) ctx.addIssue({ code: "custom", message: "executionPct inconsistente" });
  if (r.nationalRank > r.nationalTotal) ctx.addIssue({ code: "custom", message: "rank > total" });
});
```

Convención de ranking: `nationalRank = 1` es la mayor ejecución. El tercil se calcula como `ceil(3 * rank / total)`: 1 = tercio superior. Esta convención se muestra en la metodología del dashboard para evitar lecturas invertidas.

## 5. Dashboard — `content/dashboards/<slug>/`

| Archivo | Contenido |
|---|---|
| `index.mdx` | Frontmatter `Dashboard` + narrativa: contexto, metodología, limitaciones |
| `spec.json` | Especificación declarativa de la vista (`DashboardSpec`) |

```ts
export const Dashboard = z.object({
  title: z.string(),
  slug: Slug,
  question: z.string(),
  description: z.string().min(70).max(160),
  datasets: z.array(Slug).min(1),
  refresh: z.enum(["manual", "mensual", "trimestral", "anual"]),
  geography: z.array(z.string()).default([]),
  publishedAt: IsoDate,
  updatedAt: IsoDate.optional(),
  draft: z.boolean().default(false),
});
// cutoffDate y sources se leen del manifest de cada dataset; no se repiten aquí.

const Field = z.string();                 // nombre de campo del dataset
export const DashboardSpec = z.object({
  specVersion: z.literal(1),
  filters: z.array(z.discriminatedUnion("type", [
    z.object({ type: z.literal("select"), param: Slug, field: Field, label: z.string(), default: z.string().optional() }),
    z.object({ type: z.literal("range"), param: Slug, field: Field, label: z.string(), min: z.number(), max: z.number(), step: z.number() }),
  ])).max(4),
  readings: z.array(z.object({
    label: z.string(),
    field: Field,
    agg: z.enum(["sum", "mean", "median", "count", "min", "max"]),
    format: z.enum(["integer", "decimal", "percent", "currency-pen"]),
  })).max(4),
  views: z.array(z.discriminatedUnion("type", [
    z.object({ type: z.literal("bar"), x: Field, y: Field, sort: z.enum(["asc", "desc", "none"]).default("desc"), limit: z.number().int().max(30).optional(), title: z.string() }),
    z.object({ type: z.literal("line"), x: Field, y: Field, series: Field.optional(), title: z.string() }),
    z.object({ type: z.literal("dot"), x: Field, y: Field, label: Field.optional(), title: z.string() }),
    z.object({ type: z.literal("choropleth"), geo: z.enum(["departamento", "provincia", "distrito"]), key: Field, value: Field, scale: z.enum(["sequential", "diverging"]), title: z.string() }),
    z.object({ type: z.literal("table"), columns: z.array(Field).min(1), title: z.string() }),
    z.object({ type: z.literal("custom"), component: Slug, title: z.string() }),  // registrado en src/features/dashboards/custom/
  ])).min(1),
});
```

Validaciones cruzadas en build: todo `Field` existe en el esquema de fila del dataset; todo `param` es único; todo `custom` está registrado.

## 6. Interactivo — `interactives/<slug>/`

Un mismo contrato para juegos y herramientas. Los metadatos están separados del código para que los índices no descarguen el módulo.

```ts
// interactives/<slug>/meta.ts — importado por índices y páginas
export const InteractiveMeta = z.object({
  slug: Slug,
  kind: z.enum(["game", "tool"]),
  title: z.string(),
  description: z.string().min(70).max(160),
  inputs: z.array(z.enum(["keyboard", "pointer", "touch", "gamepad"])).min(1),
  renderer: z.enum(["canvas2d", "dom", "webgl"]),
  aspectRatio: z.string().regex(/^\d+:\d+$/),
  estimatedMinutes: z.number().int().positive().optional(),
  poster: z.string(),
  posterAlt: z.string().min(10),
  embeddable: z.boolean().default(false),   // puede insertarse en artículos (FR-16)
  status: z.enum(["prototipo", "estable"]),
  publishedAt: IsoDate,
  assetsLicense: z.string(),                // resumen; detalle en LICENSE-ASSETS.md
});

// interactives/<slug>/index.ts — cargado bajo demanda
export interface InteractiveModule {
  contractVersion: 1;
  mount(container: HTMLElement, ctx: InteractiveContext): () => void; // devuelve limpieza
}

export interface InteractiveContext {
  reducedMotion: boolean;
  theme: "light" | "dark";
  tokens: Readonly<Record<string, string>>;     // valores CSS resueltos (colores, fuentes)
  storage: {                                    // prefijo "ix:<slug>:", máx. 50 KB
    get(key: string): unknown;                  // JSON ya parseado o null si es inválido
    set(key: string, value: unknown): void;
  };
  lifecycle: {
    onPause(cb: () => void): void;              // visibilitychange, blur, Esc, P
    onResume(cb: () => void): void;
  };
  report(event: { type: "start" | "complete" | "score"; value?: number }): void; // solo local en V1
  embedded: boolean;
}
```

Las herramientas escritas en React usan el adaptador `mountReact(Component)` de `src/features/interactives/adapters.ts`, que cumple el mismo contrato.

## 7. Taxonomías — `content/taxonomies/`

```yaml
# tech.yaml
items:
  - { slug: nextjs, label: Next.js, url: https://nextjs.org }
  - { slug: python, label: Python, url: https://www.python.org }
# tags.yaml
items:
  - { slug: presupuesto-publico, label: Presupuesto público }
```

Un slug que no existe en la taxonomía hace fallar el build.

## 8. Índice de búsqueda (generado, V1.1)

```ts
type SearchDoc = { id: `${"project" | "article" | "dashboard" | "interactive"}:${string}`; title: string; summary: string; tags: string[]; url: string };
```

Generado en build solo con piezas publicadas y servido como `/search-index.json`.

## 9. Backend opcional (V2)

Requiere ADR y un proyecto de base de datos propio.

| Tabla | Campos | Acceso |
|---|---|---|
| `newsletter_subscribers` | `id uuid pk`, `email citext unique`, `status text check (status in ('pending','confirmed','unsubscribed'))`, `token_hash text`, `created_at timestamptz`, `confirmed_at timestamptz` | Solo el servidor con rol de servicio; RLS activa sin políticas públicas |
| `interactive_scores` | `id uuid pk`, `slug text`, `alias text check (char_length(alias) <= 16)`, `score int check (score >= 0)`, `created_at timestamptz` | Inserción vía función con límite de frecuencia y rango por interactivo; lectura pública de los 100 primeros |
