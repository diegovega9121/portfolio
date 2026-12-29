# Feature 006 — Búsqueda global

- Rama: `006-busqueda` · Release: V1.1 · Estado: borrador para aprobación · Creada: 2026-12-26
- Requisitos cubiertos: FR-14, UX-05

## Por qué

Con casos, artículos y dashboards, el visitante necesita llegar directo a lo que busca desde cualquier página.

## Historias de usuario

### HU1 — Un visitante encuentra una pieza desde cualquier página (P1)

**Escenarios**
1. **Dado** cualquier página, **cuando** pulsa ⌘K o Ctrl+K, **entonces** se abre la búsqueda con foco en el campo.
2. **Dado** un término, **cuando** escribe, **entonces** ve resultados agrupados por tipo y navega con teclado.
3. **Dado** un borrador, **cuando** se busca su título, **entonces** no aparece.

## Criterios de éxito

- El código de la búsqueda y su índice se descargan solo al abrirla y respetan su presupuesto.
- Pruebas de salida: VAL-07 (UX-05), VAL-14, VAL-44, VAL-08.

## Fuera de alcance

Búsqueda dentro del contenido de los datasets.
