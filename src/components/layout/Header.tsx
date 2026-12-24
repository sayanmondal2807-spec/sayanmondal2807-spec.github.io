import { useMotionValueEvent, useScroll } from 'motion/react';
import * as m from 'motion/react-m';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { navigation, profile } from '../../content/profile';
import { useActiveSection } from '../../hooks/useActiveSection';
import { Icon } from '../ui/Icon';
import styles from './Header.module.css';

const sectionIds = navigation.map((item) => item.id);

export function Header() {
  const active = useActiveSection(sectionIds);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();
  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 24));
  const listRef = useRef<HTMLUListElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Slide the indicator under the current section's link.
  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;

    const place = () => {
      const link = list.querySelector<HTMLElement>('[aria-current]');
      list.style.setProperty('--indicator', link ? '1' : '0');
      if (!link) return;
      list.style.setProperty('--x', `${link.offsetLeft}px`);
      list.style.setProperty('--w', `${link.offsetWidth}`);
    };
    place();
    const observer = new ResizeObserver(place);
    observer.observe(list);
    return () => observer.disconnect();
  }, [active]);

  useEffect(() => {
    if (!menuOpen) return;
    const desktop = window.matchMedia('(min-width: 60rem)');
    const close = () => setMenuOpen(false);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      close();
      toggleRef.current?.focus();
    };
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);
    desktop.addEventListener('change', close);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKeyDown);
      desktop.removeEventListener('change', close);
    };
  }, [menuOpen]);

  return (
    <header className={styles.header} data-open={menuOpen} data-solid={scrolled || menuOpen}>
      <a className={styles.skip} href="#main">
        Skip to content
      </a>
      <div className={styles.bar}>
        <a className={styles.name} href="#top" onClick={() => setMenuOpen(false)}>
          {profile.name}
        </a>
        <button
          ref={toggleRef}
          type="button"
          className={styles.toggle}
          aria-expanded={menuOpen}
          aria-controls="site-menu"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <Icon name={menuOpen ? 'close' : 'menu'} size={24} />
        </button>
        <nav id="site-menu" className={styles.nav} aria-label="Main">
          <ul ref={listRef} className={styles.list}>
            {navigation.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={styles.link}
                  aria-current={active === item.id ? 'location' : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a className={styles.resume} href={profile.resume} download>
            Resume
          </a>
        </nav>
      </div>
      <m.div className={styles.progress} style={{ scaleX: scrollYProgress }} aria-hidden="true" />
    </header>
  );
}
