import type { ReactNode } from 'react';
import styles from './Toast.module.css';

type ToastVariant = 'success' | 'error' | 'warning' | 'info';

type ToastProps = {
  title?: string;
  children: ReactNode;
  variant?: ToastVariant;
  onClose?: () => void;
};

export function Toast({
  title,
  children,
  variant = 'info',
  onClose,
}: ToastProps) {
  return (
    <div
      className={`${styles.toast} ${styles[variant]}`}
      role="status"
      aria-live="polite"
    >
      <div className={styles.content}>
        {title && (
          <strong className={styles.title}>
            {title}
          </strong>
        )}

        <div className={styles.message}>
          {children}
        </div>
      </div>

      {onClose && (
        <button
          type="button"
          className={styles.closeButton}
          onClick={onClose}
          aria-label="Close notification"
        >
          ×
        </button>
      )}
    </div>
  );
}