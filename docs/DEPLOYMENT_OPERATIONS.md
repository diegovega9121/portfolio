# DEPLOYMENT_OPERATIONS

## 1. Entornos

| Entorno | Origen | URL | Indexación | Acceso |
|---|---|---|---|---|
| Local | cualquier rama | `localhost:3000` | — | Autor |
| Preview | cada PR | URL de preview de Vercel | `noindex` | Protegido con Vercel Authentication |
| Producción | `main` | `*.vercel.app` hasta D-02; luego el dominio | Indexable | Público |

## 2. Requisitos

| ID | Requisito |
|---|---|
| **OPS-01** | Despliegue por integración Git de Vercel; `main` protegida: merge solo con CI en verde |
| **OPS-02** | Plan Vercel Hobby mientras el sitio sea personal y no ofrezca servicios pagados (D-03). Si cambia, se pasa a Pro antes de publicar ese contenido |
| **OPS-03** | Deployment Protection activo para previews (Vercel Authentication); verificado en la feature 001 y en cada auditoría trimestral |
| **OPS-04** | Lighthouse CI, E2E y regresión visual se ejecutan en CI contra `next start` local, no contra previews protegidas |
| **OPS-05** | Variables de entorno: solo `NEXT_PUBLIC_SITE_URL` y `NEXT_PUBLIC_CONTACT_EMAIL` en la app; ningún secreto en Vercel hasta V2 |
| **OPS-06** | Reversión con *Instant Rollback* de Vercel al despliegue anterior en menos de 5 minutos |
| **OPS-07** | Revisión mensual de uso del plan, Speed Insights y Search Console; trimestral de dependencias, protección de previews y confidencialidad |
| **OPS-08** | Dominio con DNSSEC si el registrador lo permite; HSTS `preload` solo 3 meses después de fijar el dominio |

## 3. Proceso de publicación

1. Rama `content/<slug>`, `feat/<tema>` o `data/<slug>/<corte>`.
2. PR con la plantilla (requisitos cubiertos, checklist de confidencialidad).
3. CI completo en verde; revisión de la preview (protegida).
4. Merge a `main` → despliegue a producción.
5. Comprobaciones posteriores: página en vivo, OG, sitemap actualizado.

## 4. CI

| Workflow | Disparador | Trabajos |
|---|---|---|
| `ci.yml` | PR y push a `main` | install congelado → check → typecheck → test → validate (incluye confidencialidad con el secreto CONF-06) → build → budget → e2e + a11y + visual (imagen Docker oficial de Playwright) → Lighthouse CI |
| `security.yml` | PR, semanal | gitleaks, `pnpm audit`, `pip-audit`, CodeQL (el repo es público, D-01) |
| `data.yml` | Cambios en `pipelines/**`, `public/data/**`, `src/contracts/**`; programado | `DATA_PIPELINE.md` §9 |

Las capturas de referencia de la regresión visual se generan y comparan solo dentro de la imagen Docker de Playwright, para evitar diferencias de renderizado entre sistemas operativos.

## 5. Costos y límites

| Recurso | Plan | Límite relevante | Uso esperado | Acción si se acerca al límite |
|---|---|---|---|---|
| Vercel Hobby | Gratis | Uso personal o no comercial | — | Ver OPS-02 |
| Optimización de imágenes | Hobby | 5 000 transformaciones al mes | Bajo: pocas imágenes y pocos anchos | Limitar `sizes`, o preoptimizar en build y servir sin optimizador |
| Web Analytics | Hobby | 50 000 eventos al mes; 1 mes de datos | Bajo | Exportar resumen mensual |
| Speed Insights | Hobby | 10 000 eventos en 30 días | Bajo | Reducir la tasa de muestreo |
| Despliegues | Hobby | 100 al día | Muy bajo | — |
| GitHub Actions | Gratis | Ilimitado en repos públicos; 2 000 min/mes en privados | ~10 min por PR | Sin límite al ser público (D-01) |
| CodeQL | Gratis | Solo repos públicos | — | Disponible al ser público (D-01) |
| Dominio | Pago | — | ~USD 12–20 al año | — |

Costo esperado: USD 0 sin dominio; ≤ USD 25 al año con dominio (NFR-COST-01).

## 6. Monitoreo

| Qué | Dónde | Frecuencia |
|---|---|---|
| Core Web Vitals de campo | Speed Insights | Mensual |
| Cobertura e indexación | Search Console | Mensual |
| Tráfico y referentes | Web Analytics | Mensual |
| Errores de build | Vercel / Vercel MCP | Cada despliegue fallido |
| Enlaces externos rotos | Workflow semanal | Semanal (aviso, no bloquea) |

## 7. Incidente de confidencialidad

1. Revertir producción al último despliegue sano (OPS-06) o retirar la pieza con un commit inmediato.
2. Si el dato llegó a un repo público: hacer el repo privado temporalmente, reescribir el historial (`git filter-repo`), forzar el push, solicitar a GitHub la purga de vistas en caché y eliminar los despliegues de Vercel que contengan el dato.
3. Considerar el dato como expuesto: avisar a quien corresponda según el acuerdo con el empleador.
4. Agregar el término a la lista de bloqueo (CONF-06) y un fixture de prueba para que no se repita.
5. Registrar el incidente (sin repetir el dato) en `docs/audit/`.

## 8. Actualizaciones

- Dependabot semanal agrupado por ecosistema; *patch* y *minor* se integran con CI verde (nivel A); *major* es nivel C.
- Al actualizar Next.js o React: medir de nuevo la línea base B y registrarla en `budgets.json` en el mismo PR.
