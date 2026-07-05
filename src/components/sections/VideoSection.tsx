import styles from './VideoSection.module.css';

export function VideoSection() {
  return (
    <section id="video" className={`section ${styles.video}`}>
      <div className={`container`}>
        <div className={styles.header}>
          <h2 className={styles.sectionTitle}>Visuals</h2>
          <p className={styles.subtitle}>Immerse in the atmosphere</p>
        </div>
        
        <div className={styles.videoWrapper}>
          <div className={styles.iframeContainer}>
            <iframe 
              src="https://www.youtube.com/embed/Sp6BBzafDLw?si=0OX69opTwVlg_rwL" 
              title="EAVE - Video Highlight" 
              frameBorder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
