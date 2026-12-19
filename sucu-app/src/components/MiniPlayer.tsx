import { Pause, Play, LoaderCircle } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { useRadio } from '../context/RadioContext';

export function MiniPlayer() {
  const location = useLocation();
  const { status, track, toggle } = useRadio();
  if (location.pathname === '/' || location.pathname === '/listen' || location.pathname === '/shows') return null;
  const loading = status === 'loading';
  const playing = status === 'playing';
  return (
    <aside className="mini-player" aria-label="Persistent radio player">
      <div className="mini-live"><span className={playing ? 'live-dot active' : 'live-dot'} />Live</div>
      <div className="mini-track"><strong>{track}</strong></div>
      <button type="button" onClick={toggle} aria-label={playing ? 'Pause live radio' : 'Play live radio'}>
        {loading ? <LoaderCircle className="spin" /> : playing ? <Pause fill="currentColor" /> : <Play fill="currentColor" />}
      </button>
    </aside>
  );
}
