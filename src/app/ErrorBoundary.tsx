import { Component, type ErrorInfo, type ReactNode } from 'react';
import { AppLogo } from '@/shared/ui/AppLogo/AppLogo';
import { Button } from '@/shared/ui/Button/Button';
import styles from './ErrorBoundary.module.css';

export interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('Error de render en Ruta Arcor:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className={styles.page}>
          <section className={styles.card} aria-labelledby="error-title">
            <AppLogo className={styles.logo} />
            <h1 id="error-title" className={styles.title}>
              Algo no salió como esperábamos
            </h1>
            <p className={styles.text}>
              Ocurrió un error inesperado en la aplicación. Podés recargar la demo para volver a
              intentarlo; los datos guardados en este navegador se conservan.
            </p>
            <Button onClick={() => window.location.assign(import.meta.env.BASE_URL)} fullWidth>
              Recargar la aplicación
            </Button>
          </section>
        </div>
      );
    }

    return this.props.children;
  }
}
