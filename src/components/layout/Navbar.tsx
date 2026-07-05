import styles from './Navbar.module.css';

export function Navbar() {
  return (
    <nav className={styles.navbar}>
      <div className={`container ${styles.navContent}`}>
        <a href="#" className={styles.brand}>
          <img src="/logo.png" alt="EAVE Logo" className={styles.brandLogo} />
        </a>
        <div className={styles.links}>
          <a href="#about" className={styles.link}>About</a>
          <a href="#music" className={styles.link}>Music</a>
          <a href="#video" className={styles.link}>Video</a>
          <a href="#contact" className={styles.link}>Contact</a>
        </div>
      </div>
    </nav>
  );
}
