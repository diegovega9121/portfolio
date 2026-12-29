# CONTENT_STRATEGY

Qué se publica, con qué voz, con qué frecuencia y cómo pasa de idea a producción. Los contratos de cada tipo de pieza están en `BACKGROUND_SCHEMA.md`; las reglas de confidencialidad, en `SECURITY_REQUIREMENTS.md` §1.

## 1. Pilares

| Pilar | Qué cubre | Formatos principales |
|---|---|---|
| `ciencia-datos` | Análisis y modelos con datos públicos; el territorio (presupuesto, conflictividad, indicadores) es la especialidad, no el límite | Caso de análisis, dashboard, artículo de método |
| `sistemas-ia` | Cómo construir sistemas analíticos con agentes, MCP, pipelines y buenas prácticas de ingeniería | Caso de sistemas, artículo técnico |
| `laboratorio` | Juegos y herramientas como forma de explorar ideas, datos o mecánicas | Interactivo, nota "cómo lo hice" |

Toda pieza pertenece a un pilar. Si no encaja en ninguno, no se publica en el sitio.

## 2. Tipos de pieza

| Tipo | Propósito | Extensión orientativa |
|---|---|---|
| Caso | Demostrar método y resultado en un trabajo concreto | 800–1 500 palabras |
| Artículo | Explicar una idea, un método o una decisión | 1 000–2 500 palabras |
| Dashboard | Responder una pregunta de decisión con datos públicos | Pregunta, vistas y metodología de 300–600 palabras |
| Interactivo | Explorar algo jugando o manipulando | 1–5 minutos de uso |

## 3. Requisitos editoriales

| ID | Requisito |
|---|---|
| **CNT-01** | Toda cifra tiene fuente en `sources`; el texto distingue hecho, inferencia, estimación y opinión |
| **CNT-02** | Cada caso sigue la ficha fija (pregunta, fuentes, método y validación, hallazgo, implicancia) e incluye al menos una validación concreta (reconciliación, contraste, error detectado) |
| **CNT-03** | Antes de publicar, la pieza pasa la clasificación de confidencialidad (§7) y el checklist (§8) |
| **CNT-04** | Las correcciones posteriores a la publicación se registran al pie de la pieza con fecha y se actualiza `updatedAt` |
| **CNT-05** | Toda pieza publicada se enlaza desde al menos otra pieza o índice (SEO-11) |
| **CNT-06** | Las piezas de los pilares `ciencia-datos` y `sistemas-ia` pasan por la skill `red-team-estrategico` antes de publicarse |

## 4. Cadencia

Sostenible antes que ambiciosa: **una pieza cada dos semanas** de cualquier tipo, con al menos un caso o dashboard por trimestre. Si no se cumple durante dos meses, se revisa la cadencia, no la calidad.

## 5. Voz

- Español sobrio y analítico. Sin superlativos, exclamaciones ni frases de folleto.
- Primero la conclusión, después el sustento.
- Términos técnicos explicados una vez la primera vez que aparecen.
- Fechas absolutas y cifras con unidad.

## 6. Distribución

1. Se publica en el sitio.
2. Se verifica la vista previa con el inspector de publicaciones de LinkedIn.
3. En LinkedIn: publicación nativa con el hallazgo principal y una infografía exportada del propio dashboard o gráfico, con el enlace al sitio.
4. Se registra `linkedinUrl` en el frontmatter.

Las infografías de LinkedIn salen de piezas del sitio, no al revés: así todo dato difundido tiene una página con fuente y metodología.

## 7. Clasificación de confidencialidad

```
¿La pieza usa información, experiencia o materiales de trabajo para clientes?
├─ No → classification: public → continuar
└─ Sí → ¿Existe autorización escrita del empleador para esta pieza concreta?
        ├─ No → no se escribe en el repo (CONF-02). Alternativa: caso ilustrativo con datos públicos o ficticios
        └─ Sí → ¿Elimina toda combinación reidentificable? (CONF-04)
                ├─ No → generalizar y volver a evaluar
                └─ Sí → classification: anonymized + authorization → continuar
```

## 8. Checklist de publicación

- [ ] Pilar y tipo correctos
- [ ] CNT-01: fuentes completas; hecho e inferencia diferenciados
- [ ] Clasificación (§7) resuelta
- [ ] Imágenes sin metadatos y con `alt`
- [ ] Descripción de 70–160 caracteres
- [ ] Enlaces internos (CNT-05)
- [ ] Revisión con `red-team-estrategico` si aplica (CNT-06)
- [ ] Vista previa del despliegue revisada en móvil y escritorio, en ambos temas
- [ ] OG verificada

## 9. Calendario inicial

| Release | Pieza | Pilar |
|---|---|---|
| MVP | Caso: motor de cálculo VGC como servidor MCP | sistemas-ia |
| MVP | Caso: validar la lectura de un ranking presupuestal municipal | ciencia-datos |
| MVP | Artículo: SDD y principio abierto/cerrado con agentes de código | sistemas-ia |
| MVP | Artículo: cómo leer y validar rankings del MEF | ciencia-datos |
| V1.1 | Dashboard: ejecución presupuestal municipal del sur | ciencia-datos |
| V1 | Interactivo original + nota "cómo lo hice" | laboratorio |
