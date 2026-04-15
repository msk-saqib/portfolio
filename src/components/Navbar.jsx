import { useState } from 'react';
import ThemeToggle from './ThemeToggle';
import styles from '../styles/Navbar.module.css';

function Navbar({ links, theme, toggleTheme }) {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className={styles.navbar}>
      <div className={styles.brandBlock}>
        <a href="#home" className={styles.brand}>
          SK
        </a>
        <span className={styles.brandLabel}>Saqib Khan</span>
      </div>

      <button
        type="button"
        className={styles.menuButton}
        aria-label="Toggle navigation menu"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((current) => !current)}
      >
        <span />
        <span />
        <span />
      </button>

      <nav className={`${styles.navLinks} ${isOpen ? styles.open : ''}`}>
        {links.map((link) => (
          <a key={link.href} href={link.href} onClick={closeMenu}>
            {link.label}
          </a>
        ))}
        <a href="/resume.txt" download className={styles.resumeLink}>
          Resume
        </a>
        <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
      </nav>
    </header>
  );
}

export default Navbar;
