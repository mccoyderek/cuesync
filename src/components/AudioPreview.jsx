import { useState, useRef, useEffect, useCallback } from 'react';

export default function AudioPreview({ previewUrl, trackId, currentlyPlaying, onPlay }) {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  const isActive = currentlyPlaying === trackId;

  useEffect(() => {
    if (!isActive && playing) {
      audioRef.current?.pause();
      setPlaying(false);
      setProgress(0);
    }
  }, [isActive, playing]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleTimeUpdate = () => {
      if (audio.duration) {
        setProgress((audio.currentTime / audio.duration) * 100);
      }
    };
    const handleEnded = () => {
      setPlaying(false);
      setProgress(0);
      onPlay(null);
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('ended', handleEnded);
    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [onPlay]);

  const togglePlay = useCallback(() => {
    if (!previewUrl) return;
    const audio = audioRef.current;
    if (!audio) return;

    if (playing) {
      audio.pause();
      setPlaying(false);
      onPlay(null);
    } else {
      onPlay(trackId);
      audio.play().then(() => setPlaying(true)).catch(() => {});
    }
  }, [playing, previewUrl, trackId, onPlay]);

  if (!previewUrl) {
    return (
      <span className="text-[10px] text-text-muted">No preview</span>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <audio ref={audioRef} src={previewUrl} preload="none" />
      <button
        onClick={togglePlay}
        className="w-7 h-7 rounded-full bg-accent/20 hover:bg-accent/30 flex items-center justify-center transition-colors cursor-pointer"
      >
        {playing ? (
          <svg width="10" height="10" viewBox="0 0 10 10" fill="#e8c46c">
            <rect x="1" y="1" width="3" height="8" rx="0.5" />
            <rect x="6" y="1" width="3" height="8" rx="0.5" />
          </svg>
        ) : (
          <svg width="10" height="10" viewBox="0 0 10 10" fill="#e8c46c">
            <polygon points="2,0 10,5 2,10" />
          </svg>
        )}
      </button>
      <div className="w-16 bg-base rounded-full h-1 overflow-hidden">
        <div
          className="h-full bg-accent rounded-full transition-[width] duration-200"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
