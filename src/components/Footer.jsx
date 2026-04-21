import styles from '../styles/Footer.module.css';
import SocialLinks from './SocialLinks';

function Footer({ socialLinks }) {
  return (
    <footer className={styles.footer}>
      <p>Saqib Khan. Crafted with React, CSS Modules, and a product-minded eye for detail.</p>
      <SocialLinks
        links={socialLinks}
        className={styles.links}
        iconClassName={styles.socialLink}
      />
    </footer>
  );
}

export default Footer;
