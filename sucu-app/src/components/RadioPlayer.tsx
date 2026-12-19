import { LoaderCircle, Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { useRadio } from '../context/RadioContext';
import stationLogo from '../assets/logo.png';
import playerShell from '../assets/player-shell.png';
import playButtonArtwork from '../assets/play-button-art.png';
import pauseButtonArtwork from '../assets/pause-button-art.png';
import volumeIndicator from '../assets/volume-indicator.png';
import vhudieArtwork from '../assets/vhudie-artist-art.png';

export function RadioPlayer({ large = false }: { large?: boolean }) {
  const { status, track, volume, muted, toggle, retry, setVolume, toggleMute } = useRadio();
  const isPlaying = status === 'playing';
  const isLoading = status === 'loading';
  const hasVhudieArtwork = track.toLowerCase().includes('vhudie');
  const artistArtwork = hasVhudieArtwork ? vhudieArtwork : stationLogo;
  return (
    <section className={`radio-player ${large ? 'radio-player-large' : 'radio-player-live'}`} aria-label="SUCU Radio live player">
      {!large && <img className="radio-player-shell" src={playerShell} alt="" />}
      <span className={large ? 'now-playing-label' : 'visually-hidden'}>NOW PLAYING</span>
      <div className="radio-player-capsule">
        <button className="play-button" type="button" onClick={status === 'error' ? retry : toggle} aria-label={status === 'error' ? 'Retry stream' : isPlaying ? 'Pause live radio' : 'Play live radio'}>
          {large ? (
            <span className="play-button-center">
              {isLoading ? <LoaderCircle className="spin" /> : status === 'error' ? <RotateCcw /> : isPlaying ? <Pause fill="currentColor" /> : <Play fill="currentColor" />}
            </span>
          ) : (
            <>
              <img className="play-button-base-artwork" src={playButtonArtwork} alt="" />
              {isPlaying && <img className="play-button-pause-artwork" src={pauseButtonArtwork} alt="" />}
              {isLoading && <LoaderCircle className="player-button-state spin" aria-hidden="true" />}
              {status === 'error' && <RotateCcw className="player-button-state" aria-hidden="true" />}
            </>
          )}
        </button>
        <div className="track-copy">
          <span className={large ? '' : 'visually-hidden'}>{status === 'error' ? 'STREAM UNAVAILABLE' : isPlaying ? 'LIVE RADIO' : isLoading ? 'CONNECTING' : status === 'paused' ? 'PAUSED' : 'READY TO LISTEN'}</span>
          <strong title={track}>{track}</strong>
          {large ? (
            <div className="volume-row">
              <button type="button" className="icon-button" onClick={toggleMute} aria-label={muted ? 'Unmute' : 'Mute'}>
                {muted || volume === 0 ? <VolumeX /> : <Volume2 />}
              </button>
              <input aria-label="Volume" type="range" min="0" max="1" step="0.05" value={muted ? 0 : volume} onChange={(event) => setVolume(Number(event.target.value))} />
            </div>
          ) : (
            <>
              <div className={`track-progress-indicator${isPlaying ? ' is-active' : ''}`} role="img" aria-label="Decorative live-stream activity indicator; song timing is unavailable">
                <span className="track-progress-track" aria-hidden="true">
                  <span className="track-progress-fill">
                    <span className="track-progress-handle" />
                  </span>
                </span>
                <span className="track-progress-live"><i aria-hidden="true" />LIVE</span>
              </div>
              <div className="volume-row player-volume-row">
                <img className="volume-indicator-artwork" src={volumeIndicator} alt="" />
                <button type="button" className="player-mute-button" onClick={toggleMute} aria-label={muted || volume === 0 ? 'Unmute' : 'Mute'}>
                  {muted || volume === 0 ? <VolumeX aria-hidden="true" /> : <span className="visually-hidden">Mute</span>}
                </button>
                <input className="player-volume-slider" aria-label="Volume" type="range" min="0" max="1" step="0.05" value={muted ? 0 : volume} onChange={(event) => setVolume(Number(event.target.value))} />
              </div>
            </>
          )}
        </div>
        <img className="player-artwork" src={artistArtwork} alt={hasVhudieArtwork ? 'Vhudie artist artwork' : 'SUCU Radio SA artwork'} />
      </div>
      {status === 'error' && (
        <p className="player-error" role="alert">Stream unavailable. <button className="retry-link" type="button" onClick={retry}>Retry stream</button></p>
      )}
    </section>
  );
}
