import { useCallback, useEffect, useRef, useState } from 'react';
import { playlist } from '../data/playlist.js';

export default function useAudioPlayer() {
  const audioRef = useRef(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.6);
  const [muted, setMuted] = useState(() => {
    try { return sessionStorage.getItem('muted') === '1'; } catch { return false; }
  });
  const [error, setError] = useState('');

  useEffect(() => {
    const audio = new Audio(playlist[index].src);
    audio.preload = 'metadata';
    audio.loop = false;
    audio.volume = volume;
    audio.muted = muted;
    audioRef.current = audio;

    const updateTime = () => setProgress(audio.currentTime || 0);
    const updateDuration = () => setDuration(Number.isFinite(audio.duration) ? audio.duration : 0);
    const handleEnded = () => {
      setPlaying(false);
      setProgress(0);
    };
    const handleError = () => {
      setPlaying(false);
      setError('Unable to load the music file. Check that the included audio asset is present.');
    };

    audio.addEventListener('timeupdate', updateTime);
    audio.addEventListener('loadedmetadata', updateDuration);
    audio.addEventListener('durationchange', updateDuration);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('error', handleError);

    return () => {
      audio.pause();
      audio.removeEventListener('timeupdate', updateTime);
      audio.removeEventListener('loadedmetadata', updateDuration);
      audio.removeEventListener('durationchange', updateDuration);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('error', handleError);
      if (audioRef.current === audio) audioRef.current = null;
    };
  }, [index]);

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.volume = volume;
      audio.muted = muted;
    }
    try { sessionStorage.setItem('muted', muted ? '1' : '0'); } catch { /* storage may be unavailable */ }
  }, [volume, muted]);

  const toggle = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;
    setError('');
    if (!audio.paused) {
      audio.pause();
      setPlaying(false);
      return;
    }
    try {
      if (audio.ended) audio.currentTime = 0;
      await audio.play();
      setPlaying(true);
    } catch {
      setPlaying(false);
      setError('Music could not start. Please press Play again or check your browser audio settings.');
    }
  }, []);

  const seek = useCallback((nextIndex) => {
    const safeIndex = Math.max(0, Math.min(nextIndex, playlist.length - 1));
    if (safeIndex === index) {
      const audio = audioRef.current;
      if (audio) { audio.currentTime = 0; setProgress(0); }
      return;
    }
    setIndex(safeIndex);
    setProgress(0);
    setDuration(0);
    setPlaying(false);
  }, [index]);

  const next = useCallback(() => seek((index + 1) % playlist.length), [index, seek]);
  const prev = useCallback(() => seek((index - 1 + playlist.length) % playlist.length), [index, seek]);

  return {
    playlist, index, playing, progress, duration, volume, setVolume,
    muted, setMuted, toggle, next, prev, seek,
    current: playlist[index], error,
  };
}
