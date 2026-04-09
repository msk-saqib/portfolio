import Reveal from './Reveal';
import styles from '../styles/Hero.module.css';

function Hero({ hero }) {
  return (
    <section id="home" className={styles.hero}>
      <Reveal className={styles.content}>
        <p className={styles.kicker}>Available for freelance and full-time roles</p>
        <h1>
          {hero.name}
          <span>{hero.title}</span>
        </h1>
        <p className={styles.tagline}>{hero.tagline}</p>
        <div className={styles.actions}>
          <a href="#projects" className={styles.primaryButton}>
            View Projects
          </a>
          <a href="#contact" className={styles.secondaryButton}>
            Contact Me
          </a>
        </div>
      </Reveal>

      <Reveal className={styles.panel}>
        <div className={styles.orbit} aria-hidden="true" />
        <div className={styles.panelCard}>
          <p className={styles.panelLabel}>What I focus on</p>
          <ul>
            <li>Robust full stack apps</li>
            <li>Accessible design systems</li>
            <li>Fast, scalable developer workflows</li>
          </ul>
        </div>
        <div className={styles.statsGrid}>
          {hero.stats.map((stat) => (
            <article key={stat.label} className={styles.statCard}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </article>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

export default Hero;
