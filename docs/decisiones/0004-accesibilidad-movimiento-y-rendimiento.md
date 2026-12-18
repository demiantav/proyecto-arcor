# ADR 0004 — Accesibilidad, movimiento y rendimiento

- **Estado:** aceptada
- **Fecha:** 2026-12-17

## Contexto

La maqueta usaba controles no semánticos, `lang="en"` en páginas en español, inputs sin label, foco no definido y recursos externos. La app se usa principalmente en móvil y debe ser rápida y comprensible.

## Decisión

- `lang="es"` en el documento y títulos de página por ruta.
- Un solo `h1` por pantalla, landmarks (`header`, `main`, `nav`), enlace “Saltar al contenido” y foco programático en el contenedor principal al cambiar de ruta.
- Navegación con `<Link>`/`<NavLink>`; acciones con `<button type="button">`; formularios con `<form>` y `onSubmit`.
- Inputs con label visible, `autocomplete` adecuado (`username`, `current-password`, `email`), validación después de la interacción o envío y errores asociados con `aria-describedby`/`aria-invalid`.
- Estados anunciados con texto e ícono, no solo color; contraste AA verificado para los pares texto/fondo principales.
- Movimiento: transiciones de 150–220 ms sobre opacidad y transform; entrada de página con un fade/translate corto; hover y feedback de presión. Todo el movimiento espacial se habilita solo bajo `prefers-reduced-motion: no-preference`.
- Se usa `<details>/<summary>` nativo para preguntas frecuentes y se evita reimplementar controles del navegador.
- Rendimiento: fuente local, logo local, íconos SVG tree-shakeables, sin librería de gráficos, imágenes con dimensiones explícitas y `loading="lazy"` cuando corresponde.
- “Verificar señal” usa `navigator.onLine` y eventos `online`/`offline`; no simula una velocidad ni un estado que el navegador no informa.
- Se incluye un `ErrorBoundary` para errores de render y una página 404 con acción de regreso.

## Alternativas consideradas

1. **Agregar una librería de animación:** no aporta valor frente a CSS para las transiciones necesarias.
2. **Usar View Transitions en todas las rutas:** es una mejora progresiva; se evalúa su inclusión sin comprometer foco ni navegación. Si se usa, debe tener fallback y respetar reducción de movimiento.
3. **Fuentes e íconos por CDN:** más simples de escribir, pero peores para privacidad, rendimiento y disponibilidad offline.

## Consecuencias

- La app debe pasar revisión manual de teclado y contraste antes de cerrar.
- Las pruebas de componentes se enfocan en comportamiento accesible (roles, labels, mensajes), no en clases CSS.
