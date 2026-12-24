import { profile } from '../../content/profile';
import { Icon, type IconName } from './Icon';
import styles from './SocialLinks.module.css';

const links: { name: string; href: string; icon: IconName }[] = [
  { name: 'LinkedIn', href: profile.linkedin, icon: 'linkedin' },
  { name: 'GitHub', href: profile.github, icon: 'github' },
];

export function SocialLinks() {
  return (
    <ul className={styles.list}>
      {links.map((link) => (
        <li key={link.name}>
          <a className={styles.link} href={link.href} target="_blank" rel="noreferrer">
            <Icon name={link.icon} />
            {link.name}
          </a>
        </li>
      ))}
      <li>
        <a className={styles.link} href={`mailto:${profile.email}`}>
          <Icon name="mail" />
          Email
        </a>
      </li>
    </ul>
  );
}
