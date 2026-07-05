import { AudioPlayer } from '../ui/AudioPlayer';
import styles from './MusicSection.module.css';

const TRACKS = [
  {
    id: 1,
    title: 'I Guess',
    src: '/music/I Guess.mpeg',
  },
  {
    id: 2,
    title: 'I Want To Note Now',
    src: '/music/I Want To Note Now.mpeg',
  },
  {
    id: 3,
    title: 'Because I Miss You',
    src: '/music/Because I Miss You.mpeg',
  }
];

export function MusicSection() {
  return (
    <section id="music" className={`section ${styles.music}`}>
      <div className={`container`}>
        <h2 className={styles.sectionTitle}>Featured Tracks</h2>
        <div className={styles.tracksGrid}>
          {TRACKS.map(track => (
            <div key={track.id} className={styles.trackWrapper}>
              <AudioPlayer title={track.title} src={track.src} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
