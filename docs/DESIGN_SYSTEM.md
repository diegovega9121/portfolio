# DESIGN_SYSTEM

> **Estado: propuesta de prototipo** (26/12/2026). Paleta vigente: **344 adaptada** (azul, violeta, canela y negro neutro), elegida por el autor de forma provisional. La alternativa Hidrografía en verde agua queda en el lienzo de comparación. Se aprueba en el checkpoint D-08 de la feature 003. Todos los contrastes y distancias de color de este documento se calcularon con la fórmula de WCAG y simulación de daltonismo (Machado 2009); `scripts/check-tokens.ts` los recalcula en CI (VAL-11).

Implementa `DESIGN_BRIEF.md`. Fuente de verdad: `src/ui/tokens.css`, expuesta a Tailwind con `@theme`. Tema por defecto: el del sistema operativo; el alternador aplica `data-theme="light|dark"` y recuerda la elección (FR-10).

| ID | Requisito |
|---|---|
| **DS-01** | Ningún componente usa colores, tamaños o espacios fuera de los tokens |
| **DS-02** | Todo par texto/superficie y gráfico/superficie, sobre su superficie real, cumple NFR-A11Y-01 en ambos temas |
| **DS-03** | Las categorías de un gráfico se distinguen entre sí con deuteranopia, protanopia y tritanopia (ΔE76 ≥ 15 entre series mostradas juntas; la paleta oficial llega a 19,8); "sin datos" se distingue de "valor bajo" por trama, no solo por color |
| **DS-04** | `/dev/design` muestra cada componente con todos sus estados en ambos temas y es la base de la regresión visual |
| **DS-05** | Gráficos e interactivos reciben los tokens resueltos; no definen colores propios de interfaz |
| **DS-06** | Diferenciación del empleador: sin su tipografía, sin colores a menos de ΔE 20 de su paleta (comparados contra la lista de bloqueo externa), sin sus formatos visuales |

## 1. Proporción

Orientativa, no matemática: 80–85 % superficies neutras, 10–15 % azul de interacción, hasta 5 % violeta. La canela aparece como máximo una vez por página. No aplica a los gráficos.

## 2. Superficies, bordes y texto

Neutros sin tinte azul; en modo oscuro, negro neutro en lugar de azul noche.

| Token | Uso | Claro | Oscuro |
|---|---|---|---|
| `bg` | Fondo de página | `#F6F6F7` | `#111314` |
| `surface` | Tarjetas y paneles | `#FFFFFF` | `#1A1C1F` |
| `surface-hover` | Hover, bloques secundarios | `#EFEFF1` | `#232629` |
| `surface-alt` | Anidadas o seleccionadas | `#E9E8EE` | `#2C2F33` |
| `border-subtle` | Divisores decorativos (nunca para delimitar controles) | `#DEDDE3` | `#34373C` |
| `border-functional` | Campos y regiones que deben identificarse (3,8 y 3,6:1 sobre `surface-alt`) | `#76747F` | `#80848C` |
| `text-primary` | Titulares, datos, cuerpo (18,6 y 15,3:1 sobre `surface`) | `#111314` | `#F2F2F3` |
| `text-secondary` | Descripciones | `#3A3D44` | `#C9CACD` |
| `text-muted` | Metadatos y pies (5,2 y 5,5:1 sobre `surface-alt`) | `#5D606A` | `#A3A6AC` |

## 3. Interacción y firma

| Token | Uso | Claro | Oscuro |
|---|---|---|---|
| `primary` | Botón principal, enlaces, foco (9,7 y 7,9:1) | `#1C4286` | `#8FA9E0` |
| `primary-hover` | | `#15336A` | `#B0C3EA` |
| `on-primary` | Texto sobre `primary` | `#FFFFFF` | `#111314` |
| `primary-soft` | Resaltado azul discreto | `#E7ECF7` | `#1F2A40` |
| `accent` | Violeta: firma y énfasis editorial (6,5 y 8,0:1; ≥ 5,3 en todas las superficies) | `#7E4C80` | `#C99BCB` |
| `accent-fill` | Violeta 344 original, solo rellenos y detalles gráficos, nunca texto | `#A36AA5` | `#A36AA5` |
| `accent-hover` | Solo para el CTA de acento excepcional | `#653C67` | `#DDBDDE` |
| `on-accent` | Texto sobre acento sólido | `#FFFFFF` | `#111314` |
| `accent-soft` | Fondo de énfasis leve (violeta sobre él: 5,6 y 6,6:1) | `#F3ECF3` | `#2B2230` |
| `warm` | Canela: fondo puntual de una cita o dato destacado, con texto `#111314` (11,9:1). Nunca texto, nunca etiquetas repetidas | `#FDC57E` | `#FDC57E` |

Reglas:

- Un solo botón principal (azul) por vista o bloque importante. El violeta sólido se usa como CTA solo en casos excepcionales.
- En modo oscuro, el texto sobre botones de color es oscuro.
- **Foco**: `outline: 3px solid var(--primary); outline-offset: 3px`. El desplazamiento es obligatorio para que el anillo se dibuje sobre la superficie y no pegado al botón.
- Selección y error nunca se indican solo con el color del borde.

### 3.1 Tokens derivados

| Token | Uso | Claro | Oscuro |
|---|---|---|---|
| `link`, `link-hover`, `focus` | Alias de `primary` y `primary-hover` | — | — |
| `selection` | Texto seleccionado | `#D9E2F5` | `#2A3A5C` |
| `on-warm` | Texto sobre `warm` | `#111314` | `#111314` |
| `scrim` | Velo de diálogos | `rgba(17,19,20,0.55)` | `rgba(0,0,0,0.6)` |
| `contour` | Curvas de nivel | `rgba(28,66,134,0.13)` | `rgba(201,155,203,0.14)` |
| `chart-grid` | Cuadrícula (`chart-axis` es alias de `border-functional`) | `#E4E4E8` | `#2C2F33` |
| `success-soft` | Fondo de estado | `#EDF5EA` | `#1C2A17` |
| `warning-soft` | Fondo de estado | `#F7F5E4` | `#25241C` |
| `error-soft` | Fondo de estado | `#FBEDF1` | `#2E1C23` |
| `info-soft` | Alias de `primary-soft` | — | — |

## 4. Estados

| Token | Claro | Oscuro | Nota |
|---|---|---|---|
| `success` | `#2A6B1C` | `#9BD46A` | |
| `warning` | `#6E6500` | `#E6D46A` | Amarillo oliva, separado de la canela (ΔE ≥ 21) |
| `error` | `#A72D51` | `#FA89AF` | Magenta, separado del violeta (ΔE ≥ 27; ≥ 20 con deuteranopia) |
| `info` | `#1C4286` | `#8FA9E0` | |

Siempre con texto y un icono o etiqueta.

## 5. Datos

Independientes de los tokens de interfaz. Se eligen por el tipo de variable.

### 5.1 Categórica

| Serie | Familia | Claro | Oscuro |
|---|---|---|---|
| 1 | Azul | `#285BC6` | `#8CACFF` |
| 2 | Naranja | `#A65F00` | `#F5B04F` |
| 3 | Marrón | `#6B4E3D` | `#D2B48C` |
| 4 | Pizarra | `#3D4A57` | `#B8C4D2` |
| Otros | Gris, con trama | `#6E737A` | `#7D828A` |

- Las cuatro series se distinguen con ΔE ≥ 19,8 en visión normal y en los tres tipos de daltonismo, en ambos modos.
- No hay quinta serie: con cualquier quinto color el mínimo cae por debajo de 9. Más de 4 categorías se agrupan en "Otros" o se usan gráficos pequeños múltiples.
- Todas cumplen ≥ 3:1 contra `surface` y están a ΔE ≥ 20 del violeta, para que ninguna serie se lea como énfasis editorial.

### 5.2 Secuencial (bajo → alto)

| Nivel | Claro | Oscuro |
|---|---|---|
| 1 | `#D5E4FB` | `#4575B9` |
| 2 | `#B4CBF4` | `#5487C9` |
| 3 | `#8AAFE9` | `#6C9EDF` |
| 4 | `#608CD9` | `#89B6EE` |
| 5 | `#3E70CF` | `#A9CDF8` |
| 6 | `#2859B5` | `#CCE3FF` |
| 7 | `#1B407E` | `#EDF5FF` |

En claro, el valor alto es más oscuro; en oscuro, más claro. Los niveles 1–3 del modo claro no alcanzan 3:1 contra `surface`: los polígonos llevan contorno `data-outline` y la vista tiene tabla equivalente.

### 5.3 Divergente (naranja ↔ centro ↔ azul)

| Posición | Claro | Oscuro |
|---|---|---|
| Extremo A | `#A65F00` | `#F5B04F` |
| A medio | `#C98A3E` | `#C98A3E` |
| A cerca del centro | `#E8C9A0` | `#7A5A36` |
| Centro | `#F0F0F2` | `#3A3D44` |
| B cerca del centro | `#BFCFE6` | `#607DB2` |
| B medio | `#7A9FE0` | `#91AFEA` |
| Extremo B | `#285BC6` | `#C9DBFF` |

Naranja–azul es la combinación divergente más robusta ante el daltonismo. Solo con un punto medio con significado (cero, meta, promedio), documentado en la vista. Ningún extremo significa "malo" por defecto.

### 5.4 Sin datos y límites

| Token | Claro | Oscuro |
|---|---|---|
| `data-nodata` | `#E6E6EA` + trama diagonal `#A0A3AA` | `#2C2F33` + trama diagonal `#5E636B` |
| `data-outline` | `#6E737A` | `#9DA2AA` |

La trama es obligatoria: el color de "sin datos" y el nivel 1 secuencial en claro son casi iguales. La leyenda muestra siempre "Sin datos" como entrada propia.

## 6. Tipografía

| Token | Familia |
|---|---|
| `--font-serif` | Newsreader |
| `--font-sans` | Geist Sans |
| `--font-mono` | Geist Mono |

| Estilo | Familia | Tamaño (rem, móvil → escritorio) | Interlineado | Peso |
|---|---|---|---|---|
| `display` | serif | 2.5 → 3.75 | 1.05 | 500 |
| `h1` | serif | 2 → 2.75 | 1.1 | 500 |
| `h2` | serif | 1.5 → 1.75 | 1.2 | 500 |
| `h3` | sans | 1.125 | 1.35 | 600 |
| `body-article` | serif | 1.125 → 1.1875 | 1.65 | 400 |
| `body` | sans | 1 | 1.55 | 400 |
| `small` | sans | 0.875 | 1.5 | 400 |
| `meta` | mono | 0.75 | 1.4 | 450, espaciado 0.02 em |
| `reading` | mono | 1.75 → 2.25 | 1 | 500, `tabular-nums` |

Ancho de lectura `68ch`.

## 7. Espacio, forma y movimiento

- Base 4 px. Secciones `py-16` en móvil y `py-24` en escritorio. Contenedor `max-w-[1200px] px-5 md:px-8`.
- Radios: 6 px (controles), 12 px (tarjetas). Sin sombras: la profundidad la dan los cuatro niveles de superficie.
- `--dur-fast` 120 ms · `--dur-base` 220 ms · `--dur-draw` 1200 ms (solo curvas del hero) · `--ease-out` `cubic-bezier(0.22, 1, 0.36, 1)`. Con reduced-motion, solo opacidad ≤ 120 ms.

## 8. Componentes

### 8.1 Primitivas (`src/ui/primitives`, shadcn/ui + Radix)

Button (principal, secundario, fantasma), Badge, Dialog, Sheet, Popover, Tooltip, Tabs, ToggleGroup, Select, Slider, Command, Separator, Skeleton.

| Componente | Tratamiento |
|---|---|
| Botón principal | `primary` + `on-primary`; hover `primary-hover` |
| Botón secundario | `surface`, borde `border-functional`, `text-primary`; hover `surface-hover` |
| Campo | `surface`, borde `border-functional`; foco con anillo; error con icono y mensaje |

### 8.2 Sitio (`src/ui/components`)

| Componente | Notas |
|---|---|
| `SiteHeader`, `MobileNav`, `SiteFooter` | Base neutra; estado activo con subrayado y peso, no solo color |
| `ContourField` | Curvas de nivel en SVG generado en build; variantes `hero` y `divider` |
| `ProvenanceBadge` | "Datos públicos" o "Anonimizado con autorización"; discreto, junto a los metadatos |
| `CaseSheet` | Secciones numeradas del caso; impone el orden |
| `Reading` | Cifra, unidad, etiqueta y referencia a la fuente |
| `SectionCard`, `ProjectCard`, `ArticleRow`, `InteractiveCard` | Listados |
| `TechChip`, `TagChip`, `SourceList`, `Callout`, `CodeBlock`, `MarginNote`, `Toc`, `EmptyState` | |

### 8.3 Visualización (`src/viz`)

`ChartFrame`, `PlotSvg`, `ChoroplethSvg`, `DataTable`, `ChartIsland` (ver `ARCHITECTURE.md` §6). Reglas: barras desde cero; formato `es-PE`; etiquetas directas antes que leyendas; ningún gráfico de doble eje; unidades, fuente, fecha de corte y método de clasificación siempre visibles.

### 8.4 Laboratorio

`InteractivePoster`, `InteractiveHost`.

## 9. Estados de componentes

Cada componente interactivo documenta en `/dev/design`: reposo, hover, `focus-visible`, activo, seleccionado, deshabilitado, inválido, cargando y error.

## 10. Imágenes e iconos

- lucide-react, trazo 1.5, tamaños 16 y 20.
- Retrato real en Sobre mí; capturas auténticas de proyectos propios; diagramas y visualizaciones originales. Sin cerebros, circuitos ni robots decorativos.
- Nunca capturas de herramientas o documentos de trabajo para clientes (CONF-05).
