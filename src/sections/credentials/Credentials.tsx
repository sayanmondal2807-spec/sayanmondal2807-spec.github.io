import { useEffect, useRef, useState } from 'react';
import { Icon } from '../../components/ui/Icon';
import { Reveal } from '../../components/ui/Reveal';
import { Section } from '../../components/ui/Section';
import { certificates, degree, type Certificate } from '../../content/credentials';
import styles from './Credentials.module.css';

export function Credentials() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [shown, setShown] = useState<Certificate | null>(null);

  useEffect(() => {
    if (shown) dialogRef.current?.showModal();
  }, [shown]);

  return (
    <Section id="education" title="Education and certificates">
      <ul className={styles.grid}>
        <Reveal as="li">
          <div className={styles.degree}>
            <h3>{degree.title}</h3>
            <p>{degree.school}</p>
            <p>{degree.dates}</p>
            <p className={styles.grade}>CGPA: {degree.grade}</p>
          </div>
        </Reveal>
        {certificates.map((certificate, index) => (
          <Reveal as="li" key={certificate.title} index={(index + 1) % 3}>
            <button
              type="button"
              className={styles.certificate}
              onClick={() => setShown(certificate)}
            >
              <span className={styles.thumb}>
                <img
                  src={certificate.image}
                  alt=""
                  width={1100}
                  height={certificate.height}
                  loading="lazy"
                />
              </span>
              <span className={styles.caption}>
                <strong>{certificate.title}</strong>
                <span className={styles.issuer}>
                  {certificate.issuer}, {certificate.date}
                </span>
              </span>
              <span className="visually-hidden">View certificate</span>
            </button>
          </Reveal>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        className={styles.dialog}
        aria-label={shown ? `${shown.title} certificate` : undefined}
        onClose={() => setShown(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        {shown && (
          <>
            <button
              type="button"
              className={styles.close}
              aria-label="Close certificate"
              onClick={() => dialogRef.current?.close()}
            >
              <Icon name="close" size={24} />
            </button>
            <img
              src={shown.image}
              alt={`${shown.title} certificate from ${shown.issuer}, awarded to Sayan Mondal`}
              width={1100}
              height={shown.height}
            />
          </>
        )}
      </dialog>
    </Section>
  );
}
