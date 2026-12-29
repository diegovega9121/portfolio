# Quickstart — validar la feature 001

Pasos para comprobar a mano que la feature cumple su spec. Cada paso corresponde a un escenario de `spec.md`.

```bash
corepack enable && pnpm install --frozen-lockfile
pnpm check && pnpm typecheck && pnpm test && pnpm validate:spec
pnpm build && pnpm budget            # muestra ruta, KB, límite y diferencia
pnpm test:e2e --grep security        # cabeceras, CSP e hidratación
```

| Escenario | Cómo comprobarlo | Resultado esperado |
|---|---|---|
| HU1-1 Cabeceras y CSP en producción | `curl -sI https://<produccion>/` | Todas las cabeceras de SEC-01 y la CSP de ADR-0006 |
| HU1-1 Sigue interactiva | `pnpm test:e2e --grep security` | Isla hidratada, sin violaciones de CSP |
| HU1-2 Preview protegida | `curl -s -o /dev/null -w "%{http_code}" https://<preview>/` sin sesión | 401 o redirección a inicio de sesión |
| HU1-3 Sin mapas de fuente | `find .next/static -name "*.map"` | Sin resultados |
| HU2-1 Import prohibido | Agregar `import "../app/page"` en `src/ui/x.ts` y correr `pnpm validate` | Falla con la regla `ui-no-domain` |
| HU2-2 Presupuesto excedido | Agregar una dependencia pesada a una página y correr `pnpm budget` | Falla mostrando la ruta y el exceso |
| HU2-3 Secreto | Commitear un archivo con una clave falsa con formato real | El pre-commit lo rechaza |
