import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import styles from '../styles/Skills.module.css';

function Skills({ skillGroups }) {
  return (
    <section id="skills" className={styles.skills}>
      <Reveal>
        <SectionHeading
          eyebrow="Skills"
          title="A balanced toolkit across interfaces, APIs, and delivery."
          description="I enjoy working across the stack, but I put extra care into interaction detail, maintainable architecture, and team-friendly workflows."
        />
      </Reveal>

      <div className={styles.grid}>
        {skillGroups.map((group) => (
          <Reveal key={group.title} className={styles.group}>
            <div className={styles.groupHeader}>
              <div>
                <p className={styles.groupEyebrow}>Capability</p>
                <h3>{group.title}</h3>
              </div>
              <span>{group.skills.length} skills</span>
            </div>
            <div className={styles.skillList}>
              {group.skills.map((skill) => (
                <div key={skill.name} className={styles.skillRow}>
                  <div className={styles.skillMeta}>
                    <span>{skill.name}</span>
                    <span>{skill.level}%</span>
                  </div>
                  <div className={styles.track}>
                    <span style={{ width: `${skill.level}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export default Skills;
