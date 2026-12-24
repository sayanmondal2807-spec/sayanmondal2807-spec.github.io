import * as m from 'motion/react-m';
import type { ReactNode } from 'react';

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Position within a group, used to stagger siblings. */
  index?: number;
  as?: 'div' | 'li';
}

/** Settles content into place the first time it scrolls into view. */
export function Reveal({ children, className, index = 0, as = 'div' }: RevealProps) {
  const Tag = m[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.45, delay: index * 0.05, ease: [0.2, 0.8, 0.2, 1] }}
    >
      {children}
    </Tag>
  );
}
