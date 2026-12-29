# Tareas — 003 Identidad visual

## Fase 1 — Fundamentos

- [ ] T001 Tokens de ambos temas → `src/ui/tokens.css` · VAL-12
- [ ] T002 [P] Validador de contraste, daltonismo y diferenciación frente a la paleta externa del empleador → `scripts/check-tokens.ts` · VAL-11
- [ ] T003 [P] Fuentes con licencia declarada → `src/app/layout.tsx` · VAL-15, VAL-42
- [ ] T004 [P] Generador de curvas de nivel → `scripts/build-contours.ts` · VAL-15

## Fase 2 — HU3: preferencias y accesibilidad

- [ ] T005 [HU3] Tema por defecto del sistema, alternador con valor guardado validado y script anti-parpadeo → `src/ui/components/` · VAL-45
- [ ] T006 [HU3] Primitivas y componentes de sitio con todos sus estados → `src/ui/` · VAL-06
- [ ] T007 [HU3] Catálogo `/dev/design` → `src/app/dev/design/` · VAL-10
- [ ] T008 [HU3] Pruebas de reduced-motion, sin JS y axe en ambos temas → `tests/a11y/`, `tests/e2e/` · VAL-08, VAL-09, VAL-16

## Fase 3 — HU1: inicio y navegación

- [ ] T009 [HU1] Layout, cabecera con navegación condicional, pie, 404 → `src/app/layout.tsx`, `src/features/home/` · VAL-37
- [ ] T010 [HU1] Inicio con hero, fichas de sección y recientes → `src/app/page.tsx` · VAL-07, VAL-13
- [ ] T011 [HU1] Aplicar identidad a caso y artículo de 002 → `src/features/projects/`, `src/features/articles/` · VAL-10

## Fase 4 — HU2: índices

- [ ] T012 [HU2] Índice de proyectos con filtros en URL validados → `src/app/proyectos/`, `src/features/projects/` · VAL-38
- [ ] T013 [P] [HU2] Índice de artículos y página por tema → `src/app/articulos/` · VAL-07

## Fase 5 — HU4: Sobre mí y privacidad

- [ ] T014 [HU4] Sobre mí con contacto ofuscado y nota de privacidad → `src/app/sobre-mi/` · VAL-46
- [ ] T015 [HU4] Analítica sin cookies y prueba de red sin terceros → `src/app/layout.tsx`, `tests/e2e/` · VAL-46

## Fase 6 — Cierre

- [ ] T016 Lighthouse, presupuestos, compatibilidad y regresión visual en CI → VAL-13, VAL-15, VAL-17, VAL-10
- [ ] T017 Revisión manual de accesibilidad (teclado, lectores de pantalla, zoom 200 %) → VAL-34
- [ ] T018 [HU5] Revisión de diferenciación del empleador (tipografía, colores, formatos) → VAL-24
- [ ] T019 Cinco sesiones con usuarios y checkpoint D-08 con capturas en ambos temas → VAL-34, VAL-10
