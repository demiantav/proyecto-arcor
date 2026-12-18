import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/roboto';
import '@/shared/styles/tokens.css';
import '@/shared/styles/base.css';
import { App } from '@/app/App';

function restoreRedirectPath(): void {
  const params = new URLSearchParams(window.location.search);
  const redirect = params.get('redirect');

  if (!redirect) {
    return;
  }

  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const safePath = redirect.startsWith('/') ? redirect : '/';
  window.history.replaceState(null, '', `${base}${safePath}`);
}

restoreRedirectPath();

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('No se encontró el elemento #root para montar la aplicación.');
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
