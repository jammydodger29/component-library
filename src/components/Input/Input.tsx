import type {
  ChangeEvent,
  InputHTMLAttributes,
  ReactNode,
} from 'react';
import { useId } from 'react';
import styles from './Input.module.css';

type InputAccessibleNameProps =
  | {
      label: string;
      'aria-label'?: string;
      'aria-labelledby'?: string;
    }
  | {
      label?: undefined;
      'aria-label': string;
      'aria-labelledby'?: string;
    }
  | {
      label?: undefined;
      'aria-label'?: string;
      'aria-labelledby': string;
    };

type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'aria-label' | 'aria-labelledby'> & InputAccessibleNameProps & {
  error?: string;
  helperText?: string;
  leftIcon?: ReactNode;
  numeric?: boolean;
};

export function Input({
  label,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledBy,
  error,
  helperText,
  leftIcon,
  numeric = false,
  id,
  name,
  type,
  inputMode,
  pattern,
  onChange,
  className = '',
  ...props
}: InputProps) {
  const generatedId = useId().replace(/:/g, '');
  const inputId = id ?? name ?? `input-${generatedId}`;
  const helperId = helperText ? `${inputId}-helper` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  const enforceNumeric = numeric || type === 'number';
  const resolvedInputMode = enforceNumeric
    ? (inputMode ?? 'numeric')
    : inputMode;
  const resolvedPattern = enforceNumeric
    ? (pattern ?? '[0-9]*')
    : pattern;

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (enforceNumeric) {
      const digitsOnly = event.target.value.replace(/\D+/g, '');

      if (event.target.value !== digitsOnly) {
        event.target.value = digitsOnly;
      }
    }

    onChange?.(event);
  };

  return (
    <div className={styles.field}>
      {label && (
        <label
          htmlFor={inputId}
          className={styles.label}
        >
          {label}
        </label>
      )}

      <div className={styles.inputWrapper}>
        {leftIcon && (
          <span className={styles.leftIcon}>
            {leftIcon}
          </span>
        )}

        <input
          id={inputId}
          name={name}
          type={type}
          className={`${styles.input} ${
            leftIcon ? styles.hasLeftIcon : ''
          } ${error ? styles.inputError : ''} ${className}`}
          inputMode={resolvedInputMode}
          pattern={resolvedPattern}
          onChange={handleChange}
          aria-invalid={error ? true : undefined}
          aria-label={ariaLabel}
          aria-labelledby={ariaLabelledBy}
          aria-describedby={
            [helperId, errorId].filter(Boolean).join(' ') || undefined
          }
          {...props}
        />
      </div>

      {helperText && !error && (
        <p
          id={helperId}
          className={styles.helperText}
        >
          {helperText}
        </p>
      )}

      {error && (
        <p
          id={errorId}
          className={styles.errorText}
        >
          {error}
        </p>
      )}
    </div>
  );
}