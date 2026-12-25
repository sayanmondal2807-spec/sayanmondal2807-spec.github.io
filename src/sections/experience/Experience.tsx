import { useScroll, useSpring } from 'motion/react';
import * as m from 'motion/react-m';
import { useRef } from 'react';
import { Icon } from '../../components/ui/Icon';
import { Reveal } from '../../components/ui/Reveal';
import { Section } from '../../components/ui/Section';
import { job } from '../../content/experience';
import styles from './Experience.module.css';

export function Experience() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: timelineRef, offset: ['start 0.75', 'end 0.6'] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  return (
    <Section id="experience" title="Experience" tinted>
      <div className={styles.layout}>
        <Reveal className={styles.role}>
          <h3 className={styles.title}>{job.title}</h3>
          <p className={styles.company}>{job.company}</p>
          <p>
            {job.dates}, {job.place.toLowerCase()}
          </p>
          <p>Promoted from {job.previousTitle}</p>
          <div className={styles.award}>
            <span className={styles.medal}>
              <Icon name="award" size={24} />
            </span>
            <div>
              <h4>{job.award.name}</h4>
              <p className={styles.period}>{job.award.period}</p>
              <p>{job.award.detail}</p>
              <a href={job.award.link} target="_blank" rel="noreferrer">
                See the award on LinkedIn
              </a>
            </div>
          </div>
        </Reveal>
        <div ref={timelineRef} className={styles.timeline}>
          <m.div className={styles.rail} style={{ scaleY: progress }} aria-hidden="true" />
          <ul>
            {job.highlights.map((highlight) => (
              <Reveal as="li" key={highlight.lead} className={styles.highlight}>
                <h4>{highlight.lead}</h4>
                <p>{highlight.detail}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
