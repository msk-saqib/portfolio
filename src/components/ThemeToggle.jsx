import styles from '../styles/ThemeToggle.module.css';

function ThemeToggle({ theme, toggleTheme }) {
  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={styles.toggle}
      aria-label="Toggle light and dark mode"
    >
      <span className={styles.indicator} />
      <span>{theme === 'light' ? 'Dark' : 'Light'} Mode</span>
    </button>
  );
}

export default ThemeToggle;
