import { useMemo, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { portfolioData } from './data/portfolio';
import { useTheme } from './hooks/useTheme';
import styles from './styles/App.module.css';

function App() {
  const { theme, toggleTheme } = useTheme();
  const [formStatus, setFormStatus] = useState({
    type: '',
    message: '',
  });

  const navLinks = useMemo(
    () => [
      { label: 'About', href: '#about' },
      { label: 'Projects', href: '#projects' },
      { label: 'Skills', href: '#skills' },
      { label: 'Experience', href: '#experience' },
      { label: 'Contact', href: '#contact' },
    ],
    [],
  );

  const handleContactSubmit = (formValues) => {
    const { name, email, message } = formValues;

    if (!name.trim() || !email.trim() || !message.trim()) {
      setFormStatus({
        type: 'error',
        message: 'Please fill in your name, email, and message.',
      });
      return;
    }

    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
    );

    window.location.href = `mailto:${portfolioData.contact.email}?subject=${subject}&body=${body}`;

    setFormStatus({
      type: 'success',
      message: 'Your email app is opening with the message prefilled.',
    });
  };

  return (
    <div className={styles.appShell}>
      <div className={styles.backdrop} aria-hidden="true" />
      <Navbar links={navLinks} theme={theme} toggleTheme={toggleTheme} />
      <main className={styles.mainContent}>
        <Hero
          hero={portfolioData.hero}
          projects={portfolioData.projects}
          socialLinks={portfolioData.contact.socialLinks}
        />
        <Projects projects={portfolioData.projects} />
        <About about={portfolioData.about} />
        <Skills skillGroups={portfolioData.skillGroups} />
        <Experience items={portfolioData.experience} />
        <Contact
          contact={portfolioData.contact}
          onSubmit={handleContactSubmit}
          status={formStatus}
        />
      </main>
      <Footer socialLinks={portfolioData.contact.socialLinks} />
    </div>
  );
}

export default App;
