# Feature 007 — Laboratorio de interactivos

- Rama: `007-laboratorio` · Release: V1 · Estado: borrador para aprobación · Creada: 2026-12-26
- Requisitos cubiertos: FR-15, FR-16, UX-04, NFR-A11Y-04, DS-05, IP-01

## Por qué

Juegos y herramientas muestran capacidad de construcción y abren un canal más lúdico, sin afectar el rendimiento ni la sobriedad del resto del sitio.

## Historias de usuario

### HU1 — Un visitante juega o usa una herramienta sin instalar nada (P1)

**Escenarios**
1. **Dado** la ficha del interactivo, **cuando** pulsa "Jugar" o "Abrir", **entonces** el interactivo carga en ese momento y no antes.
2. **Dado** que cambia de pestaña, **cuando** vuelve, **entonces** el interactivo estaba en pausa.
3. **Dado** que vuelve otro día, **cuando** abre el interactivo, **entonces** recupera su progreso; si el dato guardado está dañado, empieza de nuevo sin error.
4. **Dado** un dispositivo sin la entrada requerida, **cuando** abre la ficha, **entonces** ve un aviso antes de descargar nada.

### HU2 — Un lector usa un interactivo dentro de un artículo (P2)

**Escenarios**
1. **Dado** un interactivo marcado como embebible, **cuando** el artículo lo incluye, **entonces** funciona en el cuerpo del artículo con el tema del sitio.

### HU3 — El autor agrega un interactivo sin tocar el host (P2)

**Escenarios**
1. **Dado** un interactivo nuevo que cumple el contrato, **cuando** se registra, **entonces** aparece en el índice y funciona sin cambios en el host.

## Criterios de éxito

- Un interactivo original publicado con su nota "cómo lo hice".
- El JavaScript de las demás rutas no cambia.
- Pruebas de salida: VAL-07 (UX-04), VAL-32, VAL-33, VAL-34, VAL-39, VAL-43.

## Aclaraciones

- [NECESITA ACLARACIÓN: primer interactivo] Por defecto: un juego original en Canvas 2D con una sola mecánica y partidas de 1 a 5 minutos.
