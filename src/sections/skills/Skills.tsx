import { Reveal } from '../../components/ui/Reveal';
import { Section } from '../../components/ui/Section';
import { Stack } from '../../components/ui/Stack';
import { skillGroups } from '../../content/skills';
import styles from './Skills.module.css';

export function Skills() {
  return (
    <Section id="skills" title="Skills" tinted>
      <div className={styles.groups}>
        {skillGroups.map((group, index) => (
          <Reveal key={group.name} className={styles.group} index={index % 3}>
            <h3>{group.name}</h3>
            <Stack items={group.skills} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
