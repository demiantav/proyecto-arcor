import type { ReactNode } from 'react';
import { cx } from '@/shared/lib/cx';
import styles from './SurfaceCard.module.css';

export interface SurfaceCardProps {
  children: ReactNode;
  tone?: 'glass' | 'light';
  className?: string;
}

export function SurfaceCard({ children, tone = 'glass', className }: SurfaceCardProps) {
  return <section className={cx(styles.card, styles[tone], className)}>{children}</section>;
}
