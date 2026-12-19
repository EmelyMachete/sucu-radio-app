import { useEffect, useState } from 'react';
import headerArtwork from '../assets/station-header.png';
import weeklyHeaderArtwork from '../assets/weekly-header.png';
import { formatJohannesburgTime } from '../data/schedule';

export function StationHeader({ showLiveClock = false, weekly = false }: { showLiveClock?: boolean; weekly?: boolean }) {
  const [time, setTime] = useState(() => formatJohannesburgTime());

  useEffect(() => {
    const timer = window.setInterval(() => setTime(formatJohannesburgTime()), 10000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <header className={`station-header ${weekly ? 'station-header-weekly' : ''}`}>
      <img src={weekly ? weeklyHeaderArtwork : headerArtwork} alt="SUCU Radio SA — The Home of Dreamers, Where your Voice matters" />
      {showLiveClock && (
        <div className="header-live-clock">
          <span>LIVE</span><time>{time}</time>
        </div>
      )}
    </header>
  );
}
