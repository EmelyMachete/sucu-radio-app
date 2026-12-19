import { useEffect, useState } from 'react';
import { RadioPlayer } from './RadioPlayer';
import showTitleBanner from '../assets/show-title-banner.png';
import liveButtonArtwork from '../assets/live-button.png';
import { formatJohannesburgTime, getCurrentShow } from '../data/schedule';
import './LivePlayerSection.css';

export function LivePlayerSection() {
  const [now, setNow] = useState(() => new Date());
  const currentShow = getCurrentShow(now);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 10000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="live-player-section" aria-label="Live radio and current programme">
      <h1 className="visually-hidden">SUCU Radio SA live streamer</h1>
      <div className="current-show">
        <img className="current-show-banner" src={showTitleBanner} alt="" />
        <div className="live-time">
          <img className="live-time-artwork" src={liveButtonArtwork} alt="" />
          <span className="visually-hidden">LIVE</span>
          <time>{formatJohannesburgTime(now)}</time>
        </div>
        <div className="current-show-copy">
          <strong>{currentShow?.name ?? 'Programme details unavailable'}</strong>
          <div className="current-show-meta">
            <span>{currentShow ? `${currentShow.start} - ${currentShow.end}` : 'South African time'}</span>
            <span>Host: To be confirmed</span>
          </div>
        </div>
      </div>
      <RadioPlayer />
    </section>
  );
}
