# Feature 001 — Fundaciones verificadas

- Rama: `001-fundaciones` · Release: MVP (habilitante) · Estado: **aprobada (26/12/2026)** · Creada: 2026-12-26
- Requisitos cubiertos: NFR-PERF-02, NFR-MAINT-01, SEC-01, SEC-02, SEC-03, SEC-04, SEC-05, SEC-09, CONF-03, CONF-08, OPS-01, OPS-03, OPS-04, OPS-05

## Por qué

Antes de publicar cualquier contenido, el sitio debe nacer seguro, medible y con reglas que se verifiquen solas. Corregir esto después es más caro y deja ventanas de exposición.

## Historias de usuario

### HU1 — El autor despliega un sitio seguro desde el primer commit (P1)

**Escenarios**
1. **Dado** un push a `main` con CI en verde, **cuando** termina el despliegue, **entonces** la página responde con todas las cabeceras de seguridad y la política de contenido, y sigue siendo interactiva.
2. **Dado** un PR, **cuando** alguien sin sesión abre la URL de su preview, **entonces** no ve el contenido.
3. **Dado** el build de producción, **cuando** se inspeccionan sus archivos, **entonces** no hay mapas de fuente ni páginas internas.

### HU2 — Un agente sabe si su cambio cumple los límites (P1)

**Escenarios**
1. **Dado** un cambio que importa un módulo prohibido, **cuando** corre la validación, **entonces** falla indicando el archivo y la regla.
2. **Dado** un cambio que aumenta el JavaScript de una ruta por encima de su presupuesto, **cuando** corre la validación, **entonces** falla mostrando la ruta, el valor y el límite.
3. **Dado** un secreto o una dependencia vulnerable de severidad alta, **cuando** corre la validación, **entonces** falla.

## Casos límite

- Una actualización de Next.js o React cambia la línea base de JavaScript: el PR registra la nueva línea base y su medición.
- Un servicio de analítica usa un origen distinto del previsto: se ajusta la política tras observar las peticiones reales.

## Criterios de éxito

- Todas las pruebas de salida pasan en CI: VAL-01, VAL-02, VAL-03, VAL-13 (configuración), VAL-14, VAL-18, VAL-19, VAL-22, VAL-24 (regla para agentes), VAL-25, VAL-51.
- La línea base de JavaScript queda registrada con versión de framework y fecha.

## Aclaraciones

- D-01 resuelta el 26/12/2026: el repositorio es **público**. Consecuencias: CodeQL gratuito, minutos de CI sin límite, enlace al código posible (FR-09), y el historial de git es visible desde el primer commit (Artículo II).

## Fuera de alcance

Contenido, diseño visual y SEO.
