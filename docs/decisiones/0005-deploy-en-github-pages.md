# ADR 0005 — Build estático preparado para GitHub Pages

- **Estado:** aceptada
- **Fecha:** 2026-12-17

## Contexto

El autor definió que el deploy será en GitHub Pages y que se encargará personalmente de publicarlo. El repositorio se llama `proyecto-arcor`, por lo que en GitHub Pages vive bajo `/proyecto-arcor/`. Una SPA necesita que los assets se resuelvan bajo ese subpath y que las rutas profundas no devuelvan 404.

## Decisión

- El build de producción usa `base: '/proyecto-arcor/'` por defecto, configurable con la variable de entorno `VITE_BASE_PATH`. En desarrollo se usa `/`.
- El router (`createBrowserRouter`) recibe su `basename` desde `import.meta.env.BASE_URL`, por lo que funciona tanto en local como en el subpath de Pages.
- Un plugin de Vite genera `dist/404.html` en cada build usando la misma variable `base` del proyecto: redirige la ruta profunda a `index.html?redirect=...` conservando path, query y hash. `src/main.tsx` restaura la URL antes de montar React. No hay que editar el fallback a mano si cambia la base.
- El deploy se hace con `.github/workflows/deploy.yml`: en cada push a `main` (o ejecución manual) corre `npm ci`, lint, tests y build, sube `dist/` con `actions/upload-pages-artifact` y publica con `actions/deploy-pages`. Requiere configurar una única vez **Settings → Pages → Source: GitHub Actions**.
- El workflow obtiene la base con `actions/configure-pages` y la pasa como `VITE_BASE_PATH` al build; si cambia el nombre del repositorio o se usa un dominio propio, no hay que editar archivos del proyecto.

## Alternativas consideradas

1. **HashRouter:** evita el fallback, pero produce URLs con `#` poco presentables en portfolio.
2. **Vercel/Netlify:** no fue el destino elegido.
3. **No configurar `base`:** los assets darían 404 en el subpath de GitHub Pages.

## Consecuencias

- Si el repositorio cambia de nombre o se usa un dominio propio, alcanza con ajustar `VITE_BASE_PATH`: el `base` de Vite, el router y el `404.html` generado se actualizan juntos.
- Las rutas internas deben ser siempre relativas al router, nunca URLs absolutas al dominio.
