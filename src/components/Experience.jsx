import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import styles from '../styles/Experience.module.css';

function Experience({ items }) {
  return (
    <section id="experience" className={styles.experience}>
      <Reveal>
        <SectionHeading
          eyebrow="Experience"
          title="A timeline of product work, growth, and education."
          description="A mix of hands-on development, collaboration with design and product teams, and continuous learning through real-world delivery."
        />
      </Reveal>

      <div className={styles.timeline}>
        {items.map((item) => (
          <Reveal key={`${item.title}-${item.period}`} className={styles.item}>
            <div className={styles.marker} aria-hidden="true" />
            <div className={styles.content}>
              <span className={styles.period}>{item.period}</span>
              <div className={styles.titleRow}>
                <h3>{item.title}</h3>
                <h4>{item.organization}</h4>
              </div>
              <p>{item.description}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export default Experience;
