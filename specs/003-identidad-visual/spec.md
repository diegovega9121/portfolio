# Feature 003 — Identidad visual y navegación

- Rama: `003-identidad-visual` · Release: MVP · Estado: borrador para aprobación · Creada: 2026-12-26
- Requisitos cubiertos: FR-01, FR-02, FR-03, FR-07, FR-10, NFR-PERF-01, NFR-PERF-03, NFR-COMP-01, NFR-COMP-02, NFR-A11Y-01, NFR-A11Y-02, DS-01, DS-02, DS-03, DS-04, DS-06, IP-03, SEC-06, SEC-08, PRIV-01, PRIV-02, PRIV-03

## Por qué

El sitio debe reconocerse en segundos como el trabajo de alguien que hace ciencia de datos e IA y construye sus herramientas, y no como una plantilla. Es el sitio personal de Diego Vega y no debe parecer material de un empleador. La identidad "Hidrografía" (`docs/DESIGN_BRIEF.md`) es una **propuesta de prototipo**: se construye sobre el contenido real de la feature 002 y se aprueba en el checkpoint D-08.

## Historias de usuario

### HU1 — Un visitante entiende quién es el autor desde el inicio (P1)

**Escenarios**
1. **Dado** el inicio, **cuando** carga, **entonces** muestra el posicionamiento en una frase, accesos a las secciones con contenido y las piezas recientes.
2. **Dado** que no hay dashboards ni interactivos publicados, **cuando** se mira la navegación, **entonces** esas secciones no aparecen.
3. **Dado** un móvil de gama media con red lenta, **cuando** carga el inicio, **entonces** cumple las métricas de experiencia.

### HU2 — Un evaluador filtra proyectos y comparte el resultado (P1)

**Escenarios**
1. **Dado** el índice de proyectos, **cuando** filtra por tipo y tecnología, **entonces** la URL refleja los filtros y al recargarla se restauran.
2. **Dado** una URL con un filtro inválido, **cuando** se abre, **entonces** se ignora sin error.

### HU3 — Cualquier persona usa el sitio como prefiere (P1)

**Escenarios**
1. **Dado** un sistema en modo oscuro, **cuando** entra por primera vez, **entonces** ve el tema oscuro sin parpadeo; si cambia de tema, se recuerda.
2. **Dado** que navega solo con teclado o lector de pantalla, **cuando** recorre cualquier página, **entonces** puede usar todo.
3. **Dado** que prefiere menos movimiento, **cuando** navega, **entonces** no hay animaciones salvo transiciones breves de opacidad.
4. **Dado** que desactiva JavaScript, **cuando** abre cualquier página de contenido, **entonces** lo lee completo.

### HU5 — Nadie confunde el sitio con material de un empleador (P1)

**Escenarios**
1. **Dado** cualquier pantalla, **cuando** se compara con la identidad del empleador, **entonces** no comparte tipografía, colores cercanos ni formatos visuales.
2. **Dado** un color nuevo en los tokens, **cuando** corre la validación, **entonces** falla si está a menos de ΔE 20 de la paleta del empleador guardada fuera del repo.

### HU4 — Un visitante sabe qué se mide y cómo contactar (P2)

**Escenarios**
1. **Dado** Sobre mí, **cuando** se abre, **entonces** muestra perfil, enfoque, contacto y nota de privacidad.
2. **Dado** cualquier página, **cuando** se registran las peticiones de red, **entonces** no hay terceros salvo la analítica sin cookies.

## Criterios de éxito

- **Checkpoint del autor**: aprobación de la dirección visual (D-08) sobre el caso y el artículo reales.
- Pruebas de salida: VAL-06, VAL-08, VAL-09, VAL-34, VAL-10, VAL-11, VAL-12, VAL-13, VAL-15, VAL-16, VAL-17, VAL-37, VAL-38, VAL-42 (fuentes tipográficas), VAL-45, VAL-46.

## Fuera de alcance

SEO y OG (004), visualización de datos (005), búsqueda (006).
