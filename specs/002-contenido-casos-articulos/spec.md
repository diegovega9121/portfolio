# Feature 002 — Casos y artículos de punta a punta

- Rama: `002-contenido-casos-articulos` · Release: MVP · Estado: **aprobada (29/12/2026)** · Creada: 2026-12-26
- Requisitos cubiertos: FR-04, FR-05, FR-09, UX-01, UX-03, NFR-I18N-01, NFR-MAINT-03, CONF-01, CONF-02, CONF-04, CONF-05, CONF-06, CONF-07, IP-02, SEO-08, SEO-11, CNT-01, CNT-02, CNT-03, CNT-05, CNT-06

## Por qué

El valor del sitio es el contenido verificable. Esta feature lleva un caso y un artículo reales desde el archivo hasta una página publicada, con todas las reglas de confidencialidad activas, antes de invertir en diseño.

## Historias de usuario

### HU1 — Un evaluador técnico lee un caso y llega al código (P1)

**Escenarios**
1. **Dado** el caso del motor VGC, **cuando** se abre su página, **entonces** muestra el indicador de procedencia, el resumen, las lecturas y las secciones Pregunta, Fuentes, Método y validación, Arquitectura, Hallazgo e Implicancia, en ese orden.
2. **Dado** que el repositorio del caso es público, **cuando** el lector busca el código, **entonces** encuentra un enlace directo.
3. **Dado** el caso, **cuando** se revisa su contenido, **entonces** no contiene sprites, demos jugables ni datos de terceros redistribuidos.

### HU2 — Un lector desde LinkedIn lee un artículo y sigue navegando (P1)

**Escenarios**
1. **Dado** el artículo sobre SDD y OCP, **cuando** se abre, **entonces** muestra índice, tiempo de lectura, código resaltado y notas.
2. **Dado** el final del artículo, **cuando** el lector busca más, **entonces** encuentra al menos una pieza relacionada.
3. **Dado** cifras en el texto, **cuando** se revisa la pieza, **entonces** cada una tiene fuente y el texto distingue hecho de inferencia.

### HU3 — El autor no puede publicar algo confidencial por error (P1)

**Escenarios**
1. **Dado** un término de la lista de bloqueo en cualquier archivo, **cuando** intenta commitear, **entonces** el commit se rechaza.
2. **Dado** una imagen con metadatos de ubicación, **cuando** corre la validación, **entonces** falla.
3. **Dado** un caso anonimizado sin autorización registrada, **cuando** se construye el sitio, **entonces** el build falla.
4. **Dado** un caso con secciones fuera de orden o sin validación concreta, **cuando** se construye, **entonces** falla indicando qué falta.

## Casos límite

- Un caso de tipo distinto de `sistemas` incluye la sección Arquitectura: el build falla.
- Una etiqueta o tecnología inexistente en las taxonomías: el build falla.
- Un borrador (`draft: true`) aparece en desarrollo y previews, nunca en producción.

## Criterios de éxito

- Un caso y un artículo reales publicados en producción con estilos mínimos.
- Pruebas de salida en verde: VAL-04, VAL-05, VAL-07 (UX-01, UX-03), VAL-20, VAL-21, VAL-22, VAL-23, VAL-35.
- El repositorio del motor VGC es público, limpio y documentado.

## Fuera de alcance

Diseño definitivo (003), índices con filtros (003), SEO y OG (004).
