import { useState, useRef, useEffect, useCallback } from 'react';

export function useAudioPlayer(src: string) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    audioRef.current = new Audio(src);
    
    const setAudioData = () => {
      // Audio loaded
    };

    const setAudioTime = () => {
      const currentAudio = audioRef.current;
      if (!currentAudio) return;
      setProgress((currentAudio.currentTime / currentAudio.duration) * 100);
    };

    const onAudioEnded = () => {
      setIsPlaying(false);
      setProgress(0);
    };

    audioRef.current.addEventListener('loadeddata', setAudioData);
    audioRef.current.addEventListener('timeupdate', setAudioTime);
    audioRef.current.addEventListener('ended', onAudioEnded);

    return () => {
      const currentAudio = audioRef.current;
      if (!currentAudio) return;
      currentAudio.removeEventListener('loadeddata', setAudioData);
      currentAudio.removeEventListener('timeupdate', setAudioTime);
      currentAudio.removeEventListener('ended', onAudioEnded);
      currentAudio.pause();
    };
  }, [src]);

  const togglePlayPause = useCallback(() => {
    const currentAudio = audioRef.current;
    if (!currentAudio) return;

    if (isPlaying) {
      currentAudio.pause();
      setIsPlaying(false);
      return;
    }

    currentAudio.play().catch((e) => console.log('Audio play failed', e));
    setIsPlaying(true);
  }, [isPlaying]);

  const seek = useCallback((percent: number) => {
    const currentAudio = audioRef.current;
    if (!currentAudio) return;

    const time = (percent / 100) * currentAudio.duration;
    currentAudio.currentTime = time;
    setProgress(percent);
  }, []);

  return {
    isPlaying,
    progress,
    togglePlayPause,
    seek
  };
}
