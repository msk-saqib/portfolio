import { useState } from 'react';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import styles from '../styles/Contact.module.css';

function Contact({ contact, onSubmit, status }) {
  const [formValues, setFormValues] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormValues((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit(formValues);
  };

  return (
    <section id="contact" className={styles.contact}>
      <Reveal>
        <SectionHeading
          eyebrow="Contact"
          title="Let’s build something ambitious together."
          description="If you have a role, freelance project, or collaboration in mind, send a message and I’ll reply as soon as I can."
        />
      </Reveal>

      <div className={styles.grid}>
        <Reveal className={styles.infoCard}>
          <h3>Reach Out</h3>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <a href={contact.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href={contact.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href="/resume.txt" download className={styles.resumeButton}>
            Download Resume
          </a>
        </Reveal>

        <Reveal className={styles.formCard}>
          <form onSubmit={handleSubmit} className={styles.form}>
            <label>
              Name
              <input
                type="text"
                name="name"
                value={formValues.name}
                onChange={handleChange}
                placeholder="Your name"
              />
            </label>
            <label>
              Email
              <input
                type="email"
                name="email"
                value={formValues.email}
                onChange={handleChange}
                placeholder="you@example.com"
              />
            </label>
            <label>
              Message
              <textarea
                name="message"
                value={formValues.message}
                onChange={handleChange}
                rows="6"
                placeholder="Tell me about your project or opportunity"
              />
            </label>
            <button type="submit">Send Message</button>
            {status.message ? (
              <p
                className={`${styles.status} ${
                  status.type === 'success' ? styles.success : styles.error
                }`}
              >
                {status.message}
              </p>
            ) : null}
          </form>
        </Reveal>
      </div>
    </section>
  );
}

export default Contact;
