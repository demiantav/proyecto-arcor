import type { ReactNode } from 'react';
import { cx } from '@/shared/lib/cx';
import { AppHeader } from './AppHeader';
import styles from './Screen.module.css';

export interface ScreenProps {
  fallbackTo: string;
  children: ReactNode;
  wide?: boolean;
}

export function Screen({ fallbackTo, children, wide = false }: ScreenProps) {
  return (
    <div className={cx(styles.screen, 'page-enter')}>
      <AppHeader fallbackTo={fallbackTo} />
      <div className={cx(styles.content, wide && styles.wide)}>{children}</div>
    </div>
  );
}
