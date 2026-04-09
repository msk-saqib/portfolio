import styles from '../styles/Footer.module.css';

function Footer({ socialLinks }) {
  return (
    <footer className={styles.footer}>
      <p>Designed and developed with React and CSS Modules.</p>
      <div className={styles.links}>
        {socialLinks.map((link) => (
          <a key={link.label} href={link.href} target="_blank" rel="noreferrer">
            {link.label}
          </a>
        ))}
      </div>
    </footer>
  );
}

export default Footer;
