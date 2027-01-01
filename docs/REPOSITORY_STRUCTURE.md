# REPOSITORY_STRUCTURE

```
portfolio/
├── AGENTS.md · CLAUDE.md · README.md · LICENSE
├── package.json                    # packageManager: pnpm@10; scripts de AGENTS.md §5
├── pnpm-lock.yaml
├── next.config.ts                  # cabeceras, SRI, React Compiler, Content Collections
├── content-collections.ts          # colecciones con esquemas de src/contracts
├── tsconfig.json · biome.json · .dependency-cruiser.cjs
├── budgets.json                    # línea base B y presupuestos por ruta (NFR-PERF-02)
├── .nvmrc · .env.example · .gitignore · .gitleaks.toml
├── .github/
│   ├── workflows/ci.yml            # check, typecheck, test, validate, build, budget, e2e, lighthouse
│   ├── workflows/security.yml      # gitleaks, audit, CodeQL
│   ├── workflows/data.yml          # pipelines (si cambian) y recordatorios programados
│   ├── dependabot.yml
│   └── pull_request_template.md    # checklist de confidencialidad y requisitos cubiertos
├── .githooks/{pre-commit,commit-msg} # lista de bloqueo y gitleaks; activados por `prepare` con core.hooksPath
├── .private/                       # material local, nunca versionado
├── .specify/
│   ├── memory/constitution.md      # principios (SDD)
│   └── templates/ · scripts/       # generados por Spec Kit
├── .claude/                        # comandos /speckit-* instalados por Spec Kit
├── specs/
│   ├── NNN-nombre/{spec.md,plan.md,tasks.md,research.md}
│   └── BACKLOG.md
├── docs/
│   ├── *.md                        # especificaciones de producto (índice en AGENTS.md §3)
│   ├── adr/NNNN-*.md
│   └── audit/RED_TEAM_AUDIT.md
├── content/
│   ├── projects/<slug>.mdx
│   ├── articles/<slug>.mdx
│   ├── dashboards/<slug>/{index.mdx,spec.json}
│   └── taxonomies/{tech.yaml,tags.yaml}
├── public/
│   ├── data/<slug>/{data.json,data.csv,manifest.json}   # GENERADO, versionado
│   ├── geo/{departamento,provincia,distrito}.topo.json  # GENERADO, versionado
│   └── images/{projects,articles,interactives}/
├── src/
│   ├── app/
│   │   ├── layout.tsx · page.tsx · not-found.tsx · sitemap.ts · robots.ts
│   │   ├── proyectos/{page.tsx,[slug]/{page.tsx,opengraph-image.tsx}}
│   │   ├── articulos/{page.tsx,[slug]/{page.tsx,opengraph-image.tsx},tema/[tag]/page.tsx}
│   │   ├── datos/{page.tsx,[slug]/{page.tsx,opengraph-image.tsx}}
│   │   ├── laboratorio/{page.tsx,[slug]/{page.tsx,opengraph-image.tsx}}
│   │   ├── sobre-mi/page.tsx
│   │   ├── dev/{design,probe}/page.dev.tsx  # solo con INTERNAL_ROUTES=1
│   │   ├── rss.xml/route.ts · llms.txt/route.ts · search-index.json/route.ts
│   ├── contracts/                  # Zod: common, project, article, dashboard, interactive, datasets/*
│   ├── content/                    # adaptador de Content Collections y consultas
│   ├── features/
│   │   ├── home/ · projects/ · articles/ · search/
│   │   ├── dashboards/{Renderer.tsx,DashboardControls.tsx,custom/}
│   │   └── interactives/{registry.ts,InteractiveHost.tsx,adapters.ts}
│   ├── viz/                        # PlotSvg, ChoroplethSvg, DataTable, ChartIsland, ChartFrame
│   ├── ui/{tokens.css,primitives/,components/}
│   ├── mdx/                        # mapeo de componentes MDX
│   ├── lib/                        # format.ts, seo.ts, site.ts, jsonld.ts
│   └── i18n/es.ts
├── interactives/
│   └── <slug>/{meta.ts,index.ts,src/,assets/,LICENSE-ASSETS.md}
├── pipelines/                      # ver DATA_PIPELINE.md §5
├── scripts/
│   ├── validate.ts                 # contratos, orden de secciones, referencias, taxonomías, alt
│   ├── check-confidentiality.ts    # lista de bloqueo externa (CONF-06)
│   ├── check-exif.ts
│   ├── check-budget.ts
│   ├── build-contours.ts
│   ├── check-traceability.py       # coherencia de la especificación (pnpm validate:spec)
│   └── build-geo.ts                # geojson-peru → TopoJSON simplificado
└── tests/
    ├── unit/ · e2e/ · visual/ · a11y/
    └── fixtures/content/           # piezas de prueba; nunca se publican
```

## Reglas

- Archivos generados (marcados arriba y `.content-collections/`, `pipelines/schemas/`) no se editan a mano.
- `content/` solo contiene material publicable (CONF-02).
- `tests/fixtures/` usa datos ficticios; nunca muestras de trabajo real.
- Los límites entre carpetas están en `ARCHITECTURE.md` §3.
