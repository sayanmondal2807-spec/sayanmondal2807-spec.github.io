import type { PointerEvent } from 'react';

/** Exposes the pointer position to CSS as --px and --py, for soft highlights. */
export function trackPointer({ currentTarget, clientX, clientY }: PointerEvent<HTMLElement>) {
  const { left, top } = currentTarget.getBoundingClientRect();
  currentTarget.style.setProperty('--px', `${clientX - left}px`);
  currentTarget.style.setProperty('--py', `${clientY - top}px`);
}
