import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import styles from '../styles/Projects.module.css';

function Projects({ projects }) {
  return (
    <section id="projects" className={styles.projects}>
      <Reveal>
        <SectionHeading
          eyebrow="Projects"
          title="Selected work across product, platform, and ecommerce experiences."
          description="A few examples that show how I approach frontend polish, backend architecture, and product delivery."
        />
      </Reveal>

      <div className={styles.grid}>
        {projects.map((project) => (
          <Reveal key={project.title} className={styles.card}>
            <div className={styles.cardTop}>
              <p className={styles.projectType}>Featured Build</p>
              <h3>{project.title}</h3>
            </div>
            <p className={styles.description}>{project.description}</p>
            <div className={styles.tags}>
              {project.stack.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
            <div className={styles.links}>
              <a href={project.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a href={project.demo} target="_blank" rel="noreferrer">
                Live Demo
              </a>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export default Projects;
