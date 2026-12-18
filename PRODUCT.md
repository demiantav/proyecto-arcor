# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

React + TypeScript + Vite, React Router, CSS Modules y datos ficticios persistidos en el navegador. El deploy en GitHub Pages lo gestiona el autor del proyecto.

## Users

**Principal:** merchandisers que recorren una ruta de puntos de venta (PDV) y necesitan consultar sus objetivos, registrar evidencia fotográfica de exhibiciones y saber qué les falta completar desde el celular.

**Secundario:** personas que revisan el portfolio (reclutadores, líderes técnicos, otros desarrolladores) y abren la demo para evaluar criterio de producto, calidad de interfaz y decisiones de código.

## Product Purpose

Convertir el recorrido operativo de un merchandiser en una aplicación clara y funcional: ingresar, revisar los PDV asignados, ver objetivos y campañas, cargar una foto con detalle y observación, seguir el estado de cada objetivo y consultar el cumplimiento general.

El éxito de esta versión es que una persona pueda completar el recorrido sin instrucciones previas, entender el estado de cada objetivo y ver reflejados sus cambios al recargar la página.

## Positioning

No es un CRUD genérico ni una landing de producto: es una demo funcional de una herramienta de trabajo de campo. La diferencia está en modelar el recorrido real de relevamiento en PDV —estado, evidencia, validación y campaña— con una interfaz mobile-first y datos de ejemplo honestamente ficticios.

## Operating Context

- El uso principal ocurre de pie, en un comercio, con una mano y con luz variable: los controles táctiles, la jerarquía y el contraste importan más que la densidad.
- La conexión puede ser inestable; la aplicación debe tolerar recargas y explicar qué está guardado.
- Los estados del objetivo son: **No realizado**, **Pendiente**, **Aprobado** y **Rechazado**.
- Un objetivo pendiente o aprobado se consulta en modo lectura; uno rechazado permite reintentar el relevamiento.
- Las campañas solo se muestran cuando existe una campaña activa.
- La demo se abre desde un navegador moderno y no depende de un backend real.

## Capabilities and Constraints

- Login de demostración con credenciales visibles y sesión persistida en el navegador.
- Listado de PDV ficticios con progreso y estado derivado de sus objetivos.
- Objetivos por PDV, detalle de consigna y estados de validación.
- Relevamiento con detalle, observación, foto desde cámara o galería, vista previa y compresión en el cliente.
- Persistencia local de la sesión, los estados y las evidencias.
- Campañas con objetivos propios, visibles solo si hay una campaña activa.
- Foto Estrella con su propio estado y formulario de evidencia.
- Dashboard de cumplimiento calculado a partir de los datos de la demo.
- Centro de ayuda con verificación de conexión, preguntas frecuentes y recursos de demostración.
- **Restricción:** no hay backend, autenticación real, usuarios reales, fotos reales, teléfonos, WhatsApp ni canales de soporte reales. Todo el contenido es ficticio.
- **Restricción:** el deploy en GitHub Pages queda a cargo del autor; el proyecto debe quedar listo para funcionar como sitio estático con rutas SPA.

## Brand Commitments

- El proyecto se llama **Ruta Arcor** dentro de la interfaz y mantiene la referencia visual al logo de Grupo Arcor provisto por el autor.
- Se preserva la identidad visual original de la maqueta: fondo degradado azul, login translúcido, botones azul con acento orange, tarjetas de estado y tipografía Roboto.
- El logo se descarga y sirve localmente; no se usan marcas, nombres de comercios ni datos personales reales en los datos de demostración.

## Evidence on Hand

- `docs/presentacion-mobile.pptx`: 13 diapositivas con el relevamiento funcional original (flujos, estados, campañas, cumplimiento, foto estrella y ayuda).
- Maqueta original en HTML, CSS y JavaScript, reemplazada por esta aplicación y conservada en `legacy/` (ignorada por Git) y en el historial de Git.
- `legacy/images/`: recursos de la maqueta original; quedan como archivos históricos y no se usan en el build.
- Logo de Grupo Arcor descargado desde el sitio público y guardado en `src/assets/brand/`.
- No existen testimonios, métricas reales, usuarios reales ni canales de soporte verificados: no deben inventarse.

## Product Principles

1. **El estado se entiende de un vistazo.** Cada tarjeta comunica estado con texto, color e ícono; el color nunca es la única señal.
2. **Primero la tarea, después el efecto.** La interfaz acompaña el recorrido de campo sin animaciones que hagan esperar.
3. **La demo no miente.** Los datos son ficticios y se identifican como tales; los recursos que no existen se muestran como demostración, no como promesas.
4. **Lo que se guarda, se explica.** El usuario sabe qué quedó registrado, qué está pendiente y cómo corregirlo.
5. **La identidad se preserva con estándares.** Se mantiene el lenguaje visual original, corrigiendo accesibilidad, semántica y responsive sin convertirlo en otro producto.

## Accessibility & Inclusion

- Objetivo WCAG 2.2 AA en contraste, foco visible, navegación por teclado, etiquetas de formulario, mensajes de error y tamaños táctiles.
- La información de estado no depende solo del color.
- Se respeta `prefers-reduced-motion` y se mantiene el contenido visible sin animaciones.
- Los formularios validan después de la interacción o del envío, no al cargar la pantalla.
