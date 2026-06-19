import type { ChangeEvent } from 'react';
import styles from './Radio.module.css';

export type RadioOption = {
  value: string;
  label: string;
  description?: string;
};

type RadioProps = {
  name: string;
  legend: string;
  options: RadioOption[];
  value: string;
  onChange: (value: string, event: ChangeEvent<HTMLInputElement>) => void;
  helperText?: string;
  error?: string;
};

export function Radio({
  name,
  legend,
  options,
  value,
  onChange,
  helperText,
  error,
}: RadioProps) {
  const helperId = helperText ? `${name}-helper` : undefined;
  const errorId = error ? `${name}-error` : undefined;

  return (
    <fieldset
      className={styles.fieldset}
      aria-describedby={
        [helperId, errorId].filter(Boolean).join(' ') || undefined
      }
    >
      <legend className={styles.legend}>
        {legend}
      </legend>

      <div className={styles.options}>
        {options.map((option) => {
          const optionId = `${name}-${option.value}`;

          return (
            <label
              key={option.value}
              htmlFor={optionId}
              className={`${styles.option} ${
                value === option.value ? styles.checked : ''
              }`}
            >
              <input
                id={optionId}
                type="radio"
                name={name}
                value={option.value}
                checked={value === option.value}
                onChange={(event) =>
                  onChange(event.target.value, event)
                }
                className={styles.input}
              />

              <span className={styles.control} />

              <span className={styles.content}>
                <span className={styles.label}>
                  {option.label}
                </span>

                {option.description && (
                  <span className={styles.description}>
                    {option.description}
                  </span>
                )}
              </span>
            </label>
          );
        })}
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
    </fieldset>
  );
}