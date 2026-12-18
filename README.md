# Ruta Arcor

Demo funcional de una aplicación mobile-first para que merchandisers recorran su ruta de puntos de venta (PDV), consulten objetivos y campañas, registren evidencia fotográfica de exhibiciones y sigan su cumplimiento.

El proyecto nació como una maqueta HTML/CSS/JS y fue migrado in-place a **React + TypeScript + Vite**, preservando la identidad visual original y elevando accesibilidad, estados, responsive y calidad de código.

> **Todos los datos son ficticios.** No hay backend, autenticación real, usuarios reales, fotos reales ni canales de soporte conectados.

## Demo

```bash
npm install
npm run dev
```

Abrí la URL que muestre Vite (por defecto `http://localhost:5173/ingresar`).

**Acceso de demostración**

- Usuario: `lucia.fernandez`
- Contraseña: `ruta2026`

El login tiene un botón **Completar datos demo** para no tener que escribir las credenciales. La sesión, los estados y las evidencias se guardan en el `localStorage` del navegador. Desde **Ayuda → Datos de la demo** se pueden restablecer.

## Capturas

| Ingreso | Inicio | Cumplimiento |
| --- | --- | --- |
| ![Ingreso en móvil](docs/screenshots/login-mobile.png) | ![Inicio en móvil](docs/screenshots/home-mobile.png) | ![Cumplimiento en escritorio](docs/screenshots/compliance-desktop.png) |

| Objetivos del comercio | Relevamiento rechazado |
| --- | --- |
| ![Objetivos de un comercio](docs/screenshots/objectives-mobile.png) | ![Relevamiento con evidencia rechazada](docs/screenshots/evidence-mobile.png) |

## Qué se puede hacer

- **Ingresar** con credenciales de demostración, recuperar contraseña de forma simulada y cerrar sesión.
- **Ver comercios** asignados con progreso (`Realizados X/Y`) y estado derivado: sin iniciar, en curso, cumplido o con rechazos.
- **Consultar objetivos** de cada comercio con sus cuatro estados: no realizado, pendiente, aprobado y rechazado.
- **Cargar evidencia** con detalle, observación y foto desde cámara o galería. La imagen se comprime en el navegador antes de guardarse.
- **Respetar las reglas de estado:** pendiente y aprobado son de solo lectura; rechazado permite reintentar y vuelve a pendiente.
- **Recorrer la campaña activa** (Temporada Dulce 2026) con sus propios objetivos. Si no hubiera una campaña activa, la opción no aparece en el inicio.
- **Postular una Foto Estrella** por comercio con su propio estado y evidencia.
- **Ver Cumplimiento** con métricas calculadas desde los datos reales de la demo.
- **Usar Ayuda:** verificación de conexión con eventos del navegador, preguntas frecuentes nativas (`<details>`) y reset de los datos de la demo.
- **Persistir todo** al recargar la página.

## Stack

- **React 19 + TypeScript estricto + Vite 8**
- **React Router 7** en modo librería (`createBrowserRouter`)
- **CSS Modules + tokens CSS** (sin Tailwind ni librería de UI)
- **Lucide React** para íconos SVG
- **Roboto Variable** servida localmente con `@fontsource-variable/roboto`
- **Vitest + Testing Library** para pruebas
- **ESLint** con TypeScript, React Hooks y React Refresh

## Scripts

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Levanta el servidor de desarrollo de Vite. |
| `npm run build` | Valida TypeScript y genera el build estático en `dist/`. |
| `npm run preview` | Sirve el build de producción localmente. |
| `npm run typecheck` | Ejecuta TypeScript con proyecto estricto. |
| `npm run lint` | Ejecuta ESLint sobre todo el proyecto. |
| `npm test` | Ejecuta Vitest una vez. |
| `npm run test:watch` | Ejecuta Vitest en modo observación. |
| `npm run test:a11y` | Genera el build, levanta el preview y ejecuta axe-core + Playwright sobre las pantallas principales. Requiere Google Chrome instalado. |
| `npm run test:e2e` | Ejecuta todas las pruebas Playwright (accesibilidad y navegación). |

## Arquitectura

Se usa **Screaming Architecture**: el árbol de `src/` se lee por capacidades de negocio, no por tipo de archivo.

```text
src/
├── main.tsx                    # Monta React, fuentes y estilos globales
├── app/                        # Composición: providers, router, errores y 404
│   ├── App.tsx
│   ├── router.tsx
│   ├── DemoDataContext.tsx     # Estado de la demo + persistencia local
│   ├── ErrorBoundary.tsx
│   └── pages/NotFoundPage.tsx
├── features/
│   ├── auth/                   # Login demo, sesión y recuperación simulada
│   ├── home/                   # Menú principal y cierre de sesión
│   ├── pdvs/                   # Comercios, estados y tarjeta de PDV
│   ├── objectives/             # Objetivos, selectores, listado y relevamiento
│   ├── visits/                 # Evidencia: formulario, foto, compresión y solo lectura
│   ├── campaigns/              # Campaña activa y sus objetivos
│   ├── star-photo/             # Foto Estrella
│   ├── compliance/             # Dashboard y cálculo de métricas
│   └── help/                   # Conexión, FAQ, recursos demo y reset
├── shared/
│   ├── ui/                     # Button, TextField, StatusPill, Alert, Screen, AppLogo…
│   ├── lib/                    # Utilidades sin dominio (cx)
│   └── styles/                 # tokens.css y base.css
└── assets/
    ├── brand/                  # Logo local de Grupo Arcor
    └── demo/                   # Evidencias SVG de ejemplo (ficticias)
```

Reglas de dependencia:

- `shared/` no conoce el negocio.
- `app/` orquesta features, providers y rutas.
- Las features pueden reutilizar piezas de dominio cuando es real y sin ciclos: `campaigns` y `star-photo` usan `PdvCard`, `EvidenceForm` y `EvidenceScreen`; `objectives` y `star-photo` comparten el flujo de evidencia de `visits`.

### Rutas

| Ruta | Pantalla |
| --- | --- |
| `/ingresar` | Login de demostración |
| `/recuperar-contrasena` | Restablecer contraseña (simulado) |
| `/inicio` | Menú principal |
| `/objetivos` | Comercios asignados |
| `/objetivos/:pdvId` | Objetivos del comercio |
| `/objetivos/:pdvId/:objectiveId` | Relevamiento del objetivo |
| `/campanas` | Comercios de la campaña activa |
| `/campanas/:pdvId` | Objetivos de campaña del comercio |
| `/campanas/:pdvId/:objectiveId` | Relevamiento de campaña |
| `/cumplimiento` | Dashboard de cumplimiento |
| `/foto-estrella` | Comercios para Foto Estrella |
| `/foto-estrella/:pdvId` | Relevamiento de Foto Estrella |
| `/ayuda` | Ayuda y datos de la demo |
| `*` | Página 404 |

Las rutas internas están protegidas: si no hay sesión, redirigen a `/ingresar` y, después del login, vuelven al destino original.

## Tipos principales

Están pensados para aprender: `interface` para objetos, `type` para uniones de strings, sin `any` ni genéricos propios.

| Tipo | Qué representa |
| --- | --- |
| `User` | Usuario logueado en la demo. |
| `AuthSession` | Sesión activa con su usuario. |
| `LoginCredentials` | Usuario y contraseña que se envían desde el login. |
| `ComplianceStatus` | Estado visual de un comercio u objetivo: no realizado, pendiente, aprobado o rechazado. |
| `Pdv` | Punto de venta ficticio: número, nombre, dirección y localidad. |
| `PdvProgress` | Cantidad de objetivos realizados sobre el total de un comercio. |
| `Objective` | Objetivo de un comercio, con campaña opcional, estado, motivo de rechazo y evidencia. |
| `Evidence` | Evidencia guardada: detalle, observación, foto y fecha de envío. |
| `EvidenceDraft` | Valores iniciales que puede recibir el formulario de evidencia. |
| `ValidatedEvidence` | Evidencia ya validada por el formulario, con foto obligatoria. |
| `EvidenceSubmission` | Envío completo que recibe el provider para actualizar el estado. |
| `EvidenceScope` | Sección a la que pertenece la evidencia: objetivo, campaña o Foto Estrella. |
| `SaveEvidenceResult` | Resultado de guardar: si salió bien y un mensaje de error opcional. |
| `Campaign` | Campaña con nombre, descripción, período y si está activa. |
| `StarPhoto` | Estado y evidencia de Foto Estrella para un comercio. |
| `ComplianceSummary` | Totales calculados para el dashboard de cumplimiento. |
| `HelpResource` / `FaqItem` | Recursos de demostración y preguntas frecuentes. |
| `ButtonVariant` / `ButtonProps` | Variantes visuales y props explícitas del botón compartido. |

Los tipos de cada feature viven en su carpeta (`*.types.ts`). Los tipos compartidos por varias features son los de dominio: `Pdv`, `Objective`, `Evidence`, `Campaign` y `StarPhoto`.

## Datos y persistencia

- Los datos semilla están en `*.data.ts` dentro de cada feature:
  - `features/pdvs/pdvs.data.ts`
  - `features/objectives/objectives.data.ts`
  - `features/campaigns/campaigns.data.ts`
  - `features/star-photo/starPhoto.data.ts`
  - `features/help/help.data.ts`
- `app/DemoDataContext.tsx` carga los datos, aplica cambios de forma inmutable y los guarda en `localStorage` bajo `ruta-arcor:demo-data:v1`.
- La sesión se guarda bajo `ruta-arcor:session:v1`.
- El estado de un PDV se deriva de sus objetivos en `features/objectives/objectiveSelectors.ts` para que no quede desincronizado.
- Al guardar evidencia, el objetivo o la Foto Estrella pasan a `pending`. Si el almacenamiento se llena, se devuelve un error claro y no se pierde el borrador del formulario.
- Las fotos se redimensionan a un máximo de 720px y se exportan como JPEG al 70% antes de persistirse.
- Para un producto real conviene mover las fotos a IndexedDB o a un backend; está documentado como evolución.

## Decisiones documentadas

- [`PRODUCT.md`](PRODUCT.md): verdad del producto, usuarios, alcance, principios y límites.
- [`DESIGN.md`](DESIGN.md): sistema visual, tokens, componentes y reglas de uso.
- [`docs/decisiones/`](docs/decisiones/): ADRs cortos con contexto, alternativas y consecuencias.
  - [0001 — Stack y arquitectura por features](docs/decisiones/0001-stack-y-arquitectura-por-features.md)
  - [0002 — Identidad visual y tokens](docs/decisiones/0002-identidad-visual-y-tokens.md)
  - [0003 — Datos ficticios y persistencia local](docs/decisiones/0003-datos-ficticios-y-persistencia-local.md)
  - [0004 — Accesibilidad, movimiento y rendimiento](docs/decisiones/0004-accesibilidad-movimiento-y-rendimiento.md)
  - [0005 — Deploy en GitHub Pages](docs/decisiones/0005-deploy-en-github-pages.md)

## Accesibilidad y calidad

- `lang="es"`, un `h1` por pantalla, landmarks, enlace “Saltar al contenido” y foco al contenedor principal al navegar.
- Formularios con labels visibles, `autocomplete` correcto, validación después del envío, `aria-invalid`, `aria-describedby` y errores con `role="alert"`.
- Estados comunicados con texto, ícono y color; contraste AA verificado con axe-core en las pantallas principales (0 violaciones WCAG A/AA/2.2 AA) mediante `npm run test:a11y`.
- Foco visible con `outline` sólido en inputs y controles, objetivos táctiles de al menos 44px y soporte de `prefers-reduced-motion`.
- `ErrorBoundary` y página 404 con acción de regreso.
- Pruebas: selectores de objetivos, métricas de cumplimiento, sesión, login y formulario de evidencia con Vitest; accesibilidad con axe-core y navegación (deep links y botón Volver) con Playwright.

## Deploy en GitHub Pages

El repo incluye [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml). En cada push a `main` (o ejecución manual) instala dependencias con `npm ci`, corre lint y tests, compila Vite y publica `dist/` con las acciones oficiales de Pages.

**Configuración única en GitHub (importante):**

1. Ir a **Settings → Pages → Build and deployment**.
2. En **Source**, elegir **GitHub Actions** (no “Deploy from a branch”).
3. Hacer push a `main` o ejecutar manualmente el workflow **Deploy to GitHub Pages** desde la pestaña **Actions**.

Si Pages queda en “Deploy from a branch”, publica el `index.html` fuente de la raíz (que referencia `/src/main.tsx`) y la app se ve en blanco.

Detalles del build:

- `npm run build` genera `dist/`.
- En producción, Vite usa `base: '/proyecto-arcor/'` por defecto. En el workflow, `VITE_BASE_PATH` se toma de `configure-pages` para que también funcione si cambia el nombre del repo o se usa un dominio propio.
- El router (`createBrowserRouter`) toma el `basename` de `import.meta.env.BASE_URL`.
- Un plugin de Vite genera `dist/404.html` en cada build con la misma base: redirige rutas profundas a `index.html` conservando path, query y hash, y `src/main.tsx` restaura la URL antes de montar React.

## Recorrido de la migración

La maqueta original quedó archivada localmente en `legacy/` (ignorada por Git y por Vite) y en el historial de Git. El código nuevo vive en `src/`. Las evidencias de ejemplo son ilustraciones SVG locales y ficticias; el logo de Grupo Arcor se descargó y se sirve localmente en `src/assets/brand/`.
