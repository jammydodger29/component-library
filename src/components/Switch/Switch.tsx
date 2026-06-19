import type { ChangeEvent } from 'react';
import styles from './Switch.module.css';

type SwitchProps = {
  id: string;
  label?: string;
  checked: boolean;
  onChange: (checked: boolean, event: ChangeEvent<HTMLInputElement>) => void;
  description?: string;
  disabled?: boolean;
  boxed?: boolean;
};

export function Switch({
  id,
  label,
  checked,
  onChange,
  description,
  disabled = false,
  boxed = true,
}: SwitchProps) {
  return (
    <label
      htmlFor={id}
      className={`${styles.switch} ${boxed ? '' : styles.unboxed} ${disabled ? styles.disabled : ''}`}
    >
      <span className={styles.content}>
        {label && (
          <span className={styles.label}>
            {label}
          </span>
        )}

        {description && (
          <span className={styles.description}>
            {description}
          </span>
        )}
      </span>

      <span className={styles.control}>
        <input
          id={id}
          type="checkbox"
          role="switch"
          aria-label={label ?? description ?? 'Toggle switch'}
          checked={checked}
          disabled={disabled}
          onChange={(event) =>
            onChange(event.target.checked, event)
          }
          className={styles.input}
        />

        <span className={styles.track}>
          <span className={styles.thumb} />
        </span>
      </span>
    </label>
  );
}