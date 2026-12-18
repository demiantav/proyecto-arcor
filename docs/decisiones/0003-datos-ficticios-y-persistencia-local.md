# ADR 0003 — Datos ficticios, flujo funcional y persistencia local

- **Estado:** aceptada
- **Fecha:** 2026-12-17

## Contexto

La presentación describe una app conectada a un backend central, pero no existe una API en el repositorio ni el autor pidió construir una. El objetivo es una demo de portfolio que se pueda recorrer sin infraestructura y sin exponer datos reales.

## Decisión

- Todos los usuarios, comercios, direcciones, objetivos, evidencias y métricas son **ficticios**. El usuario de demo es “Lucía Fernández”, con la ruta “Ruta Norte”.
- El login de demostración valida las credenciales visibles en pantalla y guarda la sesión en `localStorage`.
- Los datos semilla viven en archivos `*.data.ts` dentro de cada feature. Un provider de demo (`DemoDataProvider`) los carga, aplica cambios y los persiste en `localStorage` bajo una clave versionada.
- Los estados de objetivo se guardan explícitamente (`not-done`, `pending`, `approved`, `rejected`). El estado de un PDV se **deriva** de sus objetivos para que nunca quede inconsistente:
  1. Si hay algún rechazado → `rejected`.
  2. Si hay algún pendiente o una mezcla de aprobados y no realizados → `pending`.
  3. Si todos están aprobados → `approved`.
  4. Si ninguno tiene evidencia → `not-done`.
- El progreso de un PDV se muestra como “Realizados X/Y”, contando objetivos con evidencia (pendiente, aprobado o rechazado).
- Al guardar evidencia, el objetivo pasa a `pending`. Un objetivo `rejected` permite reintentar y vuelve a `pending`. Los estados `pending` y `approved` se muestran en modo lectura.
- Las fotos se redimensionan y comprimen en el navegador antes de guardarse como data URL. Si `localStorage` se queda sin espacio, la UI informa el problema y no pierde el borrador.
- La campaña activa es una sola en la demo. Si no hay campaña activa, la opción “Campañas” no se muestra en el inicio.

## Alternativas consideradas

1. **Backend real o JSON Server:** suma infraestructura y no aporta al objetivo de una demo estática en GitHub Pages.
2. **IndexedDB para fotos:** más robusto para muchos archivos, pero considerablemente más complejo para el objetivo de aprendizaje de esta primera migración. Queda documentado como evolución natural.
3. **Datos hardcodeados en cada pantalla:** impide que el cumplimiento y los estados reflejen los cambios del usuario.

## Consecuencias

- La demo funciona completa sin red y se puede resetear borrando los datos del sitio o desde “Ayuda”.
- El tamaño de las fotos queda acotado por la compresión; para un producto real se recomienda migrar evidencias a IndexedDB o a un backend.
- Las métricas del dashboard son siempre coherentes con los objetivos guardados.
