# Plan — 007 Laboratorio

## Resumen

Registro de interactivos con metadatos separados del código, `InteractiveHost` que construye el contexto (tema, tokens, reduced-motion, almacenamiento, ciclo de vida), adaptador para React y componente `<Interactive />` para MDX.

## Contexto técnico

| Aspecto | Referencia |
|---|---|
| Contrato | `docs/BACKGROUND_SCHEMA.md` §6, ADR-0007 |
| Arquitectura | `docs/ARCHITECTURE.md` §6.3 |
| Propiedad intelectual | `docs/SECURITY_REQUIREMENTS.md` §2 |

## Verificación constitucional

| Artículo | Cumple | Cómo |
|---|---|---|
| III | Sí | Módulo descargado solo al interactuar; póster estático |
| IV | Sí | Registro; el host no cambia |
| VII | Sí | Pausa por teclado, entradas declaradas, tokens recibidos |
| VIII | Sí | Canvas 2D sin motor; Phaser o WebGL solo con ADR |

## Puede comenzar

En una rama después de la feature 003. Se publica después de la 004.
