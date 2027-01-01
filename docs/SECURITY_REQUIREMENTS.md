# SECURITY_REQUIREMENTS

Sitio estático, sin usuarios ni datos personales. Riesgos en orden de impacto: **fuga de información confidencial**, **propiedad intelectual**, **cadena de suministro** y **configuración del navegador**.

## 1. Confidencialidad

### 1.1 Modelo de amenaza

| Vía de fuga | Ejemplo | Control |
|---|---|---|
| Contenido publicado | Un caso nombra a un cliente o un dirigente | CONF-01, CONF-04, CONF-06 |
| Reidentificación | Caso "anonimizado" que combina distrito, año y tipo de conflicto | CONF-04 |
| Borradores en un repo público | MDX con `draft: true` o "pendiente de autorización" | CONF-02 |
| Historial de git | Un dato se borra, pero queda en un commit anterior | CONF-07 |
| Imágenes | EXIF con GPS o autor; capturas de herramientas internas | CONF-05 |
| Previews | URL de preview compartida con un borrador | OPS-03 |
| Artefactos del build | Mapas de fuente, archivos de prueba incluidos en `public/` | CONF-08 |
| Agentes de IA | Un agente copia texto o datos de otro repositorio local del autor | CONF-03 |
| Datasets | Datos de trabajo mezclados con datos públicos | DATA-01 |

### 1.2 Requisitos

| ID | Requisito |
|---|---|
| **CONF-01** | Prohibido publicar: nombres de clientes, operaciones o proyectos de clientes; actores monitoreados (personas, organizaciones, dirigentes); ubicaciones de trabajo de campo no públicas; documentos internos; datos no obtenidos de fuentes públicas |
| **CONF-02** | Al repositorio solo entra material publicable. Los borradores de casos derivados de trabajo confidencial se redactan fuera del repo y entran solo con autorización escrita concedida |
| **CONF-03** | Los agentes no leen ni copian archivos fuera de este repositorio salvo que el autor indique la ruta exacta, y nunca desde repositorios de trabajo para clientes |
| **CONF-04** | Un caso `anonymized` elimina toda combinación que permita reidentificar (territorio menor que departamento, fecha exacta, actor, sector y evento específico juntos). Se generaliza a región y año, o se usa un caso ilustrativo con datos ficticios declarados |
| **CONF-05** | Imágenes sin metadatos EXIF, IPTC ni XMP. Sin capturas de herramientas, documentos o pantallas de trabajo |
| **CONF-06** | Lista de bloqueo de términos sensibles guardada fuera del repo (`~/.config/portfolio/blocklist.txt` en local; secreto `CONFIDENTIALITY_BLOCKLIST` en CI, de Actions y de Dependabot). Se verifica en pre-commit, commit-msg y CI sobre todos los archivos del repo y los mensajes de commit, y cada semana sobre el historial. Sin lista, falla. La salida nunca muestra el término |
| **CONF-07** | Si algo confidencial llega a un commit local, se reescribe el historial antes del push. Si ya se hizo push, se aplica el procedimiento de incidente (`DEPLOYMENT_OPERATIONS.md` §7) |
| **CONF-08** | Producción no publica mapas de fuente (`productionBrowserSourceMaps: false`), fixtures ni `/dev/design` |

## 2. Propiedad intelectual

| ID | Requisito |
|---|---|
| **IP-01** | Interactivos solo con assets originales o con licencia compatible (CC0, CC BY con atribución en `LICENSE-ASSETS.md`). Sin personajes, sprites, sonidos ni nombres de franquicias de terceros |
| **IP-02** | El motor VGC se presenta con código y arquitectura. Sin sprites, sin demo jugable y sin redistribuir datos scrapeados de terceros |
| **IP-03** | Cada dataset y cada fuente tipográfica declara su licencia; se respeta la de la fuente original |

## 3. Navegador

| ID | Requisito |
|---|---|
| **SEC-01** | Cabeceras en todas las rutas: `Strict-Transport-Security: max-age=63072000; includeSubDomains` (sin `preload` hasta que el dominio sea definitivo), `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY`, `Cross-Origin-Opener-Policy: same-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=(), fullscreen=(self), gamepad=(self)` |
| **SEC-02** | CSP según ADR-0006, en modo obligatorio desde el MVP |
| **SEC-03** | Sin `'unsafe-eval'` en producción; cualquier librería que lo requiera queda descartada |

## 4. Cadena de suministro

| ID | Requisito |
|---|---|
| **SEC-04** | Lockfile obligatorio e instalación congelada en CI; scripts de instalación de dependencias bloqueados salvo lista explícita (`onlyBuiltDependencies`) |
| **SEC-05** | Dependabot semanal; parches de seguridad de Next.js y React aplicados en ≤ 7 días; `pnpm audit` y `pip-audit` fallan con severidad alta o crítica; CodeQL (el repo es público, D-01); acciones de GitHub fijadas por SHA |

## 5. Código

| ID | Requisito |
|---|---|
| **SEC-06** | Cero scripts de terceros en el cliente. Las excepciones (por ejemplo, comentarios en V2) requieren ADR y revisión de ADR-0006 |
| **SEC-07** | `dangerouslySetInnerHTML` solo para JSON-LD generado con un serializador que escape `<`, `>` y `&` |
| **SEC-08** | Parámetros de URL y datos de `localStorage` validados con Zod antes de usarse; nunca interpolados en HTML ni en selectores; un valor inválido restablece el estado |
| **SEC-09** | Sin secretos en el repo; gitleaks en pre-commit y CI; `NEXT_PUBLIC_*` revisadas en cada PR |
| **SEC-10** | Enlaces externos que abren en otra pestaña con `rel="noopener noreferrer"` |

## 6. Privacidad

| ID | Requisito |
|---|---|
| **PRIV-01** | Analítica sin cookies (Vercel Web Analytics); sin trackers, píxeles ni fuentes de terceros; sin banner de cookies porque no se usan |
| **PRIV-02** | Correo de contacto ofuscado en el HTML |
| **PRIV-03** | Nota de privacidad en `/sobre-mi`: qué se mide, qué no y por cuánto tiempo |

## 7. Backend (V2)

Antes de activar el backend de `BACKGROUND_SCHEMA.md` §9: RLS en todas las tablas, rol de servicio solo en el servidor, límite de frecuencia, validación con Zod en el servidor, doble confirmación del boletín y revisión de este documento.
