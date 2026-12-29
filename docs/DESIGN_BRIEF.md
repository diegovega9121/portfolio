# DESIGN_BRIEF

> **Estado: propuesta de prototipo** (26/12/2026). Se valida y aprueba en el checkpoint D-08 de la feature 003, sobre contenido real. Hasta entonces, cualquier valor puede cambiar.

## 1. De quién es este sitio

Es el sitio **personal de Diego Vega**. Muestra su trabajo, su criterio y sus experimentos. No es un canal de ningún empleador ni debe parecerlo: el empleador puede mencionarse como dato biográfico en Sobre mí, nada más.

## 2. Qué debe comunicar

En 5 segundos: **hace ciencia de datos e IA con rigor y construye sus propias herramientas**. En 30 segundos: el trabajo es real, verificable y está bien pensado.

Atributos, en orden: **preciso**, **sobrio**, **territorial**, **vivo**.

Lo que no debe parecer: material de una consultora, portal institucional, dashboard administrativo, landing genérica de IA, plantilla de portafolio técnico.

## 3. Concepto: Hidrografía

El lenguaje visual de la cartografía física del Perú (curvas de nivel, cuencas, metadatos de mapa) con la paleta 344 adaptada: negro, azul de autoridad, violeta como expresión propia y canela como contraste cálido. Es territorial sin ser institucional, y técnico sin ser frío.

| Elemento | Aplicación |
|---|---|
| **Azul de autoridad** | Color de la interacción: botón principal, enlaces y foco |
| **Neutros y negro** | 80–85 % de las superficies; el modo oscuro es negro neutro, no azul, para verse como marca y no como consola |
| **Violeta** | Firma personal, como máximo 5 % de la pantalla: una palabra de énfasis por titular, marcadores, líneas finas, el dato clave. Nunca botones comunes ni estados |
| **Canela** | Contraste cálido puntual: el fondo de una cita o un dato destacado, como máximo una vez por página |
| **Curvas de nivel** | Fondo del hero y separadores, generados en build a partir de relieve real del sur del Perú; trazo fino y baja opacidad |
| **Cuencas como metáfora** | Las secciones del sitio se presentan como afluentes de un mismo trabajo; se usa con moderación en ilustraciones, no como decoración constante |
| **Metadatos de mapa** | Fecha de corte, fuente, UBIGEO y versión del dataset en monoespaciada pequeña, como en el margen de una carta topográfica |
| **Indicador de procedencia** | Cada caso muestra discretamente "Datos públicos" o "Anonimizado con autorización" junto a sus metadatos |

## 4. Diferenciación del empleador

Regla DS-06 (`DESIGN_SYSTEM.md`). El sitio no usa nada de la identidad del empleador:

- Ni su tipografía ni colores cercanos a su paleta.
- Ni sus formatos: estructura de slides, títulos de acción, plantillas de informes, fichas de inteligencia o bandas de clasificación de documentos.
- Ni su logo, nombre comercial en piezas visuales, clientes o vocabulario interno.

La comparación de colores contra esa paleta se hace con valores guardados fuera del repo (lista de bloqueo, CONF-06), para no publicar datos de la marca de un tercero.

## 5. Referencias y qué se toma

| Referencia | Se toma | No se toma |
|---|---|---|
| Emil Kowalski, Paco Coursey | Contención, cuidado tipográfico, interacciones sutiles | La ausencia casi total de color |
| Rauno Freiberg | Precisión en estados de hover, foco y transición | Experimentos que sacrifican usabilidad |
| Aditya Ranjan | Estructura fija del caso con métricas al inicio | Su estética |
| Nadieh Bremer | Ambición visual en la pieza destacada de cada dashboard | Complejidad en todos los gráficos |
| Rich Pauloo | Índice que mezcla proyectos, publicaciones y experimentos | — |
| Josh W. Comeau | Interactivos dentro del artículo | Tono lúdico general |

## 6. Tipografía

| Rol | Familia | Por qué |
|---|---|---|
| Titulares y cuerpo de artículos | Newsreader (serif variable) | Registro editorial y lectura larga; distingue el sitio de portafolios técnicos y de material corporativo |
| Interfaz, índices, dashboards | Geist Sans | Neutra y legible en tamaños pequeños |
| Cifras, código, metadatos | Geist Mono | Cifras tabulares y estética de instrumento |

## 7. Pantallas clave

- **Inicio**: titular en Newsreader con una sola palabra en violeta; posicionamiento; un botón principal azul ("Ver proyectos") y un enlace secundario ("Leer artículos"); curvas de nivel de fondo; fichas de sección con contenido vivo; lista de recientes.
- **Caso**: título, resumen de una línea, fila de 3 o 4 lecturas (KPIs), indicador de procedencia, secciones numeradas `01 Pregunta` a `05 Implicancia`, columna lateral con rol, periodo, stack y enlaces.
- **Artículo**: columna de 68 caracteres en Newsreader; índice a la izquierda y notas al margen a la derecha en pantallas ≥ 1280 px.
- **Dashboard**: la pregunta como título; fuente y fecha de corte debajo; lecturas; vista principal a ancho completo; filtros en barra fija; metodología, limitaciones y descarga al final.
- **Laboratorio**: póster a ancho completo, controles soportados, duración y botón principal.
- **Sobre mí**: retrato real, trayectoria en prosa, enfoque de trabajo, contacto y nota de privacidad.

## 8. Movimiento

Mínimo y funcional: aparición por opacidad, cambios de estado en 120–220 ms, trazado de las curvas de nivel solo en el hero y solo la primera vez. Todo se desactiva con `prefers-reduced-motion`.

## 9. Voz

Primera persona, español directo, sin exclamaciones ni superlativos. Botones con verbo concreto: "Ver el caso", "Leer", "Explorar los datos", "Jugar". Cifras siempre con unidad y fuente.

## 10. Validación de esta propuesta

1. Prototipo de inicio, caso, artículo y dashboard con contenido real, en ambos temas.
2. Cinco sesiones cortas con personas de la audiencia (un par técnico, alguien del sector, un lector de LinkedIn, dos visitantes sin contexto), con tres preguntas: qué hace Diego, qué le resultó confiable y qué no entendió.
3. Revisión de la regla DS-06.
4. Aprobación del autor (D-08).
