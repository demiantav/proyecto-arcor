import type { ReactNode } from 'react';
import { cx } from '@/shared/lib/cx';
import styles from './StatusPill.module.css';

export type StatusTone = 'neutral' | 'warning' | 'success' | 'danger';

export interface StatusPillProps {
  tone: StatusTone;
  label: string;
  icon: ReactNode;
  onColor?: boolean;
  className?: string;
}

export function StatusPill({ tone, label, icon, onColor = false, className }: StatusPillProps) {
  return (
    <span
      className={cx(
        styles.pill,
        onColor ? styles.onColor : styles[tone],
        className,
      )}
    >
      {icon}
      <span>{label}</span>
    </span>
  );
}
