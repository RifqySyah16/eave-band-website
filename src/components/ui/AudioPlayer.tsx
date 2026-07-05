import { useAudioPlayer } from '../../hooks/useAudioPlayer';
import styles from './AudioPlayer.module.css';

const PlayIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
);

const PauseIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg>
);

interface AudioPlayerProps {
  title: string;
  src: string;
}

export function AudioPlayer({ title, src }: AudioPlayerProps) {
  const { isPlaying, progress, togglePlayPause, seek } = useAudioPlayer(src);

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percent = (x / rect.width) * 100;
    seek(percent);
  };

  return (
    <div className={styles.playerContainer}>
      <button 
        className={styles.playButton} 
        onClick={togglePlayPause}
        aria-label={isPlaying ? 'Pause' : 'Play'}
      >
        {isPlaying ? <PauseIcon /> : <PlayIcon />}
      </button>
      
      <div className={styles.trackInfo}>
        <div className={styles.title}>{title}</div>
        <div className={styles.progressContainer} onClick={handleProgressClick}>
          <div className={styles.progressBar}>
            <div 
              className={styles.progressFill} 
              style={{ width: `${progress}%` }} 
            />
          </div>
        </div>
      </div>
    </div>
  );
}
