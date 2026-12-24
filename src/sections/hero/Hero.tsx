import { useReducedMotion, useScroll, useTransform } from 'motion/react';
import * as m from 'motion/react-m';
import { useRef } from 'react';
import photo from '../../assets/sayan-mondal.webp';
import button from '../../components/ui/Button.module.css';
import { CountUp } from '../../components/ui/CountUp';
import { Icon } from '../../components/ui/Icon';
import { SocialLinks } from '../../components/ui/SocialLinks';
import { trackPointer } from '../../components/ui/trackPointer';
import { profile } from '../../content/profile';
import styles from './Hero.module.css';

const ease = [0.2, 0.8, 0.2, 1] as const;

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease },
});

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const photoY = useTransform(scrollYProgress, [0, 1], [0, reducedMotion ? 0 : 70]);

  return (
    <>
      <section
        id="top"
        ref={ref}
        className={styles.hero}
        onPointerMove={trackPointer}
        aria-labelledby="name"
      >
        <div className={styles.backdrop} aria-hidden="true" />
        <div className={styles.layout}>
          <div>
            <h1 id="name" className={styles.name}>
              {profile.name.split(' ').map((word, index) => (
                <span key={word}>
                  <span className={styles.mask}>
                    <m.span
                      initial={{ y: '110%' }}
                      animate={{ y: 0 }}
                      transition={{ duration: 0.95, delay: 0.1 + index * 0.1, ease }}
                    >
                      {word}
                    </m.span>
                  </span>{' '}
                </span>
              ))}
            </h1>
            <m.p className={styles.title} {...rise(0.35)}>
              {profile.title}
            </m.p>
            <m.p className={styles.intro} {...rise(0.45)}>
              {profile.intro}
            </m.p>
            <m.p className={styles.location} {...rise(0.55)}>
              <Icon name="pin" size={18} />
              {profile.location}
            </m.p>
            <m.div className={styles.actions} {...rise(0.65)}>
              <a className={button.light} href="#projects">
                View my work
                <Icon name="arrow" size={18} />
              </a>
              <a className={button.outline} href={profile.resume} download>
                <Icon name="download" size={18} />
                Download resume
              </a>
            </m.div>
            <m.div {...rise(0.75)}>
              <SocialLinks />
            </m.div>
          </div>

          <m.div className={styles.photo} style={{ y: photoY }}>
            <m.img
              src={photo}
              alt="Sayan Mondal in a navy shirt"
              width={720}
              height={900}
              fetchPriority="high"
              initial={{ clipPath: 'inset(100% 0% 0% 0% round 12px)', scale: 1.08 }}
              animate={{ clipPath: 'inset(0% 0% 0% 0% round 12px)', scale: 1 }}
              transition={{ duration: 1.2, delay: 0.2, ease }}
            />
          </m.div>
        </div>
      </section>

      <m.dl className={styles.stats} {...rise(0.7)}>
        {profile.stats.map((stat) => (
          <div key={stat.label}>
            <dt>{stat.label}</dt>
            <dd>
              <CountUp value={stat.value} />
            </dd>
          </div>
        ))}
      </m.dl>
    </>
  );
}
