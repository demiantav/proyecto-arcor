import { CircleAlert } from 'lucide-react';
import { cx } from '@/shared/lib/cx';
import styles from './TextField.module.css';

export interface TextAreaFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  error?: string | null;
  helpText?: string;
  rows?: number;
  required?: boolean;
  disabled?: boolean;
}

export function TextAreaField({
  id,
  label,
  value,
  onChange,
  placeholder,
  error,
  helpText,
  rows = 3,
  required = false,
  disabled = false,
}: TextAreaFieldProps) {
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

      <textarea
        id={id}
        name={id}
        className={cx(styles.input, styles.textarea)}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        rows={rows}
        required={required}
        disabled={disabled}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
      />

      {error ? (
        <p id={errorId} className={styles.error} role="alert">
          <CircleAlert size={15} aria-hidden="true" />
          <span>{error}</span>
        </p>
      ) : null}
    </div>
  );
}
