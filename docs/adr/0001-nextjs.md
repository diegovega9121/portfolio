# ADR-0001 — Next.js 16 como framework

- Estado: aceptada (2026-12-24)

## Contexto

Sitio de contenido con islas interactivas, SEO relevante y posible crecimiento a funciones de servidor (boletín, puntajes) en V2. El autor ya trabaja con Next.js y Vercel.

## Decisión

Next.js 16 (App Router), React 19, generación estática de todas las rutas. Verificado en la prueba técnica del 24/12/2026 con Next 16.5.3, React 19.3.1, React Compiler y Content Collections.

## Alternativas

- **Astro + islas React**: envía menos JS base y encaja con un sitio de contenido. Se descarta por continuidad de conocimiento y porque crecer a funciones de servidor en Next no requiere migrar.
- **SPA con Vite**: sin generación estática ni metadatos por ruta.

## Consecuencias

- JS base de unos 134 KB gzip por página aunque no tenga componentes cliente. Los presupuestos se definen como delta sobre esa base (NFR-PERF-02).
- Las páginas estáticas incluyen scripts inline del payload RSC, lo que condiciona la CSP (ADR-0006).
