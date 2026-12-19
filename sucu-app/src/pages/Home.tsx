import { Link } from 'react-router-dom';
import { AdvertisingPlaylist } from '../components/AdvertisingPlaylist';
import { LivePlayerSection } from '../components/LivePlayerSection';
import { StationFooter } from '../components/StationFooter';
import { StationHeader } from '../components/StationHeader';
import weeklyShowsArtwork from '../assets/original-artwork/SUCU RADIO App Files/App Home Page/Weekly Shows Button.png';

export function Home() {
  return (
    <main className="streamer-page">
      <StationHeader />
      <section className="streamer-content">
        <LivePlayerSection />

        <Link className="weekly-shows-button" to="/shows">
          <img className="weekly-shows-artwork" src={weeklyShowsArtwork} alt="Weekly Shows" />
        </Link>
        <div className="streamer-dots" aria-hidden="true"><span /></div>
        <AdvertisingPlaylist />
      </section>
      <StationFooter />
    </main>
  );
}
