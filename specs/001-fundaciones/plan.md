# Plan — 001 Fundaciones

- Spec: aprobada el 26/12/2026 · Plan: listo para tareas · Repositorio: público (D-01)

## 1. Resumen

App Next.js en la raíz con TypeScript estricto, Tailwind, Biome, dependency-cruiser, Vitest y Playwright; cabeceras y CSP de ADR-0006; medición de presupuestos de JavaScript sobre el HTML generado; CI, análisis de seguridad y protección de previews. Al terminar, el repo tiene una página mínima en producción y todas las reglas de la spec se verifican solas.

## 2. Contexto técnico

| Aspecto | Decisión |
|---|---|
| Versiones | Las verificadas en `research.md`: Next 16.5.3, React 19.3.1, Tailwind 4.3.5. Se fija la versión *patch* más reciente de esas líneas al crear el repo y se anota en el PR |
| Gestor | pnpm 10 vía corepack; `onlyBuiltDependencies` vacío salvo lo que el build exija (se lista en el PR) |
| Node | 24 LTS (`.nvmrc`, `engines`) |
| Módulos | `docs/ARCHITECTURE.md` §3; las carpetas se crean vacías con su regla |
| Carpetas | `docs/REPOSITORY_STRUCTURE.md` |

## 3. Verificación constitucional

| Artículo | Cumple | Cómo |
|---|---|---|
| I | Sí | Spec aprobada; tareas trazadas a pruebas |
| II | Sí | Sin mapas de fuente; regla para agentes; gitleaks; repo público con historial limpio desde el primer commit |
| III | Sí | Presupuestos medidos desde el primer build; todas las rutas estáticas |
| IV | N/A | Sin extensiones todavía |
| V | N/A | Contratos en 002 |
| VI | Sí | Todas las pruebas de salida en CI |
| VII | N/A | Diseño en 003 |
| VIII | Sí | Una app; solo dependencias aprobadas |
| IX | Sí | Plantilla de PR con niveles de autonomía |

## 4. Diseño de la solución

### 4.1 `next.config.ts`

```ts
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self'",            // se amplía en T010 con los orígenes observados
  "worker-src 'self' blob:",
  "frame-src 'none'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  // WebKit la aplica también a localhost: solo en Vercel (ADR-0006)
  ...(process.env.VERCEL ? ["upgrade-insecure-requests"] : []),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), fullscreen=(self), gamepad=(self)" },
];

export default {
  // `_carpeta` es privada en App Router; las rutas internas usan `page.dev.tsx`
  pageExtensions: process.env.INTERNAL_ROUTES === "1" ? ["dev.tsx", "tsx", "ts"] : ["tsx", "ts"],
  reactCompiler: true,
  productionBrowserSourceMaps: false,
  poweredByHeader: false,
  experimental: { sri: { algorithm: "sha256" } },
  async headers() {
    const h = [{ source: "/(.*)", headers: securityHeaders }];
    if (process.env.VERCEL_ENV !== "production")
      h.push({ source: "/(.*)", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] });
    return h;
  },
};
```

### 4.2 Presupuestos (`budgets.json` y `scripts/check-budget.ts`)

Método validado en la prueba técnica: después de `next build`, leer el HTML de cada ruta estática en `.next/server/app/**/*.html`, recoger los `<script src>` que no son `nomodule`, sumar su tamaño con gzip nivel 9 y comparar con el presupuesto de la ruta.

```json
{
  "baseline": { "kb": 133.3, "next": "16.5.3", "react": "19.3.1", "measuredAt": "2026-12-29" },
  "routes": {
    "/": "B+35",
    "/proyectos/*": "B+15", "/articulos/*": "B+15", "/sobre-mi": "B+15",
    "/datos/*": "B+30", "/laboratorio/*": "B+15"
  },
  "tolerancePct": 2
}
```

- La línea base B se vuelve a medir en T012 con las versiones exactas instaladas y se reemplaza el valor de referencia.
- La salida del script muestra ruta, KB medidos, límite y diferencia; falla si alguna ruta excede el límite más la tolerancia.
- La lectura de `.next` queda en una función con tests, porque su estructura puede cambiar entre versiones de Next.

### 4.3 Límites de módulos (`.dependency-cruiser.cjs`)

Reglas iniciales, todas con severidad `error`:

| Regla | De | No puede importar |
|---|---|---|
| `contracts-pure` | `src/contracts` | nada salvo `zod` |
| `lib-pure` | `src/lib` | `src/{app,features,ui,viz,content}` |
| `ui-no-domain` | `src/ui` | `src/{app,features,content,viz}` |
| `content-adapter-only` | todo salvo `src/content` | `content-collections` |
| `interactives-isolated` | `interactives/*` | `src/{app,features,ui,content,viz}` y otros interactivos |
| `no-circular` | todo | ciclos |

### 4.4 CI

| Workflow | Trabajos |
|---|---|
| `ci.yml` (PR y push a `main`) | `pnpm install --frozen-lockfile` → `check` → `typecheck` → `test` → `validate:spec` → `build` → `budget` → E2E de seguridad (Playwright en imagen Docker) → Lighthouse CI contra `next start` |
| `security.yml` (PR y semanal) | gitleaks sobre el diff y, semanalmente, sobre todo el historial; `pnpm audit --audit-level=high`; CodeQL (JavaScript/TypeScript) |
| `dependabot.yml` | npm y GitHub Actions, semanal, agrupado |

Todas las acciones fijadas por SHA; `permissions: contents: read` por defecto.

### 4.5 Prueba de CSP e hidratación

Página de prueba `/dev/probe` (solo en el build de pruebas, excluida de producción) con una isla que cambia su texto al montarse. Playwright verifica: cabeceras presentes, texto "hidratado", cero mensajes de violación de CSP en consola. Reproduce el experimento de la prueba técnica, así que detecta si una actualización de Next rompe la política.

El build de pruebas va a `.next-test/` (`pnpm build:test`), separado del de producción; el E2E levanta ambos y comprueba que `/dev/probe` responde 404 en el de producción. En `next dev` no se envía la CSP, porque React necesita `eval` en desarrollo.

### 4.6 Vercel

1. Crear el proyecto conectado al repo público (Hobby).
2. Deployment Protection: Vercel Authentication para previews.
3. Variables: solo `NEXT_PUBLIC_SITE_URL`.
4. Comprobar con `curl` sin sesión que una URL de preview no devuelve contenido (VAL-25).
5. Desplegar la página mínima con Web Analytics y Speed Insights activos, observar sus peticiones reales y ajustar `connect-src` (T010).

### 4.7 Spec Kit

Inicializar Spec Kit para Claude Code en el repo existente, conservar `.specify/memory/constitution.md` y las specs ya escritas, y verificar que los comandos `/speckit-*` aparecen en Claude Code.

### 4.8 Hook de pre-commit

`.githooks/pre-commit` ejecuta gitleaks; `prepare` lo activa con `core.hooksPath`, sin dependencias. Si gitleaks no está instalado, avisa y continúa: CI sigue siendo la barrera. La lista de bloqueo automática llega en la feature 002; hasta entonces se revisa a mano antes de cada push (T019).

## 5. Riesgos

| Riesgo | Mitigación |
|---|---|
| `experimental.sri` cambia o desaparece | La CSP sigue siendo válida sin él; la prueba de 4.5 avisa |
| La estructura de `.next` cambia | Lectura encapsulada y con tests (4.2) |
| Primer commit público con algo indebido | Pre-commit con gitleaks y lista de bloqueo desde el commit inicial; el primer push se hace solo después de pasar ambos |
| Spec Kit reescribe archivos al inicializar | Inicializar en una rama, revisar el diff y restaurar la constitución si se sobrescribe |

## 6. Orden

T001–T005 en paralelo → T006–T010 (HU1) → T011–T018 (HU2) → T019–T020 (cierre). Validación manual de la secuencia: `quickstart.md`.
