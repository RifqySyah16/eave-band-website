import styles from './HeroSection.module.css';

export function HeroSection() {
  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.overlay}></div>
      <div className={`container ${styles.heroContent}`}>
        <h1 className={styles.title}>EAVE</h1>
        <p className={styles.subtitle}>Everlasting Voices</p>
        <a href="#music" className={styles.ctaButton}>Listen Now</a>
      </div>
    </section>
  );
}
