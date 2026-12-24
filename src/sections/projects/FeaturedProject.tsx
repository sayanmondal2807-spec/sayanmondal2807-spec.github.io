import type { ReactNode } from 'react';
import { Reveal } from '../../components/ui/Reveal';
import { Stack } from '../../components/ui/Stack';
import type { Project } from '../../content/projects';
import styles from './FeaturedProject.module.css';

interface FeaturedProjectProps {
  project: Project;
  /** Says what the demo shows and how to use it. */
  caption: string;
  children: ReactNode;
}

export function FeaturedProject({ project, caption, children }: FeaturedProjectProps) {
  return (
    <Reveal className={styles.project}>
      <Reveal className={styles.copy} index={1}>
        <h3>{project.name}</h3>
        <p>{project.summary}</p>
        <ul className={styles.points}>
          {project.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
        <Stack items={project.stack} />
      </Reveal>
      <figure className={styles.demo}>
        <Reveal index={3}>{children}</Reveal>
        <figcaption>{caption}</figcaption>
      </figure>
    </Reveal>
  );
}
