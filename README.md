# diegovega — sitio personal

Portafolio de ciencia de datos e IA de Diego Vega: casos, artículos, juegos y dashboards con datos públicos. Especialidad: análisis territorial.

> Estado: especificación consolidada con Spec-Driven Development; la implementación empieza por la feature [`001-fundaciones`](specs/001-fundaciones/spec.md). Hoja de ruta: [`docs/IMPLEMENTATION_PLAN.md`](docs/IMPLEMENTATION_PLAN.md).

## Stack

Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · MDX con Content Collections · Observable Plot y d3-geo renderizados en build · Python (uv, Polars) para datos · Vercel.

Versiones, dependencias aprobadas y presupuestos: [`docs/TECHNICAL_REQUIREMENTS.md`](docs/TECHNICAL_REQUIREMENTS.md). Razones: [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md).

## Requisitos

- Node.js 24 LTS y pnpm 10 (`corepack enable`)
- Python 3.12+ y uv (solo para regenerar datasets)

## Inicio

```bash
git clone git@github.com:diegovega9121/portfolio.git
cd portfolio
corepack enable && pnpm install
cp .env.example .env.local
pnpm dev
```

Comandos completos y definición de terminado: [`AGENTS.md`](AGENTS.md) §5.

## Agregar contenido

| Tipo | Dónde | Guía |
|---|---|---|
| Caso de proyecto | `content/projects/<slug>.mdx` | `docs/CONTENT_STRATEGY.md` §3 |
| Artículo | `content/articles/<slug>.mdx` | `docs/CONTENT_STRATEGY.md` §3 |
| Dashboard | `pipelines/<slug>/` + `content/dashboards/<slug>/` | `docs/DATA_PIPELINE.md` §8 |
| Interactivo | `interactives/<slug>/` + registro | `docs/ARCHITECTURE.md` §6.3 |

## Cómo se desarrolla

Spec-Driven Development con Spec Kit: [constitución](.specify/memory/constitution.md) → especificaciones de producto en [`docs/`](docs/) → features en [`specs/`](specs/) con `spec.md`, `plan.md` y `tasks.md`. Método y dueño de cada tema: [`AGENTS.md`](AGENTS.md) §2–§3. Auditoría que originó esta versión: [`docs/audit/RED_TEAM_AUDIT.md`](docs/audit/RED_TEAM_AUDIT.md).

## Licencia

Código: MIT. Textos y datasets derivados: CC BY 4.0, salvo indicación en cada pieza. Los datos de origen mantienen la licencia de su fuente.
