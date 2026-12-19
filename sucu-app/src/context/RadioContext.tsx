import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { station } from '../config/station';

export type StreamStatus = 'idle' | 'loading' | 'playing' | 'paused' | 'error';

interface RadioContextValue {
  status: StreamStatus;
  volume: number;
  muted: boolean;
  track: string;
  metadataStatus: 'connecting' | 'connected' | 'error';
  toggle: () => void;
  retry: () => void;
  setVolume: (value: number) => void;
  toggleMute: () => void;
}

const RadioContext = createContext<RadioContextValue | null>(null);

export function RadioProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [status, setStatus] = useState<StreamStatus>('idle');
  const [volume, setVolumeState] = useState(0.8);
  const [muted, setMuted] = useState(false);
  const [track, setTrack] = useState('SUCU Radio SA - Non-stop music');
  const [metadataStatus, setMetadataStatus] = useState<'connecting' | 'connected' | 'error'>('connecting');

  useEffect(() => {
    const audio = new Audio(station.streamUrl);
    audio.preload = 'none';
    audio.volume = 0.8;
    audioRef.current = audio;
    const onLoad = () => setStatus('loading');
    const onPlaying = () => setStatus('playing');
    const onPause = () => setStatus((current) => current === 'error' ? 'error' : 'paused');
    const onError = () => setStatus('error');
    const onWaiting = () => setStatus('loading');
    audio.addEventListener('loadstart', onLoad);
    audio.addEventListener('playing', onPlaying);
    audio.addEventListener('pause', onPause);
    audio.addEventListener('error', onError);
    audio.addEventListener('waiting', onWaiting);
    return () => {
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
      audio.removeEventListener('loadstart', onLoad);
      audio.removeEventListener('playing', onPlaying);
      audio.removeEventListener('pause', onPause);
      audio.removeEventListener('error', onError);
      audio.removeEventListener('waiting', onWaiting);
    };
  }, []);

  useEffect(() => {
    let source: EventSource | null = null;
    let retryTimer: number | undefined;
    const connect = () => {
      if (source) source.close();
      setMetadataStatus('connecting');
      source = new EventSource(station.metadataUrl);
      source.onopen = () => setMetadataStatus('connected');
      source.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          const nextTrack = data?.streamTitle || data?.title || data?.song;
          if (typeof nextTrack === 'string' && nextTrack.trim()) setTrack(nextTrack.trim());
        } catch {
          setMetadataStatus('connected');
        }
      };
      source.onerror = () => {
        setMetadataStatus('error');
        source?.close();
        retryTimer = window.setTimeout(connect, 10000);
      };
    };
    connect();
    return () => {
      source?.close();
      if (retryTimer) window.clearTimeout(retryTimer);
    };
  }, []);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!audio.paused) {
      audio.pause();
      setStatus('paused');
      return;
    }
    setStatus('loading');
    void audio.play().catch(() => setStatus('error'));
  };

  const retry = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.pause();
    audio.load();
    setStatus('loading');
    void audio.play().catch(() => setStatus('error'));
  };

  const setVolume = (value: number) => {
    setVolumeState(value);
    if (audioRef.current) {
      audioRef.current.volume = value;
      if (value > 0) setMuted(false);
    }
  };

  const toggleMute = () => {
    setMuted((current) => {
      const next = !current;
      if (audioRef.current) audioRef.current.muted = next;
      return next;
    });
  };

  return (
    <RadioContext.Provider value={{ status, volume, muted, track, metadataStatus, toggle, retry, setVolume, toggleMute }}>
      {children}
    </RadioContext.Provider>
  );
}

export function useRadio() {
  const context = useContext(RadioContext);
  if (!context) throw new Error('useRadio must be used inside RadioProvider');
  return context;
}
