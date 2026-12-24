import { Reveal } from '../../components/ui/Reveal';
import { Section } from '../../components/ui/Section';
import { job } from '../../content/experience';
import styles from './Experience.module.css';

export function Experience() {
  return (
    <Section id="experience" title="Experience">
      <div className={styles.layout}>
        <Reveal>
          <h3 className={styles.title}>{job.title}</h3>
          <p className={styles.company}>{job.company}</p>
          <p>
            {job.dates}, {job.place.toLowerCase()}
          </p>
          <p>Promoted from {job.previousTitle}</p>
        </Reveal>
        <ul className={styles.timeline}>
          {job.highlights.map((highlight, index) => (
            <Reveal as="li" key={highlight.lead} className={styles.highlight} index={index}>
              <h4>{highlight.lead}</h4>
              <p>{highlight.detail}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  );
}
