import Reveal from './Reveal';
import styles from '../styles/Hero.module.css';

function Hero({ hero, projects, socialLinks }) {
  const featuredProjects = projects.slice(0, 3);
  const featuredLinks = socialLinks.filter((link) => link.label !== 'Email');

  return (
    <section id="home" className={styles.hero}>
      <Reveal className={styles.content}>
        <p className={styles.kicker}>Portfolio / Full Stack Engineer</p>
        <h1>
          {hero.name}
          <span>{hero.title}</span>
        </h1>
        <p className={styles.tagline}>{hero.tagline}</p>
        <div className={styles.availability}>
          <span className={styles.availabilityDot} aria-hidden="true" />
          Available for product teams, freelance builds, and long-term UI work
        </div>
        <div className={styles.introMeta}>
          <span>Based in Pakistan</span>
          <span>Open to remote product teams</span>
          <span>Frontend systems + backend delivery</span>
        </div>
        <div className={styles.actions}>
          <a href="#projects" className={styles.primaryButton}>
            View Projects
          </a>
          <a href="#contact" className={styles.secondaryButton}>
            Contact Me
          </a>
        </div>
        <div className={styles.linkRow}>
          {featuredLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className={styles.inlineLink}
            >
              {link.label}
            </a>
          ))}
        </div>
      </Reveal>

      <Reveal className={styles.panel}>
        <div className={styles.panelCard}>
          <div className={styles.panelHeader}>
            <p className={styles.panelLabel}>Selected Launches</p>
            <span className={styles.panelBadge}>2026</span>
          </div>
          <h2>Shipping product-quality interfaces with backend depth.</h2>
          <p className={styles.panelCopy}>
            I work where interaction design, frontend systems, and practical
            engineering meet, so products feel elegant without becoming fragile.
          </p>
          <div className={styles.projectList}>
            {featuredProjects.map((project) => (
              <article key={project.title} className={styles.projectItem}>
                <div>
                  <p>{project.category}</p>
                  <h3>{project.title}</h3>
                </div>
                <span>{project.year}</span>
              </article>
            ))}
          </div>
        </div>
        <div className={styles.statsGrid}>
          {hero.stats.map((stat) => (
            <article key={stat.label} className={styles.statCard}>
              <p>{stat.label}</p>
              <strong>{stat.value}</strong>
            </article>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

export default Hero;
