import { Reveal } from '../../components/ui/Reveal';
import { Section } from '../../components/ui/Section';
import { Stack } from '../../components/ui/Stack';
import { trackPointer } from '../../components/ui/trackPointer';
import { profile } from '../../content/profile';
import { oqsha, otherProjects, practiceBuilds } from '../../content/projects';
import { FormRulesDemo } from './demos/FormRulesDemo';
import { SyncDemo } from './demos/SyncDemo';
import { FeaturedProject } from './FeaturedProject';
import styles from './Projects.module.css';

export function Projects() {
  return (
    <Section id="projects" title="Projects">
      <div className={styles.featured}>
        <FeaturedProject
          project={oqsha.portal}
          caption="Simplified demo of configurable form rules. Change a setting to see the form update."
        >
          <FormRulesDemo />
        </FeaturedProject>
        <FeaturedProject
          project={oqsha.mobile}
          caption="Simplified demo of offline support. Switch the network off, file a record, then switch it on."
        >
          <SyncDemo />
        </FeaturedProject>
      </div>

      <ul className={styles.others}>
        {otherProjects.map((project, index) => (
          <Reveal as="li" key={project.id} index={index % 3}>
            <div className={styles.card} onPointerMove={trackPointer}>
              <h3>{project.name}</h3>
              <p>{project.summary}</p>
              <Stack items={project.stack} />
            </div>
          </Reveal>
        ))}
      </ul>

      <Reveal className={styles.practice}>
        <h3>Early React practice projects on GitHub</h3>
        <ul>
          {practiceBuilds.map((build) => (
            <li key={build.repo}>
              <a href={`${profile.github}/${build.repo}`} target="_blank" rel="noreferrer">
                {build.name}
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
