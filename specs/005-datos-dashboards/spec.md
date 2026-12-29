# Feature 005 — Datos públicos y dashboards

- Rama: `005-datos-dashboards` · Release: V1.1 · Estado: borrador para aprobación · Creada: 2026-12-26
- Requisitos cubiertos: G-03, FR-11, FR-12, FR-13, UX-02, NFR-PERF-04, NFR-A11Y-03, NFR-MAINT-02, SEO-09, DATA-01, DATA-02, DATA-03, DATA-04, DATA-05, DATA-06, DATA-07, DATA-08, DATA-09, DATA-10

## Por qué

Demostrar análisis con datos públicos de forma verificable: cualquiera puede ver la pregunta, la fuente, el método, el corte y descargar los datos, y el resultado se puede reproducir.

## Historias de usuario

### HU1 — Un evaluador explora la ejecución presupuestal del sur (P1)

**Escenarios**
1. **Dado** el dashboard, **cuando** se abre, **entonces** muestra la pregunta, las fuentes, la fecha de corte, las lecturas y las vistas sin esperar código adicional.
2. **Dado** que elige un departamento o año, **cuando** cambia el filtro, **entonces** las vistas se actualizan sin saltos y la URL refleja la selección.
3. **Dado** que no usa JavaScript o usa lector de pantalla, **cuando** consulta el dashboard, **entonces** accede a cada vista como tabla.
4. **Dado** la metodología, **cuando** la lee, **entonces** entiende la convención del ranking y el tercil.

### HU2 — Un analista descarga y verifica los datos (P1)

**Escenarios**
1. **Dado** el dashboard, **cuando** pide la descarga, **entonces** obtiene CSV, JSON y el manifiesto con fuentes, licencia y hashes.
2. **Dado** el repositorio, **cuando** ejecuta la verificación de datos, **entonces** reproduce los mismos archivos byte a byte.

### HU3 — El autor actualiza los datos sin riesgo (P2)

**Escenarios**
1. **Dado** una nueva exportación de la fuente, **cuando** ejecuta el pipeline, **entonces** obtiene un resumen de cambios y un PR revisable; nada se publica solo.
2. **Dado** una exportación con columnas cambiadas o totales que no cuadran, **cuando** ejecuta el pipeline, **entonces** falla con un mensaje claro.

### HU4 — El autor agrega un segundo dashboard sin tocar el núcleo (P2)

**Escenarios**
1. **Dado** un dataset y una especificación nuevos, **cuando** se registran, **entonces** el dashboard se publica sin modificar el renderizador.

## Casos límite

- Municipalidades con PIM cero: ejecución 0 % y nota en la metodología.
- Cambios de demarcación entre años: unión por UBIGEO del año; diferencias documentadas.
- El SVG del nivel distrital supera su presupuesto: se usa el nivel provincial en la vista principal.

## Criterios de éxito

- Dashboard publicado y caso de análisis enlazado a él.
- Pruebas de salida: VAL-13, VAL-14, VAL-15, VAL-16, VAL-28, VAL-29, VAL-30, VAL-31, VAL-33, VAL-42, VAL-48, VAL-52.

## Aclaraciones

- [NECESITA ACLARACIÓN: ¿existe una descarga oficial de datos abiertos del MEF equivalente a Consulta Amigable?] Por defecto: exportación manual (`research.md`).
- [NECESITA ACLARACIÓN: licencia de las geometrías de `geojson-peru`] Por defecto: no se publica el mapa hasta confirmarla.
