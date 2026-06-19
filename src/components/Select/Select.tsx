import type {
  SelectHTMLAttributes,
} from 'react';
import { useId } from 'react';
import styles from './Select.module.css';

export type SelectOption = {
  value: string | number;
  label: string;
};

type SelectAccessibleNameProps =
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

type SelectProps = Omit<SelectHTMLAttributes<HTMLSelectElement>, 'aria-label' | 'aria-labelledby'> & SelectAccessibleNameProps & {
  helperText?: string;
  error?: string;
  options: SelectOption[];
  placeholder?: string;
};

export function Select({
  label,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledBy,
  helperText,
  error,
  options,
  placeholder,
  id,
  name,
  className = '',
  ...props
}: SelectProps) {
  const generatedId = useId().replace(/:/g, '');
  const inputId = id ?? name ?? `select-${generatedId}`;

  const helperId = helperText
    ? `${inputId}-helper`
    : undefined;

  const errorId = error
    ? `${inputId}-error`
    : undefined;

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

      <div className={styles.wrapper}>
        <select
          id={inputId}
          name={name}
          className={`${styles.select}
            ${error ? styles.error : ''}
            ${className}`}
          aria-invalid={error ? true : undefined}
          aria-label={ariaLabel}
          aria-labelledby={ariaLabelledBy}
          aria-describedby={
            [helperId, errorId]
              .filter(Boolean)
              .join(' ') || undefined
          }
          {...props}
        >
          {placeholder && (
            <option value="">
              {placeholder}
            </option>
          )}

          {options.map((option) => (
            <option
              key={option.value}
              value={option.value}
            >
              {option.label}
            </option>
          ))}
        </select>

        <span
          className={styles.chevron}
          aria-hidden="true"
        >
          ▼
        </span>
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