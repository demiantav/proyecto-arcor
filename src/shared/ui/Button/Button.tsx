import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { LoaderCircle } from 'lucide-react';
import { cx } from '@/shared/lib/cx';
import styles from './Button.module.css';

export type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost';

export interface ButtonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  type?: 'button' | 'submit';
  onClick?: () => void;
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  className?: string;
  icon?: ReactNode;
}

export interface ButtonLinkProps {
  children: ReactNode;
  to: string;
  variant?: ButtonVariant;
  fullWidth?: boolean;
  className?: string;
  icon?: ReactNode;
}

function buttonClassName(variant: ButtonVariant, fullWidth: boolean, className?: string): string {
  return cx(styles.button, styles[variant], fullWidth && styles.fullWidth, className);
}

export function Button({
  children,
  variant = 'primary',
  type = 'button',
  onClick,
  disabled = false,
  loading = false,
  fullWidth = false,
  className,
  icon,
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonClassName(variant, fullWidth, className)}
      onClick={onClick}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
    >
      {loading ? (
        <LoaderCircle className={styles.spinner} size={18} aria-hidden="true" />
      ) : (
        icon
      )}
      <span>{children}</span>
    </button>
  );
}

export function ButtonLink({
  children,
  to,
  variant = 'primary',
  fullWidth = false,
  className,
  icon,
}: ButtonLinkProps) {
  return (
    <Link to={to} className={buttonClassName(variant, fullWidth, className)}>
      {icon}
      <span>{children}</span>
    </Link>
  );
}
