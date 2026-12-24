import { Reveal } from '../../components/ui/Reveal';
import { Section } from '../../components/ui/Section';
import { profile } from '../../content/profile';
import styles from './About.module.css';

export function About() {
  return (
    <Section id="about" title="About">
      <Reveal className={styles.text}>
        {profile.about.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </Reveal>
    </Section>
  );
}
