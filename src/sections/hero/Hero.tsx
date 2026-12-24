import photo from '../../assets/sayan-mondal.webp';
import button from '../../components/ui/Button.module.css';
import { Icon } from '../../components/ui/Icon';
import { Reveal } from '../../components/ui/Reveal';
import { SocialLinks } from '../../components/ui/SocialLinks';
import { profile } from '../../content/profile';
import styles from './Hero.module.css';

export function Hero() {
  return (
    <section id="top" className={styles.hero} aria-labelledby="name">
      <div className={styles.layout}>
        <Reveal>
          <h1 id="name" className={styles.name}>
            {profile.name}
          </h1>
          <p className={styles.title}>{profile.title}</p>
          <p className={styles.intro}>{profile.intro}</p>
          <div className={styles.actions}>
            <a className={button.primary} href="#projects">
              View my work
            </a>
            <a className={button.secondary} href={profile.resume} download>
              <Icon name="download" size={18} />
              Download resume
            </a>
          </div>
          <SocialLinks />
        </Reveal>

        <Reveal className={styles.photo} index={1}>
          <img
            src={photo}
            alt="Sayan Mondal in a navy shirt"
            width={720}
            height={900}
            fetchPriority="high"
          />
        </Reveal>

        <Reveal className={styles.factsRow} index={2}>
          <dl className={styles.facts}>
            {profile.facts.map((fact) => (
              <div key={fact.term}>
                <dt>{fact.term}</dt>
                <dd>{fact.detail}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
