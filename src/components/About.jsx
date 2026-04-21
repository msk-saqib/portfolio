import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import styles from '../styles/About.module.css';

function About({ about }) {
  return (
    <section id="about" className={styles.about}>
      <Reveal>
        <SectionHeading
          eyebrow="About"
          title="Building products that feel sharp, useful, and reliable."
          description={about.intro}
        />
      </Reveal>

      <div className={styles.grid}>
        <Reveal className={styles.card}>
          <p className={styles.cardEyebrow}>Approach</p>
          <h3>Experience Snapshot</h3>
          <div className={styles.list}>
            {about.highlights.map((highlight) => (
              <p key={highlight}>{highlight}</p>
            ))}
          </div>
        </Reveal>

        <Reveal className={styles.card}>
          <p className={styles.cardEyebrow}>Toolkit</p>
          <h3>Core Technologies</h3>
          <div className={styles.techGrid}>
            {about.technologies.map((technology) => (
              <span key={technology}>{technology}</span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default About;
