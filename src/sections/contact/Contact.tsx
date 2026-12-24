import { useEffect, useState } from 'react';
import button from '../../components/ui/Button.module.css';
import { Icon } from '../../components/ui/Icon';
import { Reveal } from '../../components/ui/Reveal';
import { trackPointer } from '../../components/ui/trackPointer';
import { profile } from '../../content/profile';
import styles from './Contact.module.css';

type CopyState = 'idle' | 'copied' | 'failed';

const copyMessage: Record<CopyState, string> = {
  idle: '',
  copied: 'Email address copied',
  failed: 'Couldn’t copy. Select the address above instead',
};

export function Contact() {
  const [copyState, setCopyState] = useState<CopyState>('idle');

  useEffect(() => {
    if (copyState === 'idle') return;
    const timer = setTimeout(() => setCopyState('idle'), 3000);
    return () => clearTimeout(timer);
  }, [copyState]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopyState('copied');
    } catch {
      setCopyState('failed');
    }
  };

  return (
    <section
      id="contact"
      className={styles.contact}
      onPointerMove={trackPointer}
      aria-labelledby="contact-title"
    >
      <Reveal className={styles.inner}>
        <h2 id="contact-title">Let’s work together</h2>
        <p className={styles.intro}>
          I am open to relocating to Hyderabad or Bengaluru. Email is the best way to reach me.
        </p>
        <a className={styles.email} href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
        <div className={styles.actions}>
          <button type="button" className={button.light} onClick={copyEmail}>
            <Icon name={copyState === 'copied' ? 'check' : 'copy'} />
            Copy email address
          </button>
          <a className={button.outline} href={profile.resume} download>
            Download resume
            <Icon name="download" />
          </a>
        </div>
        <p className={styles.message} role="status">
          {copyMessage[copyState]}
        </p>
      </Reveal>
    </section>
  );
}
