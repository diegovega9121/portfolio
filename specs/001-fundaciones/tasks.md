# Tareas — 001 Fundaciones

Formato: `[P]` = paralelizable; `[HUn]` = historia; al final, la prueba que la valida.

## Fase 1 — Preparación

- [x] T001 Inicializar proyecto Next.js con versiones exactas, `.nvmrc`, `packageManager` → `package.json` · VAL-02
- [x] T002 [P] Configurar Biome y regla de lista permitida para `dangerouslySetInnerHTML` → `biome.json` · VAL-01, VAL-50
- [x] T003 [P] Configurar TypeScript estricto → `tsconfig.json` · VAL-02
- [x] T004 [P] Inicializar Spec Kit para Claude Code en el repo y enlazar esta constitución → `.specify/` · VAL-51
- [x] T005 [P] Plantilla de PR con requisitos cubiertos, nivel de autonomía y checklist de confidencialidad → `.github/pull_request_template.md` · VAL-51

## Fase 2 — HU1: sitio seguro

- [x] T006 [HU1] Cabeceras SEC-01, CSP de ADR-0006, SRI, React Compiler, sin mapas de fuente → `next.config.ts` · VAL-18, VAL-22
- [x] T007 [HU1] Página `/dev/probe` con isla de prueba para hidratación bajo CSP, excluida de producción (`page.dev.tsx` + `INTERNAL_ROUTES=1`) → `src/app/dev/probe/` · VAL-18, VAL-22
- [x] T008 [HU1] Test E2E de cabeceras, CSP e hidratación → `tests/e2e/security.spec.ts` · VAL-18
- [x] T009 [HU1] Proyecto en Vercel; activar y comprobar protección de previews → `docs/DEPLOYMENT_OPERATIONS.md` · VAL-25
- [x] T010 [HU1] Confirmar orígenes reales de analítica y ajustar `connect-src` → `next.config.ts` · VAL-18

## Fase 3 — HU2: límites verificables

- [x] T011 [P] [HU2] Reglas de módulos → `.dependency-cruiser.cjs` · VAL-03
- [x] T012 [P] [HU2] Medición de presupuestos y línea base B → `scripts/check-budget.ts`, `budgets.json` · VAL-14
- [x] T013 [P] [HU2] Gitleaks en pre-commit y CI → `.gitleaks.toml` · VAL-19
- [x] T014 [HU2] CI: install congelado, check, typecheck, test, build, budget, e2e → `.github/workflows/ci.yml` · VAL-01, VAL-02, VAL-14
- [x] T015 [HU2] Seguridad: audit, CodeQL (repo público), acciones por SHA; Dependabot → `.github/workflows/security.yml`, `.github/dependabot.yml` · VAL-19
- [x] T016 [HU2] Verificador de especificación en CI → `scripts/check-traceability.py` · VAL-51
- [x] T017 [P] [HU2] Lighthouse CI contra `next start` local, no contra previews → `lighthouserc.json` · VAL-13
- [x] T018 [P] [HU2] Regla para agentes de no leer ni copiar fuera del repo, en AGENTS.md y en la plantilla de PR → VAL-24

> T013 a T016: comprobadas en GitHub Actions el 29/12/2026 (PR #1).
>
> T009 y T019: comprobadas en Vercel el 29/12/2026. Las previews y las URL por despliegue redirigen al inicio de sesión sin entregar contenido (VAL-25); `main` está protegida y Vercel no tiene variables. En producción, las cabeceras llegan completas y la página hidrata en Chromium, Firefox y WebKit sin errores de CSP. SRI: 5 de 6 scripts llevan hash y coincide con lo que sirve el CDN; Next deja sin `integrity` un script `async`. La parte de dominio de VAL-51 queda para cuando exista dominio propio.

## Fase 4 — Cierre

- [x] T019 Antes del primer push: buscar a mano los términos de la lista de bloqueo en archivos e historial. Después: rama `main` protegida; solo variables de OPS-05 en Vercel → VAL-51
- [ ] T020 Ejecutar todas las pruebas de salida y registrar resultados en el PR → VAL-01, VAL-02, VAL-03, VAL-13, VAL-14, VAL-18, VAL-19, VAL-22, VAL-24, VAL-25, VAL-51
