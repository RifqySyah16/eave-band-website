import styles from './Footer.module.css';

const InstagramIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
);

const YoutubeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>
);

const SpotifyIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.52 17.34c-.24.36-.66.48-1.02.24-2.76-1.68-6.24-2.04-10.32-1.14-.42.12-.84-.12-.96-.54-.12-.42.12-.84.54-.96 4.44-.96 8.34-.54 11.4 1.32.42.18.54.66.36 1.08zm1.38-3.06c-.3.42-.84.54-1.26.24-3.12-1.92-7.92-2.52-11.88-1.38-.48.12-.96-.18-1.08-.66-.12-.48.18-.96.66-1.08 4.56-1.26 9.84-.6 13.38 1.56.42.3.54.84.18 1.32zm.12-3.18C15.24 8.88 8.82 8.7 5.16 9.78c-.6.18-1.2-.12-1.38-.72-.18-.6.12-1.2.72-1.38 4.2-1.2 11.28-1.02 15.6 1.56.54.3.72 1.02.42 1.56-.24.54-.96.72-1.5.42z"/>
  </svg>
);

export function Footer() {
  return (
    <footer id="contact" className={styles.footer}>
      <div className={`container ${styles.footerContent}`}>
        <div className={styles.brandSection}>
          <h2 className={styles.brandName}>EAVE</h2>
          <p className={styles.tagline}>Everlasting Voices. Post Rock from the soul.</p>
        </div>
        
        <div className={styles.socialSection}>
          <h3 className={styles.socialTitle}>Connect</h3>
          <div className={styles.socialLinks}>
            <a href="https://open.spotify.com/album/7uNHc3bk3tp0u86VH82NCJ?si=HtlRwc-fT7CnNjKJeEe9Nw" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="Spotify"><SpotifyIcon /></a>
            <a href="https://www.instagram.com/eave_band?igsh=MTNycGltZTZ6NGFheA==" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="Instagram"><InstagramIcon /></a>
            <a href="https://www.youtube.com/@eaveband7350" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="YouTube"><YoutubeIcon /></a>
          </div>
        </div>
      </div>
      <div className={styles.copyright}>
        <p>&copy; {new Date().getFullYear()} EAVE. All rights reserved.</p>
      </div>
    </footer>
  );
}
