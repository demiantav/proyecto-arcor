import type { ReactNode } from 'react';
import { CircleAlert } from 'lucide-react';
import { cx } from '@/shared/lib/cx';
import styles from './TextField.module.css';

export interface TextFieldAction {
  label: string;
  icon: ReactNode;
  onClick: () => void;
}

export interface TextFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: 'text' | 'email' | 'password' | 'search';
  placeholder?: string;
  autoComplete?: string;
  error?: string | null;
  helpText?: string;
  required?: boolean;
  disabled?: boolean;
  trailingAction?: TextFieldAction;
}

export function TextField({
  id,
  label,
  value,
  onChange,
  type = 'text',
  placeholder,
  autoComplete,
  error,
  helpText,
  required = false,
  disabled = false,
  trailingAction,
}: TextFieldProps) {
  const helpId = helpText ? `${id}-help` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [helpId, errorId].filter(Boolean).join(' ') || undefined;

  return (
    <div className={cx(styles.field, error && styles.hasError)}>
      <label htmlFor={id} className={styles.label}>
        {label}
        {required ? <span className={styles.required}> *</span> : null}
      </label>

      {helpText ? (
        <p id={helpId} className={styles.help}>
          {helpText}
        </p>
      ) : null}

      <div className={styles.control}>
        <input
          id={id}
          name={id}
          type={type}
          className={cx(styles.input, trailingAction && styles.withAction)}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          autoComplete={autoComplete}
          required={required}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
        />

        {trailingAction ? (
          <button
            type="button"
            className={styles.action}
            onClick={trailingAction.onClick}
            aria-label={trailingAction.label}
            disabled={disabled}
          >
            {trailingAction.icon}
          </button>
        ) : null}
      </div>

      {error ? (
        <p id={errorId} className={styles.error} role="alert">
          <CircleAlert size={15} aria-hidden="true" />
          <span>{error}</span>
        </p>
      ) : null}
    </div>
  );
}
