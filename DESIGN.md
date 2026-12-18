---
name: Ruta Arcor
description: App mobile-first de relevamiento en PDV con identidad azul profunda, acento orange y estados semánticos.
colors:
  midnight: "#020024"
  royal: "#090979"
  azure: "#0066dd"
  glass: "#5f5f91"
  surface: "#f5f7fb"
  surface-raised: "#ffffff"
  ink: "#14172b"
  ink-muted: "#4d5369"
  primary: "#2447d8"
  primary-hover: "#f5a524"
  on-primary: "#ffffff"
  on-primary-hover: "#17192b"
  success: "#3b6f20"
  danger: "#ad252c"
  warning: "#8a5200"
  neutral-status: "#3f456e"
  focus: "#ffd166"
typography:
  display:
    fontFamily: "Roboto Variable, Roboto, system-ui, sans-serif"
    fontSize: "2rem"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Roboto Variable, Roboto, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Roboto Variable, Roboto, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "0em"
  body:
    fontFamily: "Roboto Variable, Roboto, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0em"
  label:
    fontFamily: "Roboto Variable, Roboto, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0.01em"
rounded:
  sm: "10px"
  md: "14px"
  lg: "20px"
  xl: "24px"
  pill: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  2xl: "48px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.md}"
    padding: "12px 20px"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
    textColor: "{colors.on-primary-hover}"
  card-status:
    backgroundColor: "{colors.neutral-status}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.lg}"
    padding: "20px"
  input:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "12px 14px"
---

# Design System: Ruta Arcor

## Overview

**Creative North Star: "La ruta clara"**

La interfaz hereda el mundo visual de la maqueta original: una noche azul profunda con un destello azure, un panel translúcido para entrar y acciones azul que se encienden en orange. La calidad se juega en la precisión operativa —tarjetas legibles, estados inequívocos, formularios tranquilos— y no en agregar decoración.

El uso real es móvil, en un comercio y con una mano. Por eso la composición es una columna central de lectura rápida sobre el fondo a pantalla completa, con controles grandes y separación generosa. En escritorio se conserva la misma columna; solo el dashboard se ensancha.

**Key Characteristics:**
- Gradiente azul profundo heredado como único fondo de la aplicación.
- Superficies de estado saturadas y con texto blanco de alto contraste.
- Acento orange reservado para hover, foco y estados que requieren atención.
- Una sola familia tipográfica, Roboto, con jerarquía por peso y tamaño.
- Movimiento breve y funcional; el contenido siempre está visible por defecto.

## Colors

Paleta restrainada: azules de marca para navegación y fondo, con colores semánticos solo donde comunican estado.

### Primary
- **Royal Night** (#090979): inicio del gradiente de fondo; da profundidad sin negro plano.
- **Azure Flash** (#0066dd): destello del gradiente heredado del original (#0078fe), ajustado para que el texto blanco y los textos secundarios alcancen contraste AA sobre la zona más clara.
- **Route Blue** (#2447d8): acción primaria, enlaces activos y foco de selección.
- **Signal Orange** (#f5a524): hover de acciones primarias, indicador de pendiente y foco cálido. Siempre lleva texto oscuro (#17192b).

### Neutral
- **Midnight** (#020024): final oscuro del gradiente y texto sobre superficies claras.
- **Veil** (#5f5f91 al 54%): superficie translúcida del login y del header fijo.
- **Mist** (#f5f7fb): panel de formulario y fondo de inputs.
- **Ink** (#14172b) y **Ink Muted** (#4d5369): texto principal y secundario sobre superficies claras.

### Semantic
- **Approved Green** (#3b6f20): objetivos y comercios aprobados.
- **Rejected Red** (#ad252c): rechazos y acciones destructivas.
- **Pending Amber** (#8a5200): estados pendientes o en curso.
- **Not-done Indigo** (#3f456e): objetivos aún no realizados.

### Named Rules

**The State Wears Its Name Rule.** El color de estado nunca viaja solo: toda tarjeta muestra además la etiqueta escrita y un ícono.

**The Orange Is For Action Rule.** El orange no se usa como decoración de fondo ni en texto sobre blanco; aparece en hover, foco y señales de atención con texto oscuro.

## Typography

**Display / Body / Label Fonts:** Roboto Variable, servida localmente con `@fontsource-variable/roboto`, con fallback a system-ui y sans-serif. Es la tipografía de la maqueta original y se conserva como única voz.

### Hierarchy
- **Display** (800, 2rem, line-height 1.1, tracking -0.02em): título de bienvenida y títulos de pantallas principales.
- **Headline** (700, 1.5rem, line-height 1.2): encabezados de sección y nombre del PDV en el header interno.
- **Title** (700, 1.125rem, line-height 1.3): nombre de comercio, objetivo y opción de menú.
- **Body** (400, 1rem, line-height 1.5, máximo 65ch en texto largo): consignas, ayudas y descripciones.
- **Label** (600, 0.875rem, tracking 0.01em): etiquetas de formulario, estados y metadatos.
- Los números de progreso usan `font-variant-numeric: tabular-nums` para no saltar al actualizar.

## Layout

- App shell de una columna, centrado, con ancho máximo de 34rem para flujos de tarea y 60rem para el dashboard.
- Contenedor con padding lateral de 16px en móvil y 24px desde 640px; `min-height: 100dvh`.
- Header interno sticky de 56px con fondo translúcido y blur, botón de volver a la izquierda, logo centrado y acceso a inicio a la derecha.
- Listas verticales con separación de 16px; grillas de tarjetas solo a partir de 720px en el dashboard.
- Espaciado base de 4px: 8, 16, 24, 32 y 48px. Más aire arriba de un título que debajo.
- Breakpoints de referencia: 360px (mínimo), 640px, 768px y 1280px.

## Elevation & Depth

La profundidad se construye con capas tonales y un blur de fondo, no con sombras apiladas.

**Shadow Vocabulary**
- **Card lift** (`0 18px 40px -24px rgb(2 0 36 / 0.55)`): tarjetas de estado y panel de login.
- **Control lift** (`0 8px 18px -10px rgb(2 0 36 / 0.45)`): botones primarios y tarjetas de menú en hover.
- **Header veil** (`0 1px 0 rgb(255 255 255 / 0.12)`): separación del header sticky sin sombra ancha.

## Shapes

- Radios de 10px para inputs, 14px para botones y controles, 20px para tarjetas, 24px para el panel de login y superficies de error/404, y pill completo solo para badges y botones de acción.
- Bordes de 1px con blanco al 14% en superficies oscuras; borde `#d9deee` en inputs claros.
- Sin bordes laterales de color como único indicador de estado ni tarjetas dentro de tarjetas.

## Components

**Buttons.** Radio de 14px, padding 12px por 20px, peso 700, ícono Lucide de 18px. Primario: Route Blue con texto blanco; hover y focus-visible pasan a Signal Orange con texto oscuro. Secundario: superficie blanca, borde `#d9deee` y texto Ink; hover `#e9edf7`. Ghost: fondo transparente y texto Ink. Peligro: Rejected Red. Deshabilitado: opacidad 52% y sin elevación. Altura mínima táctil de 44px.

**Inputs.** Superficie Mist/white, borde de 1px, radio 10px, label visible arriba, texto de ayuda debajo y mensaje de error con ícono. Foco con borde Route Blue y `outline` sólido de 3px con offset de 2px; en error el outline usa Rejected Red y el campo lleva `aria-invalid`.

**Cards.** Tarjetas de PDV y objetivo con fondo de estado (verde, rojo, ámbar o índigo), radio 20px, padding 20px, texto blanco y detalle en blanco al 86%. Todo el bloque es un enlace o botón con foco visible; hover eleva 2px y aumenta la sombra.

**Badges.** Etiqueta pill compacta para estado y campaña. Usan el mismo vocabulario semántico y siempre incluyen texto.

**Header.** Barra sticky de 56px, fondo Veil con blur, logo local de 72px de ancho máximo, botones de ícono de 44px con nombre accesible.

**Empty states.** Ícono lineal, título en Headline, explicación de una línea y acción siguiente cuando existe. Nunca dicen solo “no hay datos”.

**Native details.** Preguntas frecuentes con `<details>` y `<summary>` estilizados, sin JavaScript extra.

## Do's and Don'ts

### Do:
- **Do** mantener el gradiente `linear-gradient(325deg, #090979 2%, #0066dd 12%, #020024 72%)` como fondo de toda la app.
- **Do** usar Route Blue para la acción principal y Signal Orange solo con texto oscuro.
- **Do** comunicar estado con etiqueta, ícono y color a la vez.
- **Do** mantener foco visible y áreas táctiles de al menos 44px.
- **Do** respetar `prefers-reduced-motion` y dejar el contenido visible sin animación.

### Don't:
- **Don't** usar gradientes en texto, emojis como íconos ni fuentes de íconos externas.
- **Don't** poner texto blanco sobre Signal Orange o sobre los verdes claros de la maqueta original.
- **Don't** introducir una segunda tipografía ni tarjetas anidadas.
- **Don't** usar modales para tareas que pueden resolverse en línea.
- **Don't** mostrar datos reales, marcas de terceros ni canales de soporte inventados.
