import { ArrowLeft, House } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { AppLogo } from '@/shared/ui/AppLogo/AppLogo';
import styles from './AppHeader.module.css';

export interface AppHeaderProps {
  fallbackTo: string;
}

export function AppHeader({ fallbackTo }: AppHeaderProps) {
  const navigate = useNavigate();

  function handleBack() {
    const historyState = window.history.state as { idx?: unknown } | null;
    const historyIndex = typeof historyState?.idx === 'number' ? historyState.idx : 0;

    if (historyIndex > 0) {
      navigate(-1);
      return;
    }

    navigate(fallbackTo);
  }

  return (
    <header className={styles.header}>
      <button type="button" className={styles.iconButton} onClick={handleBack} aria-label="Volver">
        <ArrowLeft size={20} aria-hidden="true" />
      </button>

      <div className={styles.brand}>
        <AppLogo className={styles.logo} />
      </div>

      <Link to="/inicio" className={styles.iconButton} aria-label="Ir al inicio">
        <House size={20} aria-hidden="true" />
      </Link>
    </header>
  );
}
