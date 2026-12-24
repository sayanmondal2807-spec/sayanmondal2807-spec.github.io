import { animate, useInView, useReducedMotion } from 'motion/react';
import { useEffect, useRef } from 'react';

const format = new Intl.NumberFormat('en-IN');

/** Counts up to a "more than" figure the first time it is seen, e.g. 1,000+. */
export function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!inView || reducedMotion || !node) return;
    const controls = animate(0, value, {
      duration: 1.6,
      delay: 0.5,
      ease: [0.2, 0.8, 0.2, 1],
      onUpdate: (latest) => {
        node.textContent = format.format(Math.round(latest));
      },
    });
    return () => controls.stop();
  }, [inView, reducedMotion, value]);

  return (
    <>
      <span ref={ref}>{format.format(value)}</span>+
    </>
  );
}
