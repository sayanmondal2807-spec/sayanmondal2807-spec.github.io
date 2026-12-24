import * as m from 'motion/react-m';
import type { ReactNode } from 'react';
import styles from './Section.module.css';

interface SectionProps {
  id: string;
  title: string;
  /** Sets the section on a pale background, to separate it from its neighbours. */
  tinted?: boolean;
  children: ReactNode;
}

const ease = [0.2, 0.8, 0.2, 1] as const;

export function Section({ id, title, tinted, children }: SectionProps) {
  return (
    <section
      id={id}
      className={styles.section}
      data-tinted={tinted}
      aria-labelledby={`${id}-title`}
    >
      <div className={styles.inner}>
        <m.div
          className={styles.header}
          initial="hidden"
          whileInView="shown"
          viewport={{ once: true, margin: '0px 0px -10% 0px' }}
        >
          <h2 id={`${id}-title`} className={styles.title}>
            <m.span
              variants={{ hidden: { y: '110%' }, shown: { y: 0 } }}
              transition={{ duration: 0.8, ease }}
            >
              {title}
            </m.span>
          </h2>
          <m.div
            className={styles.rule}
            aria-hidden="true"
            variants={{ hidden: { scaleX: 0 }, shown: { scaleX: 1 } }}
            transition={{ duration: 1.1, delay: 0.15, ease }}
          />
        </m.div>
        {children}
      </div>
    </section>
  );
}
