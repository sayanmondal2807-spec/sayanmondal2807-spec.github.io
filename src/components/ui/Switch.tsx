import styles from './Switch.module.css';

interface SwitchProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  /** Says what the current state is, e.g. "On". Hidden from screen readers, which announce it anyway. */
  stateText?: string;
}

export function Switch({ label, checked, onChange, stateText }: SwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      className={styles.switch}
      onClick={() => onChange(!checked)}
    >
      <span className={styles.label}>{label}</span>
      {stateText && (
        <span className={styles.state} aria-hidden="true">
          {stateText}
        </span>
      )}
      <span className={styles.track} aria-hidden="true">
        <span className={styles.thumb} />
      </span>
    </button>
  );
}
