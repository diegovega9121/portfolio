# Feature 004 — Lanzamiento del MVP

- Rama: `004-lanzamiento-mvp` · Release: MVP · Estado: borrador para aprobación · Creada: 2026-12-26
- Requisitos cubiertos: G-01, G-02, G-04, FR-06, FR-08, SEO-01, SEO-02, SEO-03, SEO-04, SEO-05, SEO-06, SEO-07, SEO-10, SEO-12, SEC-07, SEC-10, CNT-04, NFR-COST-01, OPS-02, OPS-06, OPS-07, OPS-08

## Por qué

Publicar el sitio con el contenido mínimo, encontrable en buscadores, bien presentado al compartirse y con operación y costos bajo control.

## Historias de usuario

### HU1 — Un artículo compartido en LinkedIn se ve bien y apunta al sitio (P1)

**Escenarios**
1. **Dado** un artículo publicado, **cuando** se comparte su URL, **entonces** la vista previa muestra título, descripción e imagen generada con la identidad del sitio.
2. **Dado** cualquier página, **cuando** se inspecciona, **entonces** tiene título, descripción, URL canónica y datos estructurados válidos.

### HU2 — Buscadores y lectores de feeds encuentran todo lo publicado (P1)

**Escenarios**
1. **Dado** el sitio en producción, **cuando** un buscador lo rastrea, **entonces** encuentra sitemap, robots y `llms.txt` con solo piezas publicadas.
2. **Dado** un lector de RSS, **cuando** se suscribe, **entonces** recibe los últimos artículos completos.
3. **Dado** una preview, **cuando** un buscador la alcanza, **entonces** no la indexa.

### HU3 — El autor publica con confianza y puede revertir (P1)

**Escenarios**
1. **Dado** un despliegue defectuoso, **cuando** el autor revierte, **entonces** producción vuelve al estado anterior en menos de 5 minutos.
2. **Dado** el release, **cuando** se revisa, **entonces** todas las piezas pasaron la revisión manual de confidencialidad y accesibilidad.

## Criterios de éxito

- Contenido mínimo del MVP (`docs/PRD.md` §6) publicado: 2 casos y 2 artículos.
- **Checkpoint del autor**: publicación del MVP.
- Pruebas de salida: VAL-08, VAL-13, VAL-18, VAL-22, VAL-24, VAL-26, VAL-27, VAL-34, VAL-35, VAL-36, VAL-40, VAL-41, VAL-47, VAL-50, VAL-51, VAL-52.

## Aclaraciones

- [NECESITA ACLARACIÓN: dominio, D-02] Por defecto: `*.vercel.app`.
- [NECESITA ACLARACIÓN: ¿se ofrecerán servicios pagados?, D-03] Por defecto: no (plan Hobby).
- [NECESITA ACLARACIÓN: rastreadores de IA, D-07] Por defecto: permitidos.

## Fuera de alcance

Dashboards, búsqueda, laboratorio.
