import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import styles from '../styles/Projects.module.css';

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 2C6.48 2 2 6.58 2 12.22c0 4.5 2.87 8.32 6.84 9.66.5.09.68-.22.68-.49 0-.24-.01-1.03-.01-1.87-2.78.62-3.37-1.21-3.37-1.21-.45-1.19-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.35 1.12 2.92.86.09-.67.35-1.12.64-1.37-2.22-.26-4.55-1.14-4.55-5.08 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.31.1-2.73 0 0 .84-.28 2.75 1.05A9.3 9.3 0 0 1 12 6.82c.85 0 1.71.12 2.5.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.42.2 2.47.1 2.73.64.72 1.03 1.63 1.03 2.75 0 3.95-2.33 4.82-4.56 5.07.36.32.68.95.68 1.92 0 1.39-.01 2.5-.01 2.84 0 .27.18.59.69.49A10.23 10.23 0 0 0 22 12.22C22 6.58 17.52 2 12 2Z"
      />
    </svg>
  );
}

function ExternalLinkIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M14 3h7v7h-2V6.41l-9.29 9.3-1.42-1.42 9.3-9.29H14V3ZM5 5h6v2H7v10h10v-4h2v6H5V5Z"
      />
    </svg>
  );
}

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
        {projects.map((project, index) => (
          <Reveal key={project.title} className={styles.card}>
            <div className={styles.cardTop}>
              <div>
                <p className={styles.projectType}>{project.category}</p>
                <span className={styles.projectIndex}>
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>
              <span className={styles.projectYear}>{project.year}</span>
            </div>
            <div className={styles.cardBody}>
              <h3>{project.title}</h3>
            </div>
            <p className={styles.description}>{project.description}</p>
            <p className={styles.impact}>{project.impact}</p>
            <div className={styles.tags}>
              {project.stack.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
            {(project.github || project.demo) && (
              <div className={styles.links}>
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={project.githubLabel || 'GitHub'}
                    title={project.githubLabel || 'GitHub'}
                    className={styles.iconLink}
                  >
                    <GithubIcon />
                    <span>{project.githubLabel || 'Source'}</span>
                  </a>
                )}
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={project.demoLabel || 'Live Demo'}
                    title={project.demoLabel || 'Live Demo'}
                    className={styles.iconLink}
                  >
                    <ExternalLinkIcon />
                    <span>{project.demoLabel || 'Live Demo'}</span>
                  </a>
                )}
              </div>
            )}
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export default Projects;
