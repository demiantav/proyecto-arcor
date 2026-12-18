# ADR 0002 — Preservar la identidad visual con tokens y mejoras de accesibilidad

- **Estado:** aceptada
- **Fecha:** 2026-12-17

## Contexto

La maqueta original ya tenía una identidad reconocible: gradiente azul, login translúcido, botones azul con hover orange, tarjetas por estado y Roboto. El autor pidió preservarla y pulirla, no rediseñarla.

## Decisión

- Llevar los valores originales a tokens CSS: gradiente (`#090979`, `#0066dd`, `#020024`), panel translúcido (`#5f5f91` al 54%), acción primaria azul y hover orange. El azure original (`#0078fe`) se oscureció levemente a `#0066dd` porque ni siquiera el blanco opaco alcanzaba 4.5:1 sobre ese stop; así los textos blancos y secundarios quedan dentro de AA.
- Mantener las tarjetas de estado con fondo completo y texto blanco, pero **ajustar los tonos para alcanzar contraste AA**: verde `#3b6f20`, rojo `#ad252c`, ámbar `#8a5200`, índigo `#3f456e`. El hover orange usa texto oscuro.
- Ampliar el vocabulario de estados a los cuatro estados del producto: **No realizado** (índigo), **Pendiente** (ámbar), **Aprobado** (verde) y **Rechazado** (rojo). La maqueta original no tenía un color propio para pendiente ni para no realizado.
- Reemplazar emojis y glifos Unicode por íconos SVG de una sola familia (`lucide-react`) y eliminar la fuente externa Font Awesome.
- Servir Roboto localmente con `@fontsource-variable/roboto` y descargar el logo de Grupo Arcor a `src/assets/brand/` para que la demo no dependa de requests externos.
- Conservar la composición mobile-first de una columna; en pantallas grandes solo se ensancha el dashboard.
- Agregar estados de foco visibles, validación accesible, estados vacíos y movimiento breve con respeto por `prefers-reduced-motion`.

## Alternativas consideradas

1. **Copiar los colores originales sin cambios:** el blanco sobre `#78b321` y sobre el hover orange no cumple contraste para texto normal.
2. **Rediseñar por completo:** el autor pidió explícitamente preservar el diseño original.

## Consecuencias

- La app sigue sintiéndose como la maqueta original, pero es legible y usable con teclado y en móvil.
- Cualquier ajuste visual futuro debe hacerse en tokens y documentarse en `DESIGN.md`; no se introducen colores sueltos en componentes.
