import styles from './Stack.module.css';

export function Stack({ items }: { items: string[] }) {
  return (
    <ul className={styles.stack} aria-label="Technologies">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
