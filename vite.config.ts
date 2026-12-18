import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath, URL } from 'node:url';
import react from '@vitejs/plugin-react';
import type { Plugin } from 'vite';
import { defineConfig } from 'vitest/config';

function githubPagesFallback(base: string): Plugin {
  let outDir = 'dist';

  return {
    name: 'ruta-arcor-github-pages-fallback',
    apply: 'build',
    configResolved(config) {
      outDir = config.build.outDir;
    },
    closeBundle() {
      const normalizedBase = base.endsWith('/') ? base : `${base}/`;
      const html = `<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Ruta Arcor</title>
    <script>
      (function () {
        var BASE_PATH = ${JSON.stringify(normalizedBase)};
        var baseWithoutSlash = BASE_PATH.replace(/\\/$/, '');
        var path = window.location.pathname;
        var rest = path.indexOf(baseWithoutSlash) === 0 ? path.slice(baseWithoutSlash.length) : path;
        var redirect = (rest || '/') + window.location.search + window.location.hash;
        window.location.replace(BASE_PATH + '?redirect=' + encodeURIComponent(redirect));
      })();
    </script>
  </head>
  <body>
    <p>Redirigiendo a Ruta Arcor…</p>
  </body>
</html>
`;
      writeFileSync(resolve(outDir, '404.html'), html, 'utf8');
    },
  };
}

export default defineConfig(({ mode }) => {
  const base = process.env.VITE_BASE_PATH ?? (mode === 'production' ? '/proyecto-arcor/' : '/');

  return {
    base,
    plugins: [react(), githubPagesFallback(base)],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
    test: {
      environment: 'jsdom',
      setupFiles: './src/test/setup.ts',
      exclude: ['tests/e2e/**', 'node_modules/**', 'dist/**', 'legacy/**'],
      css: true,
    },
  };
});
