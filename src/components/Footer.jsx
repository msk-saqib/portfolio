import styles from '../styles/Footer.module.css';
import SocialLinks from './SocialLinks';

function Footer({ socialLinks }) {
  return (
    <footer className={styles.footer}>
      <p>Designed and developed with React and CSS Modules.</p>
      <SocialLinks
        links={socialLinks}
        className={styles.links}
        iconClassName={styles.socialLink}
      />
    </footer>
  );
}

export default Footer;
