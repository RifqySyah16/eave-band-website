import styles from './AboutSection.module.css';

export function AboutSection() {
  return (
    <section id="about" className={`section ${styles.about}`}>
      <div className={`container ${styles.aboutContent}`}>
        <div className={styles.textContent}>
          <h2 className={styles.heading}>The Void <br/> Has A Voice</h2>
          <p className={styles.paragraph}>
            Formed in the depths of winter, EAVE creates expansive, atmospheric soundscapes that blur the line between sorrow and hope. Our music is an exploration of the spaces between notes, the silence before the storm, and the raw emotion of instrumental storytelling.
          </p>
          <p className={styles.paragraph}>
            Drawing inspiration from the natural world and the complexities of human emotion, we aim to build sonic architectures that listeners can get lost within.
          </p>
        </div>
        <div className={styles.imageContainer}>
          <div className={styles.imagePlaceholder}>
            <img src="/EAVE.PNG" alt="EAVE Band" className={styles.aboutImage} />
          </div>
        </div>
      </div>
    </section>
  );
}
