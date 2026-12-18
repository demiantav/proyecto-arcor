# ADR 0001 — Stack y arquitectura por features

- **Estado:** aceptada
- **Fecha:** 2026-12-17

## Contexto

El repositorio era una maqueta de 13 páginas HTML con CSS global y dos archivos de JavaScript. La navegación repetía markup, no había estado compartido y cada página resolvía el flujo con enlaces fijos. El autor pidió migrarlo a su stack actual y usarlo como pieza de portfolio y aprendizaje.

## Decisión

- **Vite + React + TypeScript estricto.** Vite da un servidor de desarrollo rápido y un build estático simple; React permite componer pantallas y estados; TypeScript hace explícitos los contratos del dominio.
- **React Router en modo librería.** URLs reales para cada PDV y objetivo, navegación con botón atrás y rutas protegidas.
- **CSS Modules + tokens CSS.** Los estilos de cada componente viven cerca de su componente y los valores visuales compartidos viven en `shared/styles/tokens.css`. Sin Tailwind ni kit de UI: el diseño original se controla sin capas de abstracción.
- **Screaming Architecture.** `features/` agrupa por capacidad de negocio (`auth`, `pdvs`, `objectives`, `visits`, `campaigns`, `star-photo`, `compliance`, `help`). `app/` solo compone router, layout y providers. `shared/` solo contiene UI genérica, estilos y utilidades sin conocimiento del dominio.
- **Idioma:** identificadores, carpetas y nombres de archivos en inglés; textos visibles y documentación en español. Las URLs usan `campanas` sin `ñ`.
- **Gestión de estado:** contexto pequeño para autenticación y un provider de datos de demo; el resto es estado local de cada pantalla. Sin Redux ni Zustand porque no resuelven un problema real de esta escala.

## Alternativas consideradas

1. **Seguir con HTML/CSS/JS multipágina:** no resuelve duplicación ni estado compartido y aporta poco al portfolio actual.
2. **Next.js:** agrega servidor y convenciones que no hacen falta para una app estática en GitHub Pages.
3. **Tailwind o librería de componentes:** aceleraría el armado, pero dificultaría preservar el diseño original y sumaría una capa que el autor todavía está aprendiendo.

## Consecuencias

- El build es estático y se puede publicar en GitHub Pages.
- Cada feature se puede leer y modificar sin recorrer una carpeta global gigante.
- Las features pueden reutilizar piezas de dominio de otras features cuando es real (por ejemplo, `campaigns` usa `PdvCard` y `EvidenceForm`). Esa dependencia debe ser explícita y sin ciclos.
