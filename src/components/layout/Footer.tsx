import { profile } from '../../content/profile';
import { Icon } from '../ui/Icon';
import { SocialLinks } from '../ui/SocialLinks';
import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <p>
        © {new Date().getFullYear()} {profile.name}
      </p>
      <SocialLinks />
      <a className={styles.top} href="#top">
        Back to top
        <Icon name="up" />
      </a>
    </footer>
  );
}
